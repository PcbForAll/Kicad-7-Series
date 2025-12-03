#!/usr/bin/env python3
"""
DV Master Backend API Testing Suite
Tests all API endpoints for the DV Lottery platform
"""

import requests
import sys
import json
import base64
from datetime import datetime
from io import BytesIO
from PIL import Image

class DVMasterAPITester:
    def __init__(self, base_url="https://visalottery.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.token = None
        self.user_id = None
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []

    def log_test(self, name, success, details=""):
        """Log test result"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name} - PASSED")
        else:
            print(f"❌ {name} - FAILED: {details}")
        
        self.test_results.append({
            "test": name,
            "success": success,
            "details": details,
            "timestamp": datetime.now().isoformat()
        })

    def run_test(self, name, method, endpoint, expected_status, data=None, files=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}
        
        if self.token:
            headers['Authorization'] = f'Bearer {self.token}'
        
        if files:
            # Remove Content-Type for file uploads
            headers.pop('Content-Type', None)

        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=30)
            elif method == 'POST':
                if files:
                    response = requests.post(url, files=files, headers=headers, timeout=30)
                else:
                    response = requests.post(url, json=data, headers=headers, timeout=30)
            elif method == 'PUT':
                response = requests.put(url, json=data, headers=headers, timeout=30)
            elif method == 'DELETE':
                response = requests.delete(url, headers=headers, timeout=30)

            success = response.status_code == expected_status
            
            if success:
                self.log_test(name, True)
                try:
                    return response.json() if response.content else {}
                except:
                    return {}
            else:
                error_msg = f"Expected {expected_status}, got {response.status_code}"
                try:
                    error_detail = response.json()
                    error_msg += f" - {error_detail}"
                except:
                    error_msg += f" - {response.text[:200]}"
                
                self.log_test(name, False, error_msg)
                return {}

        except Exception as e:
            self.log_test(name, False, f"Exception: {str(e)}")
            return {}

    def test_health_check(self):
        """Test health endpoint"""
        return self.run_test("Health Check", "GET", "health", 200)

    def test_user_registration(self):
        """Test user registration"""
        test_email = f"test_user_{datetime.now().strftime('%H%M%S')}@example.com"
        user_data = {
            "email": test_email,
            "password": "TestPass123!",
            "full_name": "Test User",
            "language": "en"
        }
        
        response = self.run_test("User Registration", "POST", "auth/register", 200, user_data)
        
        if response and 'token' in response:
            self.token = response['token']
            self.user_id = response['user']['id']
            print(f"   ✓ Token obtained: {self.token[:20]}...")
            return True
        return False

    def test_user_login(self):
        """Test user login with existing credentials"""
        # First register a user for login test
        test_email = f"login_test_{datetime.now().strftime('%H%M%S')}@example.com"
        register_data = {
            "email": test_email,
            "password": "LoginTest123!",
            "full_name": "Login Test User",
            "language": "en"
        }
        
        # Register first
        reg_response = self.run_test("Pre-Login Registration", "POST", "auth/register", 200, register_data)
        
        if not reg_response:
            return False
        
        # Now test login
        login_data = {
            "email": test_email,
            "password": "LoginTest123!"
        }
        
        response = self.run_test("User Login", "POST", "auth/login", 200, login_data)
        return bool(response and 'token' in response)

    def test_get_current_user(self):
        """Test getting current user info"""
        if not self.token:
            self.log_test("Get Current User", False, "No token available")
            return False
        
        response = self.run_test("Get Current User", "GET", "auth/me", 200)
        return bool(response and 'email' in response)

    def test_eligibility_check(self):
        """Test eligibility checking"""
        if not self.token:
            self.log_test("Eligibility Check", False, "No token available")
            return False
        
        eligibility_data = {
            "birth_country": "Ethiopia",
            "chargeability_country": None,
            "has_high_school": True,
            "has_work_experience": False,
            "marital_status": "single",
            "has_children": False,
            "children_count": 0
        }
        
        response = self.run_test("Eligibility Check", "POST", "eligibility/check", 200, eligibility_data)
        return bool(response and 'eligible' in response)

    def test_dv_form_validation(self):
        """Test DV form validation with AI"""
        if not self.token:
            self.log_test("DV Form Validation", False, "No token available")
            return False
        
        form_data = {
            "last_name": "Smith",
            "first_name": "John",
            "middle_name": "Michael",
            "gender": "male",
            "birth_date": "1990-01-15",
            "birth_city": "Addis Ababa",
            "birth_country": "Ethiopia",
            "country_eligibility": "Ethiopia",
            "address": "123 Main Street",
            "city": "Addis Ababa",
            "district": "Addis Ababa",
            "postal_code": "1000",
            "country": "Ethiopia",
            "phone": "+251-911-123456",
            "email": "john.smith@example.com",
            "education_level": "university",
            "occupation": "Software Engineer",
            "marital_status": "single",
            "children_count": 0
        }
        
        response = self.run_test("DV Form Validation", "POST", "dv-form/validate", 200, form_data)
        return bool(response and 'valid' in response)

    def test_dv_form_save(self):
        """Test saving DV form data"""
        if not self.token:
            self.log_test("DV Form Save", False, "No token available")
            return False
        
        form_data = {
            "last_name": "Johnson",
            "first_name": "Jane",
            "middle_name": "",
            "gender": "female",
            "birth_date": "1985-05-20",
            "birth_city": "Cairo",
            "birth_country": "Egypt",
            "country_eligibility": "Egypt",
            "address": "456 Oak Avenue",
            "city": "Cairo",
            "district": "Cairo",
            "postal_code": "11511",
            "country": "Egypt",
            "phone": "+20-10-12345678",
            "email": "jane.johnson@example.com",
            "education_level": "high_school",
            "occupation": "Teacher",
            "marital_status": "married",
            "spouse_last_name": "Johnson",
            "spouse_first_name": "Robert",
            "spouse_birth_date": "1983-03-10",
            "spouse_birth_city": "Alexandria",
            "spouse_birth_country": "Egypt",
            "children_count": 2
        }
        
        response = self.run_test("DV Form Save", "POST", "dv-form/save", 200, form_data)
        return bool(response and 'success' in response)

    def create_test_image(self):
        """Create a test image for photo analysis"""
        # Create a simple 600x600 test image with some content
        img = Image.new('RGB', (600, 600), color='white')
        
        # Add some simple content to make it a valid image
        from PIL import ImageDraw
        draw = ImageDraw.Draw(img)
        
        # Draw a simple face-like pattern
        # Head outline
        draw.ellipse([150, 100, 450, 400], outline='black', width=3)
        # Eyes
        draw.ellipse([200, 200, 230, 230], fill='black')
        draw.ellipse([370, 200, 400, 230], fill='black')
        # Nose
        draw.line([300, 250, 300, 300], fill='black', width=2)
        # Mouth
        draw.arc([250, 320, 350, 370], 0, 180, fill='black', width=2)
        
        # Convert to bytes
        img_buffer = BytesIO()
        img.save(img_buffer, format='JPEG', quality=95)
        img_buffer.seek(0)
        
        return img_buffer.getvalue()

    def test_photo_analysis(self):
        """Test photo analysis with AI"""
        if not self.token:
            self.log_test("Photo Analysis", False, "No token available")
            return False
        
        try:
            # Create test image
            image_data = self.create_test_image()
            
            # Prepare file for upload
            files = {
                'file': ('test_photo.jpg', image_data, 'image/jpeg')
            }
            
            response = self.run_test("Photo Analysis", "POST", "photo/analyze", 200, files=files)
            return bool(response and 'compliant' in response)
            
        except Exception as e:
            self.log_test("Photo Analysis", False, f"Image creation error: {str(e)}")
            return False

    def test_get_applications(self):
        """Test getting user applications"""
        if not self.token:
            self.log_test("Get Applications", False, "No token available")
            return False
        
        response = self.run_test("Get Applications", "GET", "applications", 200)
        return bool(response and 'applications' in response)

    def test_invalid_endpoints(self):
        """Test invalid endpoints return proper errors"""
        # Test non-existent endpoint
        self.run_test("Invalid Endpoint", "GET", "nonexistent", 404)
        
        # Test unauthorized access
        old_token = self.token
        self.token = None
        self.run_test("Unauthorized Access", "GET", "auth/me", 401)
        self.token = old_token

    def run_all_tests(self):
        """Run all API tests"""
        print("🚀 Starting DV Master API Testing Suite")
        print("=" * 60)
        
        # Basic tests
        self.test_health_check()
        
        # Authentication tests
        if self.test_user_registration():
            self.test_get_current_user()
        
        self.test_user_login()
        
        # Feature tests (require authentication)
        if self.token:
            self.test_eligibility_check()
            self.test_dv_form_validation()
            self.test_dv_form_save()
            self.test_photo_analysis()
            self.test_get_applications()
        
        # Error handling tests
        self.test_invalid_endpoints()
        
        # Print summary
        print("\n" + "=" * 60)
        print(f"📊 Test Summary: {self.tests_passed}/{self.tests_run} tests passed")
        
        if self.tests_passed == self.tests_run:
            print("🎉 All tests passed!")
            return 0
        else:
            print(f"⚠️  {self.tests_run - self.tests_passed} tests failed")
            return 1

    def get_test_report(self):
        """Get detailed test report"""
        return {
            "total_tests": self.tests_run,
            "passed_tests": self.tests_passed,
            "failed_tests": self.tests_run - self.tests_passed,
            "success_rate": (self.tests_passed / self.tests_run * 100) if self.tests_run > 0 else 0,
            "test_results": self.test_results,
            "timestamp": datetime.now().isoformat()
        }

def main():
    """Main test execution"""
    tester = DVMasterAPITester()
    
    try:
        exit_code = tester.run_all_tests()
        
        # Save detailed report
        report = tester.get_test_report()
        with open('/app/test_reports/backend_api_results.json', 'w') as f:
            json.dump(report, f, indent=2)
        
        print(f"\n📄 Detailed report saved to: /app/test_reports/backend_api_results.json")
        return exit_code
        
    except KeyboardInterrupt:
        print("\n⏹️  Tests interrupted by user")
        return 1
    except Exception as e:
        print(f"\n💥 Unexpected error: {str(e)}")
        return 1

if __name__ == "__main__":
    sys.exit(main())