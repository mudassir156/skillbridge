# Registration Debug Guide

## Issues Found & Fixed

### 1. **Request Payload Mismatch** ✅
- **Problem**: Frontend was sending `firstName` and `lastName` separately, but backend expected `full_name`
- **Fix**: Updated `RegisterRequest` model to accept `firstName` and `lastName` and combine them on backend

### 2. **Response Format Mismatch** ✅
- **Problem**: Frontend expected `access` and `refresh` tokens (Django format), but FastAPI returned `access_token`
- **Fix**: Changed `TokenResponse` model to return `access` and `refresh` instead of `access_token`

### 3. **Endpoint Path Issues** ✅
- **Problem**: Frontend was calling `/auth/login/` and `/auth/register/` with trailing slashes
- **Fix**: Updated FastAPI endpoints to work correctly and fixed all frontend calls

### 4. **Authentication Header Extraction** ✅
- **Problem**: `/me` endpoint wasn't properly extracting token from Authorization header
- **Fix**: Updated to properly extract token from "Bearer <token>" format

### 5. **API URL Configuration** ✅
- **Problem**: Frontend hardcoded API URL to localhost:8000
- **Fix**: Updated to use `NEXT_PUBLIC_API_URL` from environment variables

## How to Test Registration

### 1. **Start FastAPI Backend**
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn main:app --reload
```

### 2. **Check Backend is Running**
Visit `http://localhost:8000/docs` to see the Swagger UI

### 3. **Start Next.js Frontend**
```bash
npm run dev
```

### 4. **Test Registration**
1. Go to `http://localhost:3000/auth/register`
2. Fill in the form:
   - Username: testuser
   - First Name: John
   - Last Name: Doe
   - Email: john@example.com
   - Password: test1234
   - Confirm Password: test1234
3. Click Register

### 5. **Monitor Errors**
- **Browser Console**: F12 → Console tab to see JavaScript errors
- **Network Tab**: F12 → Network tab to see API requests/responses
- **Backend Console**: Check terminal running uvicorn for server errors

## Common Error Messages & Solutions

| Error | Solution |
|-------|----------|
| `Email already registered` | Use a different email address |
| `Username already taken` | Use a different username |
| `Passwords do not match` | Ensure both password fields match |
| `CORS error` | Make sure FastAPI is running with CORS enabled |
| `Cannot find module` | Run `npm install` in root and `pip install -r requirements.txt` in backend |

## Files Modified

### Backend Files:
- `backend/app/models.py` - Updated RegisterRequest and TokenResponse
- `backend/app/routes/auth.py` - Fixed register, login, and me endpoints
- `backend/main.py` - FastAPI app setup
- `backend/requirements.txt` - Python dependencies

### Frontend Files:
- `src/lib/api/client.ts` - Updated API client with error handling
- `src/hooks/useAuth.ts` - Fixed register and login methods
- `.env` - Added NEXT_PUBLIC_API_URL configuration

## Next Steps

1. Test the full registration flow
2. Verify token is stored in localStorage
3. Check that user data is fetched correctly
4. Implement refresh token logic (if needed)
5. Add more validation on frontend
