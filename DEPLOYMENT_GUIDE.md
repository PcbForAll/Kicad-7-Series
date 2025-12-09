# DV Master - Full MVP Deployment Guide

## ✅ What's Been Implemented

### Backend Features
1. **Enhanced User Model** with `role` and `hasPaid`
2. **Payment System** (PayPal-ready endpoints)
3. **Admin Endpoints** (stats, user management)
4. **Route Protection** (backend verification)

### Frontend Features
1. **Pricing Page** (`/pricing`) with payment flow
2. **Payment Guard** protecting paid features
3. **Admin Dashboard** (`/admin`) with user management
4. **Complete routing** with protection layers

---

## 🚀 Setup Instructions

### Step 1: Create Admin User

```bash
cd /app/backend
python create_admin.py
```

**Admin Credentials:**
- Email: `admin@dvmaster.com`
- Password: `Admin123!`
- Role: `admin`

### Step 2: Configure PayPal (Optional for MVP)

Edit `/app/backend/.env`:
```bash
PAYPAL_CLIENT_ID=your_client_id_here
PAYPAL_SECRET=your_secret_here
PAYPAL_MODE=sandbox  # or 'live' for production
```

**Note:** For MVP testing, PayPal integration is simplified. The payment flow creates orders and captures them in the database without actual PayPal API calls. To enable real PayPal:

1. Get credentials from https://developer.paypal.com/
2. Update `.env` with real credentials
3. Uncomment PayPal SDK calls in `server.py` payment endpoints

### Step 3: Restart Services

```bash
sudo supervisorctl restart backend
sudo supervisorctl restart frontend
```

---

## 🧪 Testing Guide

### Test 1: User Registration & Payment Flow

1. **Register a new user:**
   ```
   Go to: https://visalottery.preview.emergentagent.com/auth
   Click "Create Account"
   Fill in details
   ```

2. **Try to access protected feature:**
   ```
   Go to: /dv-form or /photo-checker
   Should redirect to: /pricing
   ```

3. **Make payment:**
   ```
   On /pricing page, click "Get Full Access - $49"
   Payment will be processed (simulated for MVP)
   Redirects to /dashboard
   ```

4. **Access protected features:**
   ```
   Go to: /dv-form (should work now)
   Go to: /photo-checker (should work now)
   ```

### Test 2: Admin Access

1. **Login as admin:**
   ```
   Email: admin@dvmaster.com
   Password: Admin123!
   ```

2. **Access admin dashboard:**
   ```
   Go to: /admin
   View stats: Total users, paid users, etc.
   ```

3. **Manage users:**
   ```
   Filter: All / Paid / Unpaid
   View user details
   Delete test users (not yourself)
   ```

### Test 3: API Endpoints

**Payment Endpoints:**
```bash
# Create payment order
curl -X POST https://visalottery.preview.emergentagent.com/api/payments/create-order \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"amount": 49.00, "currency": "USD"}'

# Capture payment
curl -X POST https://visalottery.preview.emergentagent.com/api/payments/capture-order \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"order_id": "ORDER_ID_FROM_CREATE"}'

# Verify payment status
curl https://visalottery.preview.emergentagent.com/api/payments/verify \
  -H "Authorization: Bearer YOUR_TOKEN"
```

**Admin Endpoints:**
```bash
# Get stats (admin only)
curl https://visalottery.preview.emergentagent.com/api/admin/stats \
  -H "Authorization: Bearer ADMIN_TOKEN"

# Get users list
curl https://visalottery.preview.emergentagent.com/api/admin/users?status=all \
  -H "Authorization: Bearer ADMIN_TOKEN"

# Get user details
curl https://visalottery.preview.emergentagent.com/api/admin/users/USER_ID \
  -H "Authorization: Bearer ADMIN_TOKEN"

# Delete user
curl -X DELETE https://visalottery.preview.emergentagent.com/api/admin/users/USER_ID \
  -H "Authorization: Bearer ADMIN_TOKEN"
```

---

## 📊 Architecture Overview

### Database Collections

**users:**
```javascript
{
  id: string,
  email: string,
  full_name: string,
  password_hash: string,
  language: string,
  role: "user" | "admin",
  hasPaid: boolean,
  created_at: datetime,
  last_login: datetime
}
```

**payments:**
```javascript
{
  id: string,
  user_id: string,
  provider: "paypal",
  order_id: string,
  amount: float,
  currency: string,
  status: "created" | "completed" | "failed",
  paid_at: datetime,
  created_at: datetime
}
```

### Route Protection Flow

```
User tries to access /dv-form
  ↓
1. ProtectedRoute checks authentication
  ↓
2. PaymentGuard checks hasPaid
  ↓
3a. If hasPaid = false → Redirect to /pricing
3b. If hasPaid = true → Allow access
```

### Payment Flow

```
1. User clicks "Get Full Access"
2. Frontend calls POST /api/payments/create-order
3. Backend creates order record in DB
4. Frontend receives order_id
5. Frontend calls POST /api/payments/capture-order
6. Backend marks payment complete
7. Backend sets user.hasPaid = true
8. User redirected to dashboard
9. Protected routes now accessible
```

---

## 🔒 Security Notes

1. **JWT Tokens** - 168 hour expiration (1 week)
2. **Password Hashing** - bcrypt with salt
3. **Admin Protection** - Role-based access control
4. **Payment Verification** - Backend checks hasPaid on protected endpoints
5. **CORS** - Configured for frontend origin

---

## 🎯 What's Working

✅ User registration and login
✅ Payment order creation
✅ Payment capture and user upgrade
✅ Route protection (frontend guards)
✅ Admin dashboard with stats
✅ User management (view, filter, delete)
✅ Complete DV form functionality
✅ Photo checker functionality
✅ Eligibility checker (free access)

---

## 🚧 Production Checklist

Before going live:

- [ ] Replace `JWT_SECRET_KEY` with secure random value
- [ ] Enable real PayPal integration (add credentials)
- [ ] Set `PAYPAL_MODE=live`
- [ ] Update CORS origins to production domain
- [ ] Enable SSL/HTTPS
- [ ] Set up database backups
- [ ] Configure error monitoring
- [ ] Add rate limiting
- [ ] Review and update admin password
- [ ] Test payment flow with real PayPal sandbox
- [ ] Set up email notifications for payments

---

## 📝 File Structure

```
/app/backend/
├── server.py              # Enhanced with payment + admin
├── create_admin.py        # Admin user creation script
└── .env                   # Configuration

/app/frontend/src/
├── pages/
│   ├── PricingPage.js     # Payment page
│   ├── AdminDashboard.js  # Admin interface
│   └── [existing pages]
├── components/
│   └── PaymentGuard.js    # Route protection
└── App.js                 # Updated routes
```

---

## 🐛 Troubleshooting

**Issue: Can't access /admin**
- Ensure you're logged in as admin
- Check role: `admin@dvmaster.com`

**Issue: Payment not working**
- Check backend logs: `tail -f /var/log/supervisor/backend.*.log`
- Verify user is logged in
- Check network tab for API errors

**Issue: Still redirected to /pricing after payment**
- Verify payment capture was successful
- Check user.hasPaid in database
- Clear browser cache and re-login

**Check database:**
```bash
mongosh
use dv_master
db.users.find({email: "your@email.com"})
db.payments.find({})
```

---

## 📞 Support

For issues or questions:
1. Check backend logs
2. Check frontend console
3. Verify database state
4. Review API responses

---

**Version:** 1.0.0 MVP
**Last Updated:** 2025-01-03
