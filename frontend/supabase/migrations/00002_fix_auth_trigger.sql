/*
# Fix Authentication Trigger for Disabled Email Verification

When email verification is disabled, users are automatically confirmed upon signup.
This migration updates the trigger to handle both scenarios:
1. Email verification enabled: trigger on confirmed_at change
2. Email verification disabled: trigger immediately on insert

## Changes
- Drop existing trigger and function
- Create new trigger function that handles immediate confirmation
- Add trigger for both INSERT and UPDATE events
*/

-- Drop existing trigger and function
DROP TRIGGER IF EXISTS on_auth_user_confirmed ON auth.users;
DROP FUNCTION IF EXISTS handle_new_user();

-- Create new trigger function that handles both scenarios
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  user_count int;
BEGIN
  -- Handle both INSERT (when email verification is disabled) and UPDATE (when enabled)
  -- For INSERT: NEW.confirmed_at will be set if email verification is disabled
  -- For UPDATE: Check if confirmed_at changed from NULL to a value
  IF (TG_OP = 'INSERT' AND NEW.confirmed_at IS NOT NULL) OR 
     (TG_OP = 'UPDATE' AND OLD.confirmed_at IS NULL AND NEW.confirmed_at IS NOT NULL) THEN
    
    -- Check if profile already exists to avoid duplicates
    IF NOT EXISTS (SELECT 1 FROM profiles WHERE id = NEW.id) THEN
      -- Count existing profiles to determine if this is the first user
      SELECT COUNT(*) INTO user_count FROM profiles;
      
      -- Insert profile with admin role for first user, cra role for others
      INSERT INTO profiles (id, email, full_name, role)
      VALUES (
        NEW.id,
        NEW.email,
        COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
        CASE WHEN user_count = 0 THEN 'admin'::user_role ELSE 'cra'::user_role END
      );
    END IF;
  END IF;
  
  RETURN NEW;
END;
$$;

-- Create trigger for both INSERT and UPDATE
CREATE TRIGGER on_auth_user_created
  AFTER INSERT OR UPDATE ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_user();