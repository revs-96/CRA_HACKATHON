# 🔐 Default Login Credentials

## Quick Login Access

For immediate access to the CRA.AI application, use these default credentials:

```
Username: admin
Password: admin123
```

## How to Use

1. Open the application
2. Go to the login page
3. Enter:
   - **Username**: `admin` (without @miaoda.com)
   - **Password**: `admin123`
4. Click "Sign In"

## Important Notes

 **SECURITY WARNING**: This is a default credential for testing and development purposes.

### For Production Use:
1. **Change the password immediately** after first login
2. Create additional user accounts with strong passwords
3. Consider removing this default account in production environments

### Account Details:
- **Role**: Administrator (full access)
- **Email**: admin@miaoda.com
- **Full Name**: System Administrator
- **Created**: Default system account

## Creating This Account

If the default account doesn't exist, you can create it manually:

1. Go to the **Sign Up** tab on the login page
2. Fill in:
   - Full Name: `System Administrator`
   - Username: `admin`
   - Password: `admin123`
3. Click "Create Account"
4. The account will be created with admin privileges (if it's the first user)

## Alternative: Create Your Own Admin Account

You can also create your own admin account:

1. Make sure no other accounts exist (first user becomes admin)
2. Sign up with your preferred credentials
3. Check the browser console (F12) for your credentials
4. Save them to `DATA - Credentials/credentials.json`

## Troubleshooting

### Cannot Login with Default Credentials
- The account may not exist yet - create it using the signup form
- Make sure you're using `admin` (not `admin@miaoda.com`)
- Check that password is exactly `admin123` (case-sensitive)

### Account Already Exists
- If someone already created an account, the default admin might not be the first user
- You can still create the admin/admin123 account, but it will have CRA role instead
- Use the existing admin account or create a new one

## Security Best Practices

1. ✅ Change default password immediately
2. ✅ Create individual accounts for each user
3. ✅ Use strong, unique passwords
4. ✅ Regularly review user access
5. ✅ Remove unused accounts
6. ✅ Enable additional security measures in production

---

**Quick Access**: Username: `admin` | Password: `admin123`

**Last Updated**: 2025-11-26
