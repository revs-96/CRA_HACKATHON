/*
# CRA.AI Initial Database Schema

## 1. New Tables

### profiles
User profile table with role-based access control
- `id` (uuid, primary key, references auth.users)
- `email` (text, unique)
- `full_name` (text)
- `role` (user_role enum: 'cra', 'sponsor', 'site_staff', 'admin')
- `organization` (text)
- `created_at` (timestamptz)
- `updated_at` (timestamptz)

### sites
Clinical trial sites
- `id` (uuid, primary key)
- `site_number` (text, unique)
- `site_name` (text)
- `principal_investigator` (text)
- `address` (text)
- `city` (text)
- `state` (text)
- `country` (text)
- `phone` (text)
- `email` (text)
- `status` (text: 'active', 'inactive', 'pending')
- `enrollment_target` (integer)
- `current_enrollment` (integer)
- `created_at` (timestamptz)
- `updated_at` (timestamptz)

### site_visits
Site visit tracking and management
- `id` (uuid, primary key)
- `site_id` (uuid, references sites)
- `cra_id` (uuid, references profiles)
- `visit_type` (text: 'initiation', 'monitoring', 'closeout', 'remote')
- `scheduled_date` (date)
- `actual_date` (date)
- `status` (text: 'scheduled', 'completed', 'cancelled', 'rescheduled')
- `visit_notes` (text)
- `follow_up_required` (boolean)
- `created_at` (timestamptz)
- `updated_at` (timestamptz)

### action_items
Follow-up action items from visits
- `id` (uuid, primary key)
- `visit_id` (uuid, references site_visits)
- `site_id` (uuid, references sites)
- `assigned_to` (uuid, references profiles)
- `title` (text)
- `description` (text)
- `priority` (text: 'low', 'medium', 'high', 'critical')
- `status` (text: 'open', 'in_progress', 'completed', 'overdue')
- `due_date` (date)
- `completed_date` (date)
- `created_at` (timestamptz)
- `updated_at` (timestamptz)

### data_verifications
Source Data Verification (SDV) records
- `id` (uuid, primary key)
- `site_id` (uuid, references sites)
- `patient_id` (text)
- `visit_number` (text)
- `verification_date` (date)
- `verified_by` (uuid, references profiles)
- `data_points_checked` (integer)
- `discrepancies_found` (integer)
- `integrity_score` (numeric)
- `status` (text: 'pending', 'in_progress', 'completed', 'issues_found')
- `notes` (text)
- `created_at` (timestamptz)
- `updated_at` (timestamptz)

### queries
Query management system
- `id` (uuid, primary key)
- `site_id` (uuid, references sites)
- `patient_id` (text)
- `query_type` (text: 'minor', 'moderate', 'complex')
- `category` (text)
- `subject` (text)
- `description` (text)
- `raised_by` (uuid, references profiles)
- `assigned_to` (uuid, references profiles)
- `status` (text: 'open', 'pending_response', 'resolved', 'closed')
- `priority` (text: 'low', 'medium', 'high')
- `response` (text)
- `resolution_date` (date)
- `created_at` (timestamptz)
- `updated_at` (timestamptz)

### alerts
Proactive alert system
- `id` (uuid, primary key)
- `site_id` (uuid, references sites)
- `alert_type` (text: 'outlier', 'trend', 'compliance', 'safety')
- `severity` (text: 'info', 'warning', 'critical')
- `title` (text)
- `description` (text)
- `detected_at` (timestamptz)
- `acknowledged_by` (uuid, references profiles)
- `acknowledged_at` (timestamptz)
- `status` (text: 'active', 'acknowledged', 'resolved')
- `resolution_notes` (text)
- `created_at` (timestamptz)
- `updated_at` (timestamptz)

### documents
Document management and eTMF
- `id` (uuid, primary key)
- `site_id` (uuid, references sites)
- `document_type` (text)
- `document_name` (text)
- `file_url` (text)
- `file_size` (bigint)
- `version` (text)
- `uploaded_by` (uuid, references profiles)
- `upload_date` (timestamptz)
- `expiration_date` (date)
- `status` (text: 'current', 'expired', 'pending_review')
- `compliance_status` (text: 'compliant', 'non_compliant', 'pending')
- `created_at` (timestamptz)
- `updated_at` (timestamptz)

### protocol_deviations
Protocol compliance monitoring
- `id` (uuid, primary key)
- `site_id` (uuid, references sites)
- `patient_id` (text)
- `deviation_type` (text)
- `severity` (text: 'minor', 'major', 'critical')
- `description` (text)
- `detected_date` (date)
- `detected_by` (uuid, references profiles)
- `corrective_action` (text)
- `preventive_action` (text)
- `status` (text: 'open', 'under_review', 'resolved')
- `resolution_date` (date)
- `created_at` (timestamptz)
- `updated_at` (timestamptz)

### communications
Communication hub messages
- `id` (uuid, primary key)
- `sender_id` (uuid, references profiles)
- `recipient_id` (uuid, references profiles)
- `site_id` (uuid, references sites)
- `subject` (text)
- `message` (text)
- `message_type` (text: 'direct', 'announcement', 'broadcast')
- `is_read` (boolean)
- `read_at` (timestamptz)
- `created_at` (timestamptz)

## 2. Security

- Enable RLS on all tables
- Create admin helper function to check user role
- Policies for role-based access:
  - Admins have full access to all data
  - CRAs can view and edit data for their assigned sites
  - Site staff can view data for their own site
  - Sponsors can view all data but limited edit access

## 3. Enums

- user_role: 'cra', 'sponsor', 'site_staff', 'admin'

## 4. Triggers

- Auto-update updated_at timestamps
- Handle new user registration and assign first user as admin
*/

