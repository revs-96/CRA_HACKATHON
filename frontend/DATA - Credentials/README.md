# Welcome to Your Miaoda Project
Miaoda Application Link URL
    URL:https://medo.dev/projects/app-7tkdl8mt7lz5

# CRA.AI Credentials Storage

## Overview
This folder stores all registered user credentials for the CRA.AI application in JSON format.

## How It Works

### When Creating a New Account:
1. Go to the login page and click "Sign Up"
2. Fill in the registration form:
   - **Full Name**: Your full name
   - **Username**: Letters, numbers, and underscores only (e.g., `john_doe`, `admin123`)
   - **Password**: Your secure password
3. Click "Create Account"
4. **IMPORTANT**: Open the browser console (F12 or Right-click → Inspect → Console)
5. You will see the credentials displayed in JSON format
6. Copy the JSON object from the console
7. Add it to the `credentials.json` file in this folder

### Example Console Output:
```
============================================================
NEW ACCOUNT CREATED - SAVE THESE CREDENTIALS
============================================================
{
  "username": "admin",
  "password": "SecurePass123",
  "fullName": "Admin User",
  "email": "admin@miaoda.com",
  "role": "admin",
  "registeredAt": "2025-11-26T18:45:00.000Z",
  "isFirstUser": true
}
============================================================
Copy the above JSON and add it to:
DATA - Credentials/credentials.json
============================================================
```

### How to Add Credentials to credentials.json:

1. Open `credentials.json` in this folder
2. Find the `"accounts"` array
3. Add the copied JSON object to the array
4. Save the file

**Before:**
```json
{
  "application": "CRA.AI - Clinical Research Associate Assistant",
  "created": "2025-11-26",
  "accounts": [],
  "notes": [...]
}
```

**After:**
```json
{
  "application": "CRA.AI - Clinical Research Associate Assistant",
  "created": "2025-11-26",
  "accounts": [
    {
      "username": "admin",
      "password": "SecurePass123",
      "fullName": "Admin User",
      "email": "admin@miaoda.com",
      "role": "admin",
      "registeredAt": "2025-11-26T18:45:00.000Z",
      "isFirstUser": true
    }
  ],
  "notes": [...]
}
```

## Login Instructions

### To Sign In:
1. Go to the login page
2. Enter your **username** (without @miaoda.com)
3. Enter your **password**
4. Click "Sign In"

### Example:
- If your username is `admin`, just type `admin` (not `admin@miaoda.com`)
- The system automatically adds `@miaoda.com` internally

## User Roles

### Admin (First User)
- The **first registered user** automatically becomes an administrator
- Full access to all features
- Can manage users and all data

### CRA (Clinical Research Associate)
- Default role for all subsequent users
- Can manage sites, visits, queries, and documents
- Standard access level

### Other Roles
- **Sponsor**: View-only access with limited editing
- **Site Staff**: Access to assigned site data only

## Important Notes

1. **Security**: This file contains plain-text passwords. Keep it secure and do not commit to public repositories.
2. **First User**: Always create the admin account first for full system access.
3. **Username Format**: Only letters, numbers, and underscores are allowed.
4. **Console Access**: You must check the browser console to see credentials after registration.
5. **Manual Process**: Credentials must be manually copied from console to this file.

## Troubleshooting

### "Unable to create account"
- Check the browser console for error messages
- Ensure username contains only letters, numbers, and underscores
- Verify all fields are filled in
- Try a different username if one already exists

### "Cannot sign in"
- Use username only (without @miaoda.com)
- Check that the account was successfully created
- Verify password is correct
- Check browser console for detailed error messages

### "Credentials not showing in console"
- Make sure browser console is open (F12)
- Look for the section with "NEW ACCOUNT CREATED"
- Scroll up in the console if needed
- Try creating the account again

## Example credentials.json with Multiple Users

```json
{
  "application": "CRA.AI - Clinical Research Associate Assistant",
  "created": "2025-11-26",
  "accounts": [
    {
      "username": "admin",
      "password": "AdminPass123",
      "fullName": "System Administrator",
      "email": "admin@miaoda.com",
      "role": "admin",
      "registeredAt": "2025-11-26T18:45:00.000Z",
      "isFirstUser": true
    },
    {
      "username": "john_doe",
      "password": "JohnPass456",
      "fullName": "John Doe",
      "email": "john_doe@miaoda.com",
      "role": "cra",
      "registeredAt": "2025-11-26T19:00:00.000Z",
      "isFirstUser": false
    },
    {
      "username": "jane_smith",
      "password": "JanePass789",
      "fullName": "Jane Smith",
      "email": "jane_smith@miaoda.com",
      "role": "cra",
      "registeredAt": "2025-11-26T19:15:00.000Z",
      "isFirstUser": false
    }
  ],
  "notes": [
    "This file stores all registered user credentials for testing purposes",
    "The first registered user automatically becomes an administrator",
    "Username format: letters, numbers, and underscores only",
    "Login uses username (without @miaoda.com suffix)"
  ]
}
```

## Quick Start Guide

1. **Create Admin Account**:
   - Username: `admin`
   - Password: Choose a secure password
   - Full Name: Your name
   - Open console (F12) and copy the credentials

2. **Save Credentials**:
   - Add the JSON to `credentials.json`

3. **Login**:
   - Username: `admin`
   - Password: Your chosen password

4. **Create Additional Users** (if needed):
   - Repeat the process for each user
   - Each will have CRA role by default

---

**Last Updated**: 2025-11-26
