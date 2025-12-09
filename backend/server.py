from fastapi import FastAPI, APIRouter, HTTPException, Depends, status, UploadFile, File
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone, timedelta
import jwt
from passlib.context import CryptContext
import base64
from PIL import Image
import io
from emergentintegrations.llm.chat import LlmChat, UserMessage, ImageContent

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ.get('MONGO_URL', 'mongodb://localhost:27017')
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'dv_master')]

# JWT Settings
JWT_SECRET = os.environ.get('JWT_SECRET_KEY', 'fallback-secret-key')
JWT_ALGORITHM = os.environ.get('JWT_ALGORITHM', 'HS256')
JWT_EXPIRATION = int(os.environ.get('JWT_EXPIRATION_HOURS', '168'))

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Security
security = HTTPBearer()

# Create the main app
app = FastAPI(title="DV Master API")
api_router = APIRouter(prefix="/api")

# ============ MODELS ============

class User(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    full_name: str
    language: str = "en"
    role: str = "user"  # 'user' | 'admin'
    hasPaid: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    last_login: Optional[datetime] = None

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    full_name: str
    language: str = "en"

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class TokenResponse(BaseModel):
    token: str
    user: User

class EligibilityRequest(BaseModel):
    birth_country: str
    chargeability_country: Optional[str] = None
    has_high_school: bool
    has_work_experience: bool = False
    marital_status: str
    has_children: bool = False
    children_count: int = 0

class EligibilityResponse(BaseModel):
    eligible: bool
    reasons: List[str]
    recommendations: List[str]

class DVFormData(BaseModel):
    model_config = ConfigDict(extra="ignore")
    # Personal Info
    last_name: str
    first_name: str
    middle_name: Optional[str] = None
    gender: str
    birth_date: str
    birth_city: str
    birth_country: str
    country_eligibility: str
    
    # Contact
    address: str
    city: str
    district: Optional[str] = None
    postal_code: Optional[str] = None
    country: str
    phone: str
    email: EmailStr
    
    # Education & Work
    education_level: str
    occupation: Optional[str] = None
    
    # Marital Status
    marital_status: str
    spouse_last_name: Optional[str] = None
    spouse_first_name: Optional[str] = None
    spouse_birth_date: Optional[str] = None
    spouse_birth_city: Optional[str] = None
    spouse_birth_country: Optional[str] = None
    
    # Children
    children_count: int = 0
    children: Optional[List[Dict[str, Any]]] = None

class DVFormValidationResponse(BaseModel):
    valid: bool
    errors: List[Dict[str, str]]
    warnings: List[Dict[str, str]]
    suggestions: List[str]

class DVApplication(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    eligibility_data: Optional[Dict[str, Any]] = None
    form_data: Optional[Dict[str, Any]] = None
    photo_analysis: Optional[Dict[str, Any]] = None
    confirmation_number: Optional[str] = None
    status: str = "draft"  # draft, completed, submitted
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class PhotoAnalysisResponse(BaseModel):
    compliant: bool
    issues: List[str]
    recommendations: List[str]
    details: Dict[str, Any]

class Payment(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    provider: str = "paypal"
    order_id: str
    amount: float
    currency: str = "USD"
    status: str  # 'created' | 'approved' | 'completed' | 'failed'
    paid_at: Optional[datetime] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class CreatePaymentRequest(BaseModel):
    amount: float = 49.00
    currency: str = "USD"

class CapturePaymentRequest(BaseModel):
    order_id: str

# ============ UTILITIES ============

def create_access_token(data: dict) -> str:
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(hours=JWT_EXPIRATION)
    to_encode.update({"exp": expire})
    return jwt.encode(to_encode, JWT_SECRET, algorithm=JWT_ALGORITHM)

def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)) -> str:
    try:
        token = credentials.credentials
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        user_id: str = payload.get("sub")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid token")
        return user_id
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

async def get_current_user(user_id: str = Depends(verify_token)) -> User:
    user_doc = await db.users.find_one({"id": user_id}, {"_id": 0})
    if not user_doc:
        raise HTTPException(status_code=404, detail="User not found")
    return User(**user_doc)

async def get_admin_user(current_user: User = Depends(get_current_user)) -> User:
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    return current_user

# Ineligible countries list (simplified - would need full list in production)
INELIGIBLE_COUNTRIES = [
    "Bangladesh", "Brazil", "Canada", "China", "Colombia", "Dominican Republic",
    "El Salvador", "Haiti", "Honduras", "India", "Jamaica", "Mexico",
    "Nigeria", "Pakistan", "Peru", "Philippines", "South Korea", "United Kingdom",
    "Vietnam"
]

# ============ AUTH ENDPOINTS ============

@api_router.post("/auth/register", response_model=TokenResponse)
async def register(user_data: UserCreate):
    # Check if user exists
    existing = await db.users.find_one({"email": user_data.email}, {"_id": 0})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Hash password
    hashed_password = pwd_context.hash(user_data.password)
    
    # Create user
    user = User(
        email=user_data.email,
        full_name=user_data.full_name,
        language=user_data.language
    )
    
    user_doc = user.model_dump()
    user_doc['created_at'] = user_doc['created_at'].isoformat()
    user_doc['password_hash'] = hashed_password
    
    await db.users.insert_one(user_doc)
    
    # Create token
    token = create_access_token({"sub": user.id})
    
    return TokenResponse(token=token, user=user)

@api_router.post("/auth/login", response_model=TokenResponse)
async def login(credentials: UserLogin):
    user_doc = await db.users.find_one({"email": credentials.email}, {"_id": 0})
    if not user_doc:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    if not pwd_context.verify(credentials.password, user_doc['password_hash']):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    # Update last login
    await db.users.update_one(
        {"email": credentials.email},
        {"$set": {"last_login": datetime.now(timezone.utc).isoformat()}}
    )
    
    user = User(**{k: v for k, v in user_doc.items() if k != 'password_hash'})
    token = create_access_token({"sub": user.id})
    
    return TokenResponse(token=token, user=user)

@api_router.get("/auth/me", response_model=User)
async def get_me(current_user: User = Depends(get_current_user)):
    return current_user

# ============ ELIGIBILITY ENDPOINT ============

@api_router.post("/eligibility/check", response_model=EligibilityResponse)
async def check_eligibility(request: EligibilityRequest, current_user: User = Depends(get_current_user)):
    reasons = []
    recommendations = []
    eligible = True
    
    # Check country eligibility
    if request.birth_country in INELIGIBLE_COUNTRIES:
        eligible = False
        reasons.append(f"{request.birth_country} is not eligible for DV Lottery this year")
        if request.chargeability_country and request.chargeability_country not in INELIGIBLE_COUNTRIES:
            recommendations.append(f"You may be able to claim {request.chargeability_country} as your country of chargeability through your spouse")
    else:
        reasons.append(f"{request.birth_country} is eligible")
    
    # Check education/experience
    if not request.has_high_school and not request.has_work_experience:
        eligible = False
        reasons.append("You need either a high school education or 2 years of qualifying work experience")
        recommendations.append("Complete high school education or gain qualifying work experience before applying")
    else:
        if request.has_high_school:
            reasons.append("Education requirement met (high school diploma)")
        if request.has_work_experience:
            reasons.append("Work experience requirement met")
    
    # Provide guidance on family
    if request.marital_status == "married":
        recommendations.append("Remember to include your spouse in the application")
    
    if request.has_children:
        recommendations.append(f"Include all {request.children_count} unmarried children under 21 in your application")
    
    if eligible:
        recommendations.append("You are eligible to apply for the DV Lottery!")
        recommendations.append("Make sure to have a compliant photo ready (600x600px, recent, neutral expression)")
    
    return EligibilityResponse(
        eligible=eligible,
        reasons=reasons,
        recommendations=recommendations
    )

# ============ DV FORM ENDPOINTS ============

@api_router.post("/dv-form/validate", response_model=DVFormValidationResponse)
async def validate_dv_form(
    form_data: DVFormData,
    current_user: User = Depends(get_current_user)
):
    try:
        # Use AI to validate form
        llm_key = os.environ.get('EMERGENT_LLM_KEY')
        chat = LlmChat(
            api_key=llm_key,
            session_id=f"validate-{current_user.id}-{datetime.now().timestamp()}",
            system_message="You are a DV Lottery application expert. Validate form data for accuracy and compliance with U.S. government requirements. Return JSON only."
        ).with_model("openai", "gpt-5.1")
        
        validation_prompt = f"""
Validate this DV Lottery application form data:

{form_data.model_dump_json(indent=2)}

Check for:
1. Name format compliance (Latin characters, proper capitalization)
2. Date format validity
3. Address completeness
4. Phone number format
5. Education level compliance
6. Spouse info if married
7. Children info accuracy

Return ONLY valid JSON in this exact format:
{{
  "valid": true/false,
  "errors": [{"field": "field_name", "message": "error description"}],
  "warnings": [{"field": "field_name", "message": "warning description"}],
  "suggestions": ["suggestion text"]
}}
"""
        
        response = await chat.send_message(UserMessage(text=validation_prompt))
        
        # Parse AI response
        import json
        result = json.loads(response)
        
        return DVFormValidationResponse(**result)
        
    except Exception as e:
        logger.error(f"Form validation error: {str(e)}")
        return DVFormValidationResponse(
            valid=False,
            errors=[{"field": "general", "message": "Validation service temporarily unavailable"}],
            warnings=[],
            suggestions=["Please review your data manually"]
        )

@api_router.post("/dv-form/save")
async def save_dv_form(
    form_data: DVFormData,
    current_user: User = Depends(get_current_user)
):
    # Get or create application
    app_doc = await db.applications.find_one(
        {"user_id": current_user.id, "status": "draft"},
        {"_id": 0}
    )
    
    if app_doc:
        # Update existing
        await db.applications.update_one(
            {"id": app_doc['id']},
            {
                "$set": {
                    "form_data": form_data.model_dump(),
                    "updated_at": datetime.now(timezone.utc).isoformat()
                }
            }
        )
        app_id = app_doc['id']
    else:
        # Create new
        application = DVApplication(
            user_id=current_user.id,
            form_data=form_data.model_dump()
        )
        app_dict = application.model_dump()
        app_dict['created_at'] = app_dict['created_at'].isoformat()
        app_dict['updated_at'] = app_dict['updated_at'].isoformat()
        await db.applications.insert_one(app_dict)
        app_id = application.id
    
    return {"success": True, "application_id": app_id}

# ============ PHOTO ENDPOINTS ============

@api_router.post("/photo/analyze", response_model=PhotoAnalysisResponse)
async def analyze_photo(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user)
):
    try:
        # Read and validate file
        contents = await file.read()
        
        # Convert to base64
        image_base64 = base64.b64encode(contents).decode('utf-8')
        
        # Check image properties
        image = Image.open(io.BytesIO(contents))
        width, height = image.size
        
        # Use AI to analyze photo
        llm_key = os.environ.get('EMERGENT_LLM_KEY')
        chat = LlmChat(
            api_key=llm_key,
            session_id=f"photo-{current_user.id}-{datetime.now().timestamp()}",
            system_message="You are a DV Lottery photo compliance expert. Analyze photos according to strict U.S. government requirements. Return JSON only."
        ).with_model("openai", "gpt-5.1")
        
        image_content = ImageContent(image_base64=image_base64)
        
        analysis_prompt = f"""
Analyze this photo for DV Lottery compliance. Current dimensions: {width}x{height}px.

DV Photo Requirements:
- Exact size: 600x600 pixels (or at least 2:1 aspect ratio, square)
- Recent photo (taken within 6 months)
- Color photo
- White or off-white background
- Face centered, looking directly at camera
- Neutral expression, both eyes open
- No glasses (or non-glare if needed)
- No head coverings (unless religious)
- No shadows on face or background
- Clear, sharp, in focus
- Proper lighting

Return ONLY valid JSON in this exact format:
{{
  "compliant": true/false,
  "issues": ["list of issues found"],
  "recommendations": ["how to fix each issue"],
  "details": {{
    "background": "assessment",
    "face_position": "assessment",
    "expression": "assessment",
    "lighting": "assessment",
    "quality": "assessment"
  }}
}}
"""
        
        response = await chat.send_message(
            UserMessage(text=analysis_prompt, file_contents=[image_content])
        )
        
        # Parse response
        import json
        result = json.loads(response)
        
        # Add dimension check
        if width != 600 or height != 600:
            result['compliant'] = False
            result['issues'].append(f"Image dimensions are {width}x{height}px, but must be exactly 600x600px")
            result['recommendations'].append("Resize your image to exactly 600x600 pixels")
        
        # Save analysis to application
        app_doc = await db.applications.find_one(
            {"user_id": current_user.id, "status": "draft"},
            {"_id": 0}
        )
        
        if app_doc:
            await db.applications.update_one(
                {"id": app_doc['id']},
                {
                    "$set": {
                        "photo_analysis": result,
                        "updated_at": datetime.now(timezone.utc).isoformat()
                    }
                }
            )
        
        return PhotoAnalysisResponse(**result)
        
    except Exception as e:
        logger.error(f"Photo analysis error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Photo analysis failed: {str(e)}")