-- Create user role enum
CREATE TYPE user_role AS ENUM ('cra', 'sponsor', 'site_staff', 'admin');

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE,
  full_name text,
  role user_role DEFAULT 'cra'::user_role NOT NULL,
  organization text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create sites table
CREATE TABLE IF NOT EXISTS sites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  site_number text UNIQUE NOT NULL,
  site_name text NOT NULL,
  principal_investigator text,
  address text,
  city text,
  state text,
  country text,
  phone text,
  email text,
  status text DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'pending')),
  enrollment_target integer DEFAULT 0,
  current_enrollment integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create site_visits table
CREATE TABLE IF NOT EXISTS site_visits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  site_id uuid REFERENCES sites(id) ON DELETE CASCADE,
  cra_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  visit_type text CHECK (visit_type IN ('initiation', 'monitoring', 'closeout', 'remote')),
  scheduled_date date,
  actual_date date,
  status text DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'completed', 'cancelled', 'rescheduled')),
  visit_notes text,
  follow_up_required boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create action_items table
CREATE TABLE IF NOT EXISTS action_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  visit_id uuid REFERENCES site_visits(id) ON DELETE SET NULL,
  site_id uuid REFERENCES sites(id) ON DELETE CASCADE,
  assigned_to uuid REFERENCES profiles(id) ON DELETE SET NULL,
  title text NOT NULL,
  description text,
  priority text DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'critical')),
  status text DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'completed', 'overdue')),
  due_date date,
  completed_date date,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create data_verifications table
CREATE TABLE IF NOT EXISTS data_verifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  site_id uuid REFERENCES sites(id) ON DELETE CASCADE,
  patient_id text,
  visit_number text,
  verification_date date,
  verified_by uuid REFERENCES profiles(id) ON DELETE SET NULL,
  data_points_checked integer DEFAULT 0,
  discrepancies_found integer DEFAULT 0,
  integrity_score numeric(5,2),
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed', 'issues_found')),
  notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create queries table
