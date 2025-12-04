# CRA.AI - Clinical Research Associate Assistant

## 🎯 Application Overview

CRA.AI is an intelligent web-based platform designed to streamline and automate the core responsibilities of Clinical Research Associates (CRAs) in clinical trials. The system enhances efficiency, ensures regulatory compliance, and improves patient safety through automated monitoring, data verification, and intelligent task management.

## ✨ Key Features

### 🔐 Authentication & Security
- **Secure Login System**: Username and password authentication
- **Role-Based Access Control**: Four user roles (CRA, Sponsor, Site Staff, Admin)
- **First User Admin**: The first registered user automatically becomes the administrator
- **Protected Routes**: All pages require authentication except login

### 📊 Dashboard & Analytics
- **Real-Time Statistics**: View key metrics at a glance
  - Total and active sites
  - Upcoming visits and total visits
  - Open queries and active alerts
  - Pending verifications and open deviations
- **Recent Alerts**: Monitor critical issues requiring attention
- **Upcoming Visits**: Track scheduled site visits
- **Visual Cards**: Color-coded statistics with medical-themed icons

### 🏥 Site Management
- **Complete CRUD Operations**: Create, Read, Update, and Delete sites
- **Comprehensive Site Information**:
  - Site number and name
  - Principal Investigator details
  - Full address (street, city, state, country)
  - Contact information (phone, email)
  - Enrollment tracking (current vs. target)
  - Status management (Active, Inactive, Pending)
- **Search & Filter**: Quickly find sites by name, number, or location
- **Visual Cards**: Clean, card-based layout with status badges

### 🎨 Professional Medical Design
- **Color Scheme**:
  - Primary: Medical Blue (#2C5F8D) - Trust and reliability
  - Success: Medical Green (#4CAF50) - Positive indicators
  - Warning: Alert Orange (#FF8C42) - Important notifications
  - Background: Clean, professional light theme
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Dark Mode Support**: Built-in dark mode capability
- **Card-Based Layout**: Modern, clean interface with rounded corners

### 🗄️ Database Architecture

The application includes a comprehensive database schema with 10 tables:

1. **profiles** - User management with roles
2. **sites** - Clinical trial sites
3. **site_visits** - Visit scheduling and tracking
4. **action_items** - Follow-up tasks
5. **data_verifications** - Source Data Verification (SDV) records
6. **queries** - Query management system
7. **alerts** - Proactive alert system
8. **documents** - Document management and eTMF
9. **protocol_deviations** - Protocol compliance monitoring
10. **communications** - Communication hub messages

### 📁 Document Storage
- **Supabase Storage**: Secure file storage for documents
- **Document Management**: Upload, version control, and compliance tracking
- **File Size Limits**: Configurable upload limits

## 🚀 Getting Started

### Default Login Credentials

For quick access to the application, use these default credentials:

```
Username: admin
Password: admin123
```

⚠️ **Security Note**: This is a default credential for testing. Change the password after first login in production environments.

### First Time Setup

**Option 1: Use Default Credentials (Fastest)**
1. Try logging in with username: `admin` and password: `admin123`
2. If the account doesn't exist, create it using the signup form with these credentials

**Option 2: Create Custom Admin Account**
1. **Register Your Account**:
   - Navigate to the login page
   - Click on "Sign Up" tab
   - Enter your full name, username, and password
   - Username can only contain letters, numbers, and underscores
   - The first user to register will automatically become an administrator

2. **Login**:
   - Use your username (without @miaoda.com suffix)
   - Enter your password
   - Click "Sign In"

3. **Explore the Dashboard**:
   - View real-time statistics
   - Check recent alerts
   - Review upcoming visits

4. **Add Your First Site**:
   - Navigate to "Sites" from the sidebar
   - Click "Add Site" button
   - Fill in the site information
   - Click "Create Site"

## 📱 Navigation

### Sidebar Menu
- **Dashboard**: Overview and statistics
- **Sites**: Manage clinical trial sites
- **Site Visits**: Schedule and track visits
- **Data Verification**: SDV management
- **Queries**: Query tracking and resolution
- **Alerts**: Monitor critical issues
- **Documents**: Document management
- **Protocol Deviations**: Compliance monitoring
- **Communications**: Message center
- **User Management**: Admin-only user administration

### Header
- **Notifications**: Bell icon with unread count
- **User Profile**: Access profile and sign out

## 👥 User Roles

### Admin
- Full access to all features
- Can manage users and assign roles
- Can modify all data across all sites

### CRA (Clinical Research Associate)
- Can create and manage sites
- Can schedule and track visits
- Can create queries and alerts
- Can upload and manage documents

### Sponsor
- Can view all data
- Limited editing capabilities
- Can communicate with sites

### Site Staff
- Can view data for their assigned site
- Can respond to queries
- Can upload site-specific documents

## 🔧 Technical Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui components
- **Backend**: Supabase (PostgreSQL database)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **Routing**: React Router v6
- **Forms**: React Hook Form
- **Date Handling**: date-fns

## 🎯 Core Objectives Achieved

✅ Comprehensive database schema for all CRA modules
✅ Secure authentication with role-based access control
✅ Professional medical-grade interface design
✅ Responsive dashboard with real-time statistics
✅ Complete site management with CRUD operations
✅ Scalable architecture for additional modules
✅ Document storage infrastructure
✅ API layer for all database operations

## 📈 Future Enhancements

The application is designed with extensibility in mind. Additional modules can be easily added:

- **Site Visits Module**: Full visit scheduling and documentation
- **Data Verification Module**: Automated SDV workflows
- **Query Management**: Advanced query categorization and routing
- **Alert System**: Configurable alert rules and notifications
- **Document Management**: Enhanced eTMF features
- **Protocol Deviations**: Automated deviation detection
- **Communications**: Real-time messaging and announcements
- **User Management**: Advanced admin panel

Each module follows the same pattern as the Sites module, making development consistent and maintainable.

## 🔒 Security Features

- **Row Level Security (RLS)**: Database-level access control
- **Encrypted Storage**: All data encrypted at rest and in transit
- **Secure Authentication**: Industry-standard auth practices
- **Role-Based Permissions**: Granular access control
- **Audit Trail**: Automatic tracking of created_at and updated_at timestamps

## 💡 Tips for Best Use

1. **First User Setup**: Register the admin account first to ensure proper access control
2. **Site Management**: Add all sites before scheduling visits
3. **Regular Monitoring**: Check the dashboard daily for alerts and upcoming tasks
4. **Document Organization**: Use consistent naming conventions for documents
5. **Communication**: Use the built-in communication system for audit trails

## 🆘 Support

For technical issues or questions:
- Check the database schema in `supabase/migrations/`
- Review API functions in `src/db/api.ts`
- Examine component patterns in `src/pages/sites/`

## 📝 License

2025 CRA.AI

---

**Built with ❤️ for Clinical Research Associates**
