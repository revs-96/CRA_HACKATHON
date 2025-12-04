# CRA.AI - Files Overview

## 📚 Documentation Files

### Quick Reference
- **QUICK_START.md** - Step-by-step guide to get started (READ THIS FIRST!)
- **AUTHENTICATION_FIX_SUMMARY.md** - Technical details about the authentication fix
- **CRA_AI_GUIDE.md** - Complete application documentation
- **TODO.md** - Implementation status and roadmap

### Credentials Management
- **DATA - Credentials/README.md** - How to manage user credentials
- **DATA - Credentials/credentials.json** - Storage for all user credentials

## 🔧 Core Application Files

### Entry Points
- **src/main.tsx** - Application entry point
- **src/App.tsx** - Main app component with routing
- **src/routes.tsx** - Route configuration
- **src/index.css** - Global styles and design system

### Database & API
- **src/db/supabase.ts** - Supabase client configuration
- **src/db/api.ts** - API functions for all modules (sites, visits, queries, etc.)
- **src/types/types.ts** - TypeScript type definitions
- **supabase/migrations/00001_create_initial_schema.sql** - Initial database schema
- **supabase/migrations/00002_fix_auth_trigger.sql** - Authentication trigger fix

### Authentication
- **src/contexts/AuthContext.tsx** - Authentication context provider
- **src/components/auth/RequireAuth.tsx** - Route protection component
- **src/pages/Login.tsx** - Login and signup page
- **src/utils/credentialsStorage.ts** - Credentials logging utility

### Layout Components
- **src/components/layout/AppLayout.tsx** - Main application layout
- **src/components/layout/AppSidebar.tsx** - Navigation sidebar
- **src/components/layout/AppHeader.tsx** - Header with user menu

### Page Components
- **src/pages/Dashboard.tsx** - Dashboard with statistics and alerts
- **src/pages/sites/Sites.tsx** - Sites management page
- **src/pages/sites/SiteDialog.tsx** - Site create/edit dialog
- **src/pages/NotFound.tsx** - 404 error page

## 🎨 Design System

### Configuration
- **tailwind.config.js** - Tailwind CSS configuration with medical theme
- **src/index.css** - Custom CSS variables and design tokens

### Color Palette
```css
Primary: hsl(206, 65%, 36%)  /* Medical Blue #2C5F8D */
Success: hsl(142, 71%, 45%)  /* Medical Green #4CAF50 */
Warning: hsl(25, 95%, 63%)   /* Alert Orange #FF8C42 */
```

## 📦 UI Components (shadcn/ui)

Located in `src/components/ui/`:
- button.tsx
- card.tsx
- dialog.tsx
- form.tsx
- input.tsx
- label.tsx
- select.tsx
- sidebar.tsx
- tabs.tsx
- toast.tsx
- badge.tsx
- skeleton.tsx
- dropdown-menu.tsx
- And more...

## 🗄️ Database Schema

### Tables (10 total)
1. **profiles** - User profiles with roles
2. **sites** - Clinical trial sites
3. **site_visits** - Visit scheduling and tracking
4. **action_items** - Follow-up tasks
5. **data_verifications** - SDV records
6. **queries** - Query management
7. **alerts** - Alert system
8. **documents** - Document management
9. **protocol_deviations** - Protocol compliance
10. **communications** - Message center

### Storage
- **app-7tkdl8mt7lz5_documents** - Document storage bucket

## 🔐 Authentication Flow

1. User signs up with username, password, full name
2. System creates auth.users record
3. Trigger creates profile record
4. First user gets admin role, others get cra role
5. Credentials logged to console
6. User auto-logged in
7. Redirected to dashboard

## 📊 Module Status

### ✅ Completed
- Dashboard with statistics
- Sites management (full CRUD)
- Authentication system
- User roles and permissions
- Database schema for all modules
- API functions for all modules

### 🚧 Ready for Implementation
- Site Visits module
- Data Verification (SDV) module
- Query Management module
- Alerts module
- Documents module
- Protocol Deviations module
- Communications module
- User Management module

## 🎯 Key Features

### Implemented
 Secure authentication with username/password
 Role-based access control (Admin, CRA, Sponsor, Site Staff)
 Responsive dashboard with real-time statistics
 Sites management with full CRUD operations
 Search and filter functionality
 Professional medical-themed design
 Credentials logging system
 Comprehensive documentation

### Database Ready
 All 10 module tables created
 Row Level Security policies
 Automatic timestamps
 Foreign key relationships
 Document storage bucket

## 📝 How to Use This Project

### For Users
1. Read **QUICK_START.md** first
2. Create your admin account
3. Save credentials from console to **DATA - Credentials/credentials.json**
4. Start using the application

### For Developers
1. Review **CRA_AI_GUIDE.md** for architecture
2. Check **TODO.md** for implementation status
3. Follow the Sites module pattern for new modules
4. Use API functions from **src/db/api.ts**
5. Add routes to **src/routes.tsx**

## 🔍 File Locations Quick Reference

```
/workspace/app-7tkdl8mt7lz5/
 QUICK_START.md                          # Start here!
 AUTHENTICATION_FIX_SUMMARY.md           # Auth fix details
 CRA_AI_GUIDE.md                         # Complete guide
 TODO.md                                 # Implementation status
 FILES_OVERVIEW.md                       # This file

 DATA - Credentials/
   ├── README.md                           # Credentials guide
   └── credentials.json                    # Store credentials here

 src/
   ├── App.tsx                             # Main app
   ├── routes.tsx                          # Routes config
   ├── index.css                           # Design system
   │
   ├── db/
   │   ├── supabase.ts                     # Supabase client
   │   └── api.ts                          # API functions
   │
   ├── types/
   │   └── types.ts                        # TypeScript types
   │
   ├── contexts/
   │   └── AuthContext.tsx                 # Auth context
   │
   ├── components/
   │   ├── auth/
   │   │   └── RequireAuth.tsx             # Route protection
   │   ├── layout/
   │   │   ├── AppLayout.tsx               # Main layout
   │   │   ├── AppSidebar.tsx              # Sidebar
   │   │   └── AppHeader.tsx               # Header
   │   └── ui/                             # shadcn/ui components
   │
   ├── pages/
   │   ├── Dashboard.tsx                   # Dashboard
   │   ├── Login.tsx                       # Login/signup
   │   ├── NotFound.tsx                    # 404 page
   │   └── sites/
   │       ├── Sites.tsx                   # Sites list
   │       └── SiteDialog.tsx              # Site form
   │
   └── utils/
       └── credentialsStorage.ts           # Credentials logging

 supabase/
    └── migrations/
        ├── 00001_create_initial_schema.sql # Database schema
        └── 00002_fix_auth_trigger.sql      # Auth fix
```

## 🚀 Next Steps

1. **For Users**: Follow QUICK_START.md to create your account
2. **For Developers**: Implement remaining modules following the Sites pattern
3. **For Admins**: Set up additional user accounts as needed

## 📞 Support

- Check **QUICK_START.md** for common issues
- Review **DATA - Credentials/README.md** for credential problems
- See **CRA_AI_GUIDE.md** for detailed documentation
- Check **AUTHENTICATION_FIX_SUMMARY.md** for auth issues

---

**Last Updated**: 2025-11-26
**Status**: ✅ Core System Operational
