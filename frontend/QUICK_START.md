# CRA.AI - Quick Start Guide

## 🔐 Default Login Credentials

**For immediate access, use these default credentials:**

```
Username: admin
Password: admin123
```

⚠️ **Note**: If this account doesn't exist yet, create it using the signup form (Step 1 below).

---

## 🚀 Getting Started in 3 Steps

### Step 1: Create Your Admin Account (If Needed)

**Option A: Use Default Credentials (Recommended for Quick Start)**
1. Try logging in with:
   - Username: `admin`
   - Password: `admin123`
2. If login fails, the account doesn't exist yet - proceed to Option B

**Option B: Create the Default Admin Account**
1. Open the application in your browser
2. You'll see the login page
3. Click on the **"Sign Up"** tab
4. Fill in the form with the default credentials:
   ```
   Full Name: System Administrator
   Username: admin
   Password: admin123
   ```
5. Click **"Create Account"**

**Option C: Create Your Own Custom Admin Account**
1. Open the application in your browser
2. You'll see the login page
3. Click on the **"Sign Up"** tab
4. Fill in the form:
   ```
   Full Name: [Your Name]
   Username: [your_username]
   Password: [your_secure_password]
   ```
5. Click **"Create Account"**

### Step 2: Save Your Credentials
1. **IMMEDIATELY** press **F12** to open the browser console
2. Look for this section:
   ```
   ============================================================
   NEW ACCOUNT CREATED - SAVE THESE CREDENTIALS
   ============================================================
   {
     "username": "admin",
     "password": "your_password",
     "fullName": "Admin User",
     "email": "admin@miaoda.com",
     "role": "admin",
     "registeredAt": "2025-11-26T...",
     "isFirstUser": true
   }
   ============================================================
   ```
3. **Copy the entire JSON object** (the part between the curly braces `{ }`)
4. Open the file: `DATA - Credentials/credentials.json`
5. Add your credentials to the `"accounts"` array:
   ```json
   {
     "application": "CRA.AI - Clinical Research Associate Assistant",
     "created": "2025-11-26",
     "accounts": [
       {
         "username": "admin",
         "password": "your_password",
         "fullName": "Admin User",
         "email": "admin@miaoda.com",
         "role": "admin",
         "registeredAt": "2025-11-26T...",
         "isFirstUser": true
       }
     ],
     "notes": [...]
   }
   ```
6. **Save the file**

### Step 3: Start Using the Application
After creating your account, you'll be automatically logged in and see the dashboard!

## 🔐 How to Login

### Using Default Credentials (Quick Access)

1. Go to the login page
2. Enter:
   - **Username**: `admin`
   - **Password**: `admin123`
3. Click "Sign In"

### Using Custom Credentials

1. Go to the login page
2. Enter your username (without @miaoda.com)
3. Enter your password
4. Click "Sign In"

**Example**: If your username is `john_doe`, just type `john_doe` (not `john_doe@miaoda.com`)

## 📋 What You Can Do Now

### Dashboard
- View real-time statistics
- Monitor active alerts
- Check upcoming site visits

### Manage Sites
1. Click **"Sites"** in the sidebar
2. Click **"Add Site"** button
3. Fill in site information:
   - Site Number (e.g., SITE-001)
   - Site Name
   - Principal Investigator
   - Address, City, State, Country
   - Contact information
   - Enrollment targets
4. Click **"Create Site"**

### View and Edit Sites
- Click on any site card to edit
- Update information as needed
- Search sites using the search bar

## 👥 Creating Additional Users

To create more users (CRAs, Sponsors, Site Staff):

1. Sign out from the current account
2. Click "Sign Up" on the login page
3. Create a new account (same process as Step 1)
4. **Remember to save credentials from console!**
5. New users will have "CRA" role by default

## 🎯 Key Features Available

 **Dashboard**: Real-time statistics and alerts
 **Sites Management**: Full CRUD operations for clinical trial sites
 **User Roles**: Admin, CRA, Sponsor, Site Staff
 **Secure Authentication**: Username/password login
 **Responsive Design**: Works on desktop and mobile

## 📁 Important Files

- **credentials.json**: Stores all user credentials
- **CRA_AI_GUIDE.md**: Complete application documentation
- **DATA - Credentials/README.md**: Detailed credentials management guide

## ⚠️ Important Notes

1. **First User is Admin**: The first registered user automatically becomes the administrator
2. **Save Credentials**: Always check the console and save credentials after creating an account
3. **Username Format**: Only letters, numbers, and underscores (e.g., `admin`, `john_doe`, `user123`)
4. **Login Format**: Use username only, without `@miaoda.com`

## 🆘 Troubleshooting

### Can't Create Account?
- Check console (F12) for error messages
- Ensure username has only letters, numbers, underscores
- Try a different username

### Can't Login?
- Use username only (not email)
- Example: Type `admin`, not `admin@miaoda.com`
- Check password is correct
- Verify account was created successfully

### Credentials Not Showing?
- Make sure console is open (F12) BEFORE clicking "Create Account"
- Look for "NEW ACCOUNT CREATED" section
- Scroll up in console if needed

## 📞 Need Help?

Check these files for more information:
- `CRA_AI_GUIDE.md` - Complete application guide
- `DATA - Credentials/README.md` - Credentials management
- `TODO.md` - Implementation status and next steps

---

**Ready to start? Create your admin account now!** 🎉