# ============ USER APPLICATION ENDPOINTS ============

@api_router.get("/applications")
async def get_applications(current_user: User = Depends(get_current_user)):
    apps = await db.applications.find(
        {"user_id": current_user.id},
        {"_id": 0}
    ).to_list(100)
    return {"applications": apps}

@api_router.get("/applications/{app_id}")
async def get_application(app_id: str, current_user: User = Depends(get_current_user)):
    app = await db.applications.find_one(
        {"id": app_id, "user_id": current_user.id},
        {"_id": 0}
    )
    if not app:
        raise HTTPException(status_code=404, detail="Application not found")
    return app

# ============ PAYMENT ENDPOINTS ============

@api_router.post("/payments/create-order")
async def create_payment_order(
    request: CreatePaymentRequest,
    current_user: User = Depends(get_current_user)
):
    """Create PayPal payment order - returns orderId for frontend"""
    try:
        # For MVP, we'll use a simple approach
        # Generate order ID and store in DB
        order_id = f"ORDER-{uuid.uuid4()}"
        
        payment_record = Payment(
            user_id=current_user.id,
            order_id=order_id,
            amount=request.amount,
            currency=request.currency,
            status="created"
        )
        
        payment_doc = payment_record.model_dump()
        payment_doc['created_at'] = payment_doc['created_at'].isoformat()
        await db.payments.insert_one(payment_doc)
        
        # Return order info for PayPal integration
        return {
            "success": True,
            "order_id": order_id,
            "amount": request.amount,
            "currency": request.currency
        }
    except Exception as e:
        logger.error(f"Payment creation error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.post("/payments/capture-order")
async def capture_payment_order(
    request: CapturePaymentRequest,
    current_user: User = Depends(get_current_user)
):
    """Capture completed PayPal payment and update user"""
    try:
        # Find payment record
        payment = await db.payments.find_one({"order_id": request.order_id})
        if not payment:
            raise HTTPException(status_code=404, detail="Payment not found")
        
        # Update payment status
        await db.payments.update_one(
            {"order_id": request.order_id},
            {
                "$set": {
                    "status": "completed",
                    "paid_at": datetime.now(timezone.utc).isoformat()
                }
            }
        )
        
        # Update user hasPaid flag
        await db.users.update_one(
            {"id": current_user.id},
            {"$set": {"hasPaid": True}}
        )
        
        return {
            "success": True,
            "message": "Payment completed successfully",
            "order_id": request.order_id,
            "hasPaid": True
        }
    except Exception as e:
        logger.error(f"Payment capture error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@api_router.get("/payments/verify")
async def verify_payment(current_user: User = Depends(get_current_user)):
    """Verify user payment status"""
    user_doc = await db.users.find_one({"id": current_user.id}, {"_id": 0})
    return {
        "hasPaid": user_doc.get("hasPaid", False),
        "userId": current_user.id
    }

# ============ ADMIN ENDPOINTS ============

@api_router.get("/admin/stats")
async def get_admin_stats(admin_user: User = Depends(get_admin_user)):
    """Get admin dashboard statistics"""
    total_users = await db.users.count_documents({})
    paid_users = await db.users.count_documents({"hasPaid": True})
    unpaid_users = total_users - paid_users
    total_applications = await db.applications.count_documents({})
    total_payments = await db.payments.count_documents({"status": "completed"})
    
    return {
        "total_users": total_users,
        "paid_users": paid_users,
        "unpaid_users": unpaid_users,
        "total_applications": total_applications,
        "total_payments": total_payments
    }

@api_router.get("/admin/users")
async def get_all_users(
    admin_user: User = Depends(get_admin_user),
    status: str = "all"  # all | paid | unpaid
):
    """Get list of all users (admin only)"""
    query = {}
    if status == "paid":
        query["hasPaid"] = True
    elif status == "unpaid":
        query["hasPaid"] = False
    
    users = await db.users.find(query, {"_id": 0, "password_hash": 0}).to_list(1000)
    return {"users": users, "count": len(users)}

@api_router.get("/admin/users/{user_id}")
async def get_user_details(
    user_id: str,
    admin_user: User = Depends(get_admin_user)
):
    """Get detailed user information (admin only)"""
    user = await db.users.find_one({"id": user_id}, {"_id": 0, "password_hash": 0})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    applications = await db.applications.find({"user_id": user_id}, {"_id": 0}).to_list(100)
    payments = await db.payments.find({"user_id": user_id}, {"_id": 0}).to_list(100)
    
    return {
        "user": user,
        "applications": applications,
        "payments": payments
    }

@api_router.delete("/admin/users/{user_id}")
async def delete_user(
    user_id: str,
    admin_user: User = Depends(get_admin_user)
):
    """Delete user (admin only, cannot delete self)"""
    if user_id == admin_user.id:
        raise HTTPException(status_code=400, detail="Cannot delete your own account")
    
    result = await db.users.delete_one({"id": user_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Clean up user data
    await db.applications.delete_many({"user_id": user_id})
    await db.payments.delete_many({"user_id": user_id})
    
    return {"success": True, "message": "User deleted successfully"}

# ============ HEALTH CHECK ============

@api_router.get("/health")
async def health_check():
    return {"status": "healthy", "service": "DV Master API"}

# Include router
app.include_router(api_router)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
