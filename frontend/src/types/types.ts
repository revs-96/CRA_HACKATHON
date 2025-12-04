export type UserRole = 'cra' | 'sponsor' | 'site_staff' | 'admin';

export interface Profile {
  id: string;
  email: string | null;
  full_name: string | null;
  role: UserRole;
  organization: string | null;
  created_at: string;
  updated_at: string;
}

export interface Site {
  id: string;
  site_number: string;
  site_name: string;
  principal_investigator: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
  phone: string | null;
  email: string | null;
  status: 'active' | 'inactive' | 'pending';
  enrollment_target: number;
  current_enrollment: number;
  created_at: string;
  updated_at: string;
}

export interface SiteVisit {
  id: string;
  site_id: string;
  cra_id: string | null;
  visit_type: 'initiation' | 'monitoring' | 'closeout' | 'remote';
  scheduled_date: string | null;
  actual_date: string | null;
  status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled';
  visit_notes: string | null;
  follow_up_required: boolean;
  created_at: string;
  updated_at: string;
}

export interface ActionItem {
  id: string;
  visit_id: string | null;
  site_id: string;
  assigned_to: string | null;
  title: string;
  description: string | null;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'in_progress' | 'completed' | 'overdue';
  due_date: string | null;
  completed_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface DataVerification {
  id: string;
  site_id: string;
  patient_id: string | null;
  visit_number: string | null;
  verification_date: string | null;
  verified_by: string | null;
  data_points_checked: number;
  discrepancies_found: number;
  integrity_score: number | null;
  status: 'pending' | 'in_progress' | 'completed' | 'issues_found';
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Query {
  id: string;
  site_id: string;
  patient_id: string | null;
  query_type: 'minor' | 'moderate' | 'complex';
  category: string | null;
  subject: string;
  description: string | null;
  raised_by: string | null;
  assigned_to: string | null;
  status: 'open' | 'pending_response' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high';
  response: string | null;
  resolution_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface Alert {
  id: string;
  site_id: string;
  alert_type: 'outlier' | 'trend' | 'compliance' | 'safety';
  severity: 'info' | 'warning' | 'critical';
  title: string;
  description: string | null;
  detected_at: string;
  acknowledged_by: string | null;
  acknowledged_at: string | null;
  status: 'active' | 'acknowledged' | 'resolved';
  resolution_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface Document {
  id: string;
  site_id: string;
  document_type: string | null;
  document_name: string;
  file_url: string | null;
  file_size: number | null;
  version: string;
  uploaded_by: string | null;
  upload_date: string;
  expiration_date: string | null;
  status: 'current' | 'expired' | 'pending_review';
  compliance_status: 'compliant' | 'non_compliant' | 'pending';
  created_at: string;
  updated_at: string;
}

export interface ProtocolDeviation {
  id: string;
  site_id: string;
  patient_id: string | null;
  deviation_type: string | null;
  severity: 'minor' | 'major' | 'critical';
  description: string | null;
  detected_date: string | null;
  detected_by: string | null;
  corrective_action: string | null;
  preventive_action: string | null;
  status: 'open' | 'under_review' | 'resolved';
  resolution_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface Communication {
  id: string;
  sender_id: string | null;
  recipient_id: string | null;
  site_id: string | null;
  subject: string;
  message: string | null;
  message_type: 'direct' | 'announcement' | 'broadcast';
  is_read: boolean;
  read_at: string | null;
  created_at: string;
}

export interface DashboardStats {
  totalSites: number;
  activeSites: number;
  totalVisits: number;
  upcomingVisits: number;
  openQueries: number;
  activeAlerts: number;
  pendingVerifications: number;
  openDeviations: number;
}

export interface SiteWithDetails extends Site {
  cra_name?: string;
  last_visit_date?: string;
  next_visit_date?: string;
  open_queries?: number;
  active_alerts?: number;
}

export interface VisitWithDetails extends SiteVisit {
  site_name?: string;
  cra_name?: string;
}

export interface QueryWithDetails extends Query {
  site_name?: string;
  raised_by_name?: string;
  assigned_to_name?: string;
}

export interface AlertWithDetails extends Alert {
  site_name?: string;
}