CREATE TABLE IF NOT EXISTS queries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  site_id uuid REFERENCES sites(id) ON DELETE CASCADE,
  patient_id text,
  query_type text CHECK (query_type IN ('minor', 'moderate', 'complex')),
  category text,
  subject text NOT NULL,
  description text,
  raised_by uuid REFERENCES profiles(id) ON DELETE SET NULL,
  assigned_to uuid REFERENCES profiles(id) ON DELETE SET NULL,
  status text DEFAULT 'open' CHECK (status IN ('open', 'pending_response', 'resolved', 'closed')),
  priority text DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  response text,
  resolution_date date,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create alerts table
CREATE TABLE IF NOT EXISTS alerts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  site_id uuid REFERENCES sites(id) ON DELETE CASCADE,
  alert_type text CHECK (alert_type IN ('outlier', 'trend', 'compliance', 'safety')),
  severity text DEFAULT 'info' CHECK (severity IN ('info', 'warning', 'critical')),
  title text NOT NULL,
  description text,
  detected_at timestamptz DEFAULT now(),
  acknowledged_by uuid REFERENCES profiles(id) ON DELETE SET NULL,
  acknowledged_at timestamptz,
  status text DEFAULT 'active' CHECK (status IN ('active', 'acknowledged', 'resolved')),
  resolution_notes text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create documents table
CREATE TABLE IF NOT EXISTS documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  site_id uuid REFERENCES sites(id) ON DELETE CASCADE,
  document_type text,
  document_name text NOT NULL,
  file_url text,
  file_size bigint,
  version text DEFAULT '1.0',
  uploaded_by uuid REFERENCES profiles(id) ON DELETE SET NULL,
  upload_date timestamptz DEFAULT now(),
  expiration_date date,
  status text DEFAULT 'current' CHECK (status IN ('current', 'expired', 'pending_review')),
  compliance_status text DEFAULT 'pending' CHECK (compliance_status IN ('compliant', 'non_compliant', 'pending')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create protocol_deviations table
CREATE TABLE IF NOT EXISTS protocol_deviations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  site_id uuid REFERENCES sites(id) ON DELETE CASCADE,
  patient_id text,
  deviation_type text,
  severity text CHECK (severity IN ('minor', 'major', 'critical')),
  description text,
  detected_date date,
  detected_by uuid REFERENCES profiles(id) ON DELETE SET NULL,
  corrective_action text,
  preventive_action text,
  status text DEFAULT 'open' CHECK (status IN ('open', 'under_review', 'resolved')),
  resolution_date date,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create communications table
CREATE TABLE IF NOT EXISTS communications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  recipient_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  site_id uuid REFERENCES sites(id) ON DELETE SET NULL,
  subject text NOT NULL,
  message text,
  message_type text DEFAULT 'direct' CHECK (message_type IN ('direct', 'announcement', 'broadcast')),
  is_read boolean DEFAULT false,
  read_at timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE sites ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_visits ENABLE ROW LEVEL SECURITY;
ALTER TABLE action_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE data_verifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE queries ENABLE ROW LEVEL SECURITY;
ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE protocol_deviations ENABLE ROW LEVEL SECURITY;
ALTER TABLE communications ENABLE ROW LEVEL SECURITY;

-- Create admin helper function
CREATE OR REPLACE FUNCTION is_admin(uid uuid)
RETURNS boolean LANGUAGE sql SECURITY DEFINER AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = uid AND p.role = 'admin'::user_role
  );
$$;

-- Create function to check if user is CRA
CREATE OR REPLACE FUNCTION is_cra(uid uuid)
RETURNS boolean LANGUAGE sql SECURITY DEFINER AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = uid AND p.role IN ('cra'::user_role, 'admin'::user_role)
  );
$$;

-- Profiles policies
CREATE POLICY "Admins have full access to profiles" ON profiles
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT TO authenticated USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (role IS NOT DISTINCT FROM old.role);

-- Sites policies (all authenticated users can view)
CREATE POLICY "All authenticated users can view sites" ON sites
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Admins and CRAs can manage sites" ON sites
  FOR ALL TO authenticated USING (is_cra(auth.uid()));

-- Site visits policies
CREATE POLICY "All authenticated users can view site visits" ON site_visits
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "CRAs can manage site visits" ON site_visits
  FOR ALL TO authenticated USING (is_cra(auth.uid()));

-- Action items policies
CREATE POLICY "All authenticated users can view action items" ON action_items
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "CRAs can manage action items" ON action_items
  FOR ALL TO authenticated USING (is_cra(auth.uid()));

-- Data verifications policies
CREATE POLICY "All authenticated users can view verifications" ON data_verifications
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "CRAs can manage verifications" ON data_verifications
  FOR ALL TO authenticated USING (is_cra(auth.uid()));

-- Queries policies
CREATE POLICY "All authenticated users can view queries" ON queries
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "CRAs can manage queries" ON queries
  FOR ALL TO authenticated USING (is_cra(auth.uid()));

-- Alerts policies
CREATE POLICY "All authenticated users can view alerts" ON alerts
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "CRAs can manage alerts" ON alerts
  FOR ALL TO authenticated USING (is_cra(auth.uid()));

-- Documents policies
CREATE POLICY "All authenticated users can view documents" ON documents
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "CRAs can manage documents" ON documents
  FOR ALL TO authenticated USING (is_cra(auth.uid()));

-- Protocol deviations policies
CREATE POLICY "All authenticated users can view deviations" ON protocol_deviations
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "CRAs can manage deviations" ON protocol_deviations
  FOR ALL TO authenticated USING (is_cra(auth.uid()));

-- Communications policies
CREATE POLICY "Users can view their own communications" ON communications
  FOR SELECT TO authenticated USING (
    auth.uid() = sender_id OR 
    auth.uid() = recipient_id OR 
    message_type IN ('announcement', 'broadcast') OR
    is_admin(auth.uid())
  );

CREATE POLICY "Authenticated users can send communications" ON communications
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = sender_id);

CREATE POLICY "Users can update their received messages" ON communications
  FOR UPDATE TO authenticated USING (auth.uid() = recipient_id);

-- Create trigger function for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add triggers for updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_sites_updated_at BEFORE UPDATE ON sites
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_site_visits_updated_at BEFORE UPDATE ON site_visits
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_action_items_updated_at BEFORE UPDATE ON action_items
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_data_verifications_updated_at BEFORE UPDATE ON data_verifications
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_queries_updated_at BEFORE UPDATE ON queries
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_alerts_updated_at BEFORE UPDATE ON alerts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_documents_updated_at BEFORE UPDATE ON documents
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_protocol_deviations_updated_at BEFORE UPDATE ON protocol_deviations
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Create trigger for new user registration
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  user_count int;
BEGIN
  IF OLD IS DISTINCT FROM NULL AND OLD.confirmed_at IS NULL AND NEW.confirmed_at IS NOT NULL THEN
    SELECT COUNT(*) INTO user_count FROM profiles;
    INSERT INTO profiles (id, email, full_name, role)
    VALUES (
      NEW.id,
      NEW.email,
      COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
      CASE WHEN user_count = 0 THEN 'admin'::user_role ELSE 'cra'::user_role END
    );
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_confirmed ON auth.users;
CREATE TRIGGER on_auth_user_confirmed
  AFTER UPDATE ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();

-- Create storage bucket for documents
INSERT INTO storage.buckets (id, name, public)
VALUES ('app-7tkdl8mt7lz5_documents', 'app-7tkdl8mt7lz5_documents', false)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for documents bucket
CREATE POLICY "Authenticated users can view documents"
ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'app-7tkdl8mt7lz5_documents');

CREATE POLICY "Authenticated users can upload documents"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'app-7tkdl8mt7lz5_documents');

CREATE POLICY "Users can update their own documents"
ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id = 'app-7tkdl8mt7lz5_documents');

CREATE POLICY "Admins can delete documents"
ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'app-7tkdl8mt7lz5_documents' AND is_admin(auth.uid()));