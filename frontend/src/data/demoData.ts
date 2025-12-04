// Demo data for CRA.AI application

export interface Visit {
  id: string;
  siteId: string;
  siteName: string;
  visitType: string;
  scheduledDate: string;
  status: 'Scheduled' | 'In Progress' | 'Completed' | 'Cancelled';
  cra: string;
  findings: string;
  actionItems: number;
}

export interface Verification {
  id: string;
  patientId: string;
  siteId: string;
  siteName: string;
  dataPoint: string;
  status: 'Verified' | 'Discrepancy' | 'Pending' | 'Resolved';
  verifiedDate: string;
  verifiedBy: string;
  discrepancyType?: string;
}

export interface Query {
  id: string;
  queryId: string;
  siteId: string;
  siteName: string;
  category: 'Minor' | 'Moderate' | 'Complex';
  subject: string;
  description: string;
  status: 'Open' | 'In Progress' | 'Resolved' | 'Closed';
  raisedDate: string;
  raisedBy: string;
  responses: number;
  daysOpen: number;
}

export interface Alert {
  id: string;
  alertId: string;
  type: string;
  priority: 'High' | 'Medium' | 'Low';
  siteId: string;
  siteName: string;
  message: string;
  triggeredDate: string;
  status: 'Active' | 'Acknowledged' | 'Resolved';
  assignedTo: string;
}

export interface Document {
  id: string;
  documentId: string;
  name: string;
  category: 'Protocol' | 'ICF' | 'Report' | 'Regulatory' | 'Training' | 'Other';
  version: string;
  uploadDate: string;
  expirationDate: string;
  status: 'Approved' | 'Pending' | 'Expired' | 'Under Review';
  uploadedBy: string;
  siteId?: string;
  siteName?: string;
}

export interface Deviation {
  id: string;
  deviationId: string;
  siteId: string;
  siteName: string;
  severity: 'Major' | 'Minor';
  type: string;
  description: string;
  reportedDate: string;
  reportedBy: string;
  correctiveAction: string;
  status: 'Open' | 'Under Investigation' | 'Resolved' | 'Closed';
  dueDate: string;
}

export interface Message {
  id: string;
  from: string;
  to: string;
  subject: string;
  preview: string;
  content: string;
  date: string;
  read: boolean;
  starred: boolean;
  category: 'General' | 'Site Communication' | 'Announcement' | 'Query' | 'Alert';
}

export interface User {
  id: string;
  userId: string;
  name: string;
  email: string;
  role: 'Admin' | 'CRA' | 'Sponsor' | 'Site Staff';
  organization: string;
  lastLogin: string;
  status: 'Active' | 'Inactive';
  sitesAssigned?: string[];
}

// Demo Visits Data
export const demoVisits: Visit[] = [
  {
    id: '1',
    siteId: '001',
    siteName: 'Memorial Hospital',
    visitType: 'Initiation Visit',
    scheduledDate: '2025-12-05',
    status: 'Scheduled',
    cra: 'Sarah Johnson',
    findings: '',
    actionItems: 0,
  },
  {
    id: '2',
    siteId: '002',
    siteName: 'City Medical Center',
    visitType: 'Monitoring Visit',
    scheduledDate: '2025-11-28',
    status: 'Completed',
    cra: 'Michael Chen',
    findings: 'All source documents verified. Minor protocol deviation noted.',
    actionItems: 2,
  },
  {
    id: '3',
    siteId: '003',
    siteName: 'Regional Health Clinic',
    visitType: 'Close-out Visit',
    scheduledDate: '2025-12-10',
    status: 'Scheduled',
    cra: 'Emily Rodriguez',
    findings: '',
    actionItems: 0,
  },
  {
    id: '4',
    siteId: '004',
    siteName: 'University Medical',
    visitType: 'Monitoring Visit',
    scheduledDate: '2025-11-27',
    status: 'In Progress',
    cra: 'David Kim',
    findings: 'SDV in progress for 15 patients.',
    actionItems: 1,
  },
  {
    id: '5',
    siteId: '005',
    siteName: 'Coastal Healthcare',
    visitType: 'Interim Monitoring',
    scheduledDate: '2025-11-25',
    status: 'Completed',
    cra: 'Sarah Johnson',
    findings: 'Excellent compliance. All documents up to date.',
    actionItems: 0,
  },
  {
    id: '6',
    siteId: '001',
    siteName: 'Memorial Hospital',
    visitType: 'Monitoring Visit',
    scheduledDate: '2025-12-15',
    status: 'Scheduled',
    cra: 'Michael Chen',
    findings: '',
    actionItems: 0,
  },
  {
    id: '7',
    siteId: '006',
    siteName: 'Downtown Clinic',
    visitType: 'Initiation Visit',
    scheduledDate: '2025-11-20',
    status: 'Completed',
    cra: 'Emily Rodriguez',
    findings: 'Site staff trained. All regulatory documents in place.',
    actionItems: 3,
  },
  {
    id: '8',
    siteId: '007',
    siteName: 'Northside Hospital',
    visitType: 'Monitoring Visit',
    scheduledDate: '2025-12-01',
    status: 'Scheduled',
    cra: 'David Kim',
    findings: '',
    actionItems: 0,
  },
  {
    id: '9',
    siteId: '008',
    siteName: 'Westview Medical',
    visitType: 'Interim Monitoring',
    scheduledDate: '2025-11-22',
    status: 'Completed',
    cra: 'Sarah Johnson',
    findings: 'Query resolution needed for 3 patients.',
    actionItems: 3,
  },
  {
    id: '10',
    siteId: '009',
    siteName: 'Eastside Clinic',
    visitType: 'Monitoring Visit',
    scheduledDate: '2025-12-08',
    status: 'Scheduled',
    cra: 'Michael Chen',
    findings: '',
    actionItems: 0,
  },
];

// Demo Verification Data
export const demoVerifications: Verification[] = Array.from({ length: 50 }, (_, i) => ({
  id: `ver-${i + 1}`,
  patientId: `PT-${String(i + 1).padStart(4, '0')}`,
  siteId: `00${(i % 9) + 1}`,
  siteName: ['Memorial Hospital', 'City Medical Center', 'Regional Health Clinic', 'University Medical', 'Coastal Healthcare', 'Downtown Clinic', 'Northside Hospital', 'Westview Medical', 'Eastside Clinic'][i % 9],
  dataPoint: ['Vital Signs', 'Lab Results', 'Adverse Events', 'Concomitant Medications', 'Inclusion Criteria', 'Exclusion Criteria', 'Informed Consent', 'Demographics', 'Medical History'][i % 9],
  status: ['Verified', 'Verified', 'Verified', 'Discrepancy', 'Pending', 'Resolved'][i % 6] as any,
  verifiedDate: new Date(2025, 10, (i % 28) + 1).toISOString().split('T')[0],
  verifiedBy: ['Sarah Johnson', 'Michael Chen', 'Emily Rodriguez', 'David Kim'][i % 4],
  discrepancyType: i % 6 === 3 ? ['Missing Data', 'Incorrect Entry', 'Date Mismatch', 'Signature Missing'][i % 4] : undefined,
}));

// Demo Queries Data
export const demoQueries: Query[] = [
  {
    id: '1',
    queryId: 'Q-2025-001',
    siteId: '001',
    siteName: 'Memorial Hospital',
    category: 'Minor',
    subject: 'Missing lab result date',
    description: 'Lab result for patient PT-0023 is missing collection date. Please provide.',
    status: 'Open',
    raisedDate: '2025-11-24',
    raisedBy: 'Sarah Johnson',
    responses: 0,
    daysOpen: 2,
  },
  {
    id: '2',
    queryId: 'Q-2025-002',
    siteId: '002',
    siteName: 'City Medical Center',
    category: 'Moderate',
    subject: 'Adverse event severity clarification',
    description: 'AE reported as moderate but description suggests severe. Please clarify.',
    status: 'In Progress',
    raisedDate: '2025-11-20',
    raisedBy: 'Michael Chen',
    responses: 2,
    daysOpen: 6,
  },
  {
    id: '3',
    queryId: 'Q-2025-003',
    siteId: '003',
    siteName: 'Regional Health Clinic',
    category: 'Complex',
    subject: 'Protocol deviation justification',
    description: 'Patient PT-0045 received treatment outside visit window. Detailed justification required.',
    status: 'Open',
    raisedDate: '2025-11-18',
    raisedBy: 'Emily Rodriguez',
    responses: 1,
    daysOpen: 8,
  },
  {
    id: '4',
    queryId: 'Q-2025-004',
    siteId: '004',
    siteName: 'University Medical',
    category: 'Minor',
    subject: 'Concomitant medication end date',
    description: 'Please provide end date for concomitant medication reported for PT-0067.',
    status: 'Resolved',
    raisedDate: '2025-11-15',
    raisedBy: 'David Kim',
    responses: 3,
    daysOpen: 11,
  },
  {
    id: '5',
    queryId: 'Q-2025-005',
    siteId: '005',
    siteName: 'Coastal Healthcare',
    category: 'Minor',
    subject: 'Signature missing on ICF',
    description: 'Informed consent form for PT-0089 is missing investigator signature.',
    status: 'Closed',
    raisedDate: '2025-11-10',
    raisedBy: 'Sarah Johnson',
    responses: 2,
    daysOpen: 16,
  },
  {
    id: '6',
    queryId: 'Q-2025-006',
    siteId: '001',
    siteName: 'Memorial Hospital',
    category: 'Moderate',
    subject: 'Inclusion criteria verification',
    description: 'Please confirm patient PT-0012 meets all inclusion criteria, specifically criterion #3.',
    status: 'Open',
    raisedDate: '2025-11-22',
    raisedBy: 'Michael Chen',
    responses: 0,
    daysOpen: 4,
  },
  {
    id: '7',
    queryId: 'Q-2025-007',
    siteId: '006',
    siteName: 'Downtown Clinic',
    category: 'Complex',
    subject: 'SAE causality assessment',
    description: 'Serious adverse event causality assessment needs review by medical monitor.',
    status: 'In Progress',
    raisedDate: '2025-11-19',
    raisedBy: 'Emily Rodriguez',
    responses: 4,
    daysOpen: 7,
  },
  {
    id: '8',
    queryId: 'Q-2025-008',
    siteId: '007',
    siteName: 'Northside Hospital',
    category: 'Minor',
    subject: 'Visit date discrepancy',
    description: 'Visit date in eCRF does not match source document for PT-0034.',
    status: 'Resolved',
    raisedDate: '2025-11-12',
    raisedBy: 'David Kim',
    responses: 2,
    daysOpen: 14,
  },
];

// Demo Alerts Data
export const demoAlerts: Alert[] = [
  {
    id: '1',
    alertId: 'ALT-2025-001',
    type: 'Enrollment Milestone',
    priority: 'High',
    siteId: '001',
    siteName: 'Memorial Hospital',
    message: 'Site has reached 90% enrollment target. Close-out planning recommended.',
    triggeredDate: '2025-11-26',
    status: 'Active',
    assignedTo: 'Sarah Johnson',
  },
  {
    id: '2',
    alertId: 'ALT-2025-002',
    type: 'Document Expiration',
    priority: 'High',
    siteId: '003',
    siteName: 'Regional Health Clinic',
    message: 'PI medical license expires in 30 days. Renewal required.',
    triggeredDate: '2025-11-25',
    status: 'Acknowledged',
    assignedTo: 'Emily Rodriguez',
  },
  {
    id: '3',
    alertId: 'ALT-2025-003',
    type: 'Protocol Deviation',
    priority: 'Medium',
    siteId: '002',
    siteName: 'City Medical Center',
    message: '3 protocol deviations reported in last 7 days. Review recommended.',
    triggeredDate: '2025-11-24',
    status: 'Active',
    assignedTo: 'Michael Chen',
  },
  {
    id: '4',
    alertId: 'ALT-2025-004',
    type: 'Query Overdue',
    priority: 'Medium',
    siteId: '004',
    siteName: 'University Medical',
    message: '5 queries open for more than 14 days. Follow-up needed.',
    triggeredDate: '2025-11-23',
    status: 'Resolved',
    assignedTo: 'David Kim',
  },
  {
    id: '5',
    alertId: 'ALT-2025-005',
    type: 'Data Quality',
    priority: 'Low',
    siteId: '005',
    siteName: 'Coastal Healthcare',
    message: 'Data entry completion rate below 95% for last visit.',
    triggeredDate: '2025-11-22',
    status: 'Acknowledged',
    assignedTo: 'Sarah Johnson',
  },
  {
    id: '6',
    alertId: 'ALT-2025-006',
    type: 'Visit Overdue',
    priority: 'High',
    siteId: '006',
    siteName: 'Downtown Clinic',
    message: 'Monitoring visit overdue by 15 days. Schedule immediately.',
    triggeredDate: '2025-11-26',
    status: 'Active',
    assignedTo: 'Emily Rodriguez',
  },
  {
    id: '7',
    alertId: 'ALT-2025-007',
    type: 'Enrollment Rate',
    priority: 'Medium',
    siteId: '007',
    siteName: 'Northside Hospital',
    message: 'Enrollment rate below target. Only 2 patients enrolled in last month.',
    triggeredDate: '2025-11-21',
    status: 'Active',
    assignedTo: 'David Kim',
  },
  {
    id: '8',
    alertId: 'ALT-2025-008',
    type: 'Training Expiration',
    priority: 'Medium',
    siteId: '008',
    siteName: 'Westview Medical',
    message: 'GCP training expires for 2 site staff members in 45 days.',
    triggeredDate: '2025-11-20',
    status: 'Acknowledged',
    assignedTo: 'Michael Chen',
  },
];

// Demo Documents Data
export const demoDocuments: Document[] = [
  {
    id: '1',
    documentId: 'DOC-2025-001',
    name: 'Study Protocol v3.0',
    category: 'Protocol',
    version: '3.0',
    uploadDate: '2025-01-15',
    expirationDate: '2026-01-15',
    status: 'Approved',
    uploadedBy: 'Dr. James Wilson',
  },
  {
    id: '2',
    documentId: 'DOC-2025-002',
    name: 'Informed Consent Form - English',
    category: 'ICF',
    version: '2.1',
    uploadDate: '2025-02-20',
    expirationDate: '2026-02-20',
    status: 'Approved',
    uploadedBy: 'Sarah Johnson',
    siteId: '001',
    siteName: 'Memorial Hospital',
  },
  {
    id: '3',
    documentId: 'DOC-2025-003',
    name: 'Investigator Brochure v4.0',
    category: 'Regulatory',
    version: '4.0',
    uploadDate: '2025-03-10',
    expirationDate: '2026-03-10',
    status: 'Approved',
    uploadedBy: 'Dr. James Wilson',
  },
  {
    id: '4',
    documentId: 'DOC-2025-004',
    name: 'Site Monitoring Report - Nov 2025',
    category: 'Report',
    version: '1.0',
    uploadDate: '2025-11-20',
    expirationDate: '2026-11-20',
    status: 'Under Review',
    uploadedBy: 'Michael Chen',
    siteId: '002',
    siteName: 'City Medical Center',
  },
  {
    id: '5',
    documentId: 'DOC-2025-005',
    name: 'GCP Training Certificate - Dr. Smith',
    category: 'Training',
    version: '1.0',
    uploadDate: '2024-11-15',
    expirationDate: '2025-11-15',
    status: 'Expired',
    uploadedBy: 'Emily Rodriguez',
    siteId: '003',
    siteName: 'Regional Health Clinic',
  },
  {
    id: '6',
    documentId: 'DOC-2025-006',
    name: 'IRB Approval Letter',
    category: 'Regulatory',
    version: '1.0',
    uploadDate: '2025-01-05',
    expirationDate: '2026-01-05',
    status: 'Approved',
    uploadedBy: 'David Kim',
    siteId: '004',
    siteName: 'University Medical',
  },
  {
    id: '7',
    documentId: 'DOC-2025-007',
    name: 'Laboratory Manual v2.0',
    category: 'Other',
    version: '2.0',
    uploadDate: '2025-04-12',
    expirationDate: '2026-04-12',
    status: 'Approved',
    uploadedBy: 'Dr. James Wilson',
  },
  {
    id: '8',
    documentId: 'DOC-2025-008',
    name: 'Pharmacy Manual v1.5',
    category: 'Other',
    version: '1.5',
    uploadDate: '2025-05-20',
    expirationDate: '2026-05-20',
    status: 'Approved',
    uploadedBy: 'Sarah Johnson',
  },
];

// Demo Deviations Data
export const demoDeviations: Deviation[] = [
  {
    id: '1',
    deviationId: 'DEV-2025-001',
    siteId: '001',
    siteName: 'Memorial Hospital',
    severity: 'Minor',
    type: 'Visit Window',
    description: 'Patient PT-0023 visit conducted 2 days outside protocol-defined window.',
    reportedDate: '2025-11-20',
    reportedBy: 'Sarah Johnson',
    correctiveAction: 'Site staff retrained on visit scheduling procedures.',
    status: 'Resolved',
    dueDate: '2025-12-05',
  },
  {
    id: '2',
    deviationId: 'DEV-2025-002',
    siteId: '002',
    siteName: 'City Medical Center',
    severity: 'Major',
    type: 'Inclusion/Exclusion',
    description: 'Patient PT-0045 enrolled despite not meeting inclusion criterion #4.',
    reportedDate: '2025-11-18',
    reportedBy: 'Michael Chen',
    correctiveAction: 'Patient discontinued from study. Site staff retrained on eligibility criteria.',
    status: 'Under Investigation',
    dueDate: '2025-12-10',
  },
  {
    id: '3',
    deviationId: 'DEV-2025-003',
    siteId: '003',
    siteName: 'Regional Health Clinic',
    severity: 'Minor',
    type: 'Informed Consent',
    description: 'ICF signed after study procedures initiated for PT-0067.',
    reportedDate: '2025-11-15',
    reportedBy: 'Emily Rodriguez',
    correctiveAction: 'Site staff counseled. Additional training scheduled.',
    status: 'Closed',
    dueDate: '2025-11-30',
  },
  {
    id: '4',
    deviationId: 'DEV-2025-004',
    siteId: '004',
    siteName: 'University Medical',
    severity: 'Minor',
    type: 'Laboratory',
    description: 'Lab sample collected outside protocol-specified time window.',
    reportedDate: '2025-11-22',
    reportedBy: 'David Kim',
    correctiveAction: 'Lab procedures reviewed with site staff.',
    status: 'Open',
    dueDate: '2025-12-08',
  },
  {
    id: '5',
    deviationId: 'DEV-2025-005',
    siteId: '005',
    siteName: 'Coastal Healthcare',
    severity: 'Minor',
    type: 'Documentation',
    description: 'Source document missing for concomitant medication entry.',
    reportedDate: '2025-11-10',
    reportedBy: 'Sarah Johnson',
    correctiveAction: 'Source document located and filed. Documentation procedures reinforced.',
    status: 'Resolved',
    dueDate: '2025-11-25',
  },
  {
    id: '6',
    deviationId: 'DEV-2025-006',
    siteId: '006',
    siteName: 'Downtown Clinic',
    severity: 'Major',
    type: 'Safety Reporting',
    description: 'SAE not reported to sponsor within required 24-hour timeframe.',
    reportedDate: '2025-11-24',
    reportedBy: 'Emily Rodriguez',
    correctiveAction: 'Immediate retraining on SAE reporting procedures. Daily monitoring implemented.',
    status: 'Under Investigation',
    dueDate: '2025-12-15',
  },
];

// Demo Messages Data
export const demoMessages: Message[] = [
  {
    id: '1',
    from: 'Sarah Johnson',
    to: 'admin',
    subject: 'Site Visit Report - Memorial Hospital',
    preview: 'Please find attached the monitoring visit report for Memorial Hospital...',
    content: 'Please find attached the monitoring visit report for Memorial Hospital conducted on November 20, 2025. Overall compliance was excellent with only minor findings noted. All action items have been communicated to the site.',
    date: '2025-11-26T09:30:00',
    read: false,
    starred: false,
    category: 'Site Communication',
  },
  {
    id: '2',
    from: 'Michael Chen',
    to: 'admin',
    subject: 'Query Response Needed - City Medical',
    preview: 'The site has responded to query Q-2025-002. Please review...',
    content: 'The site has responded to query Q-2025-002 regarding adverse event severity. Medical monitor review is requested before closing the query.',
    date: '2025-11-25T14:15:00',
    read: true,
    starred: true,
    category: 'Query',
  },
  {
    id: '3',
    from: 'System',
    to: 'admin',
    subject: 'Weekly Summary Report',
    preview: 'Your weekly trial activity summary is ready...',
    content: 'Weekly Summary: 5 visits completed, 12 queries resolved, 3 new alerts generated. Overall trial progress: 78% enrollment complete.',
    date: '2025-11-25T08:00:00',
    read: true,
    starred: false,
    category: 'Announcement',
  },
  {
    id: '4',
    from: 'Emily Rodriguez',
    to: 'admin',
    subject: 'Protocol Deviation Report',
    preview: 'Major protocol deviation reported at Downtown Clinic...',
    content: 'A major protocol deviation has been reported at Downtown Clinic regarding SAE reporting timeline. Immediate corrective actions have been initiated. Full report to follow.',
    date: '2025-11-24T16:45:00',
    read: false,
    starred: true,
    category: 'Alert',
  },
  {
    id: '5',
    from: 'David Kim',
    to: 'admin',
    subject: 'Training Session Scheduled',
    preview: 'GCP refresher training scheduled for December 5th...',
    content: 'GCP refresher training has been scheduled for December 5th at 2:00 PM. All CRAs are required to attend. Meeting link will be sent separately.',
    date: '2025-11-23T11:20:00',
    read: true,
    starred: false,
    category: 'General',
  },
];

// Demo Users Data
export const demoUsers: User[] = [
  {
    id: '1',
    userId: 'USR-001',
    name: 'System Administrator',
    email: 'admin@miaoda.com',
    role: 'Admin',
    organization: 'CRA.AI System',
    lastLogin: '2025-11-26T10:30:00',
    status: 'Active',
  },
  {
    id: '2',
    userId: 'USR-002',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@clinicaltrials.com',
    role: 'CRA',
    organization: 'Clinical Trials Inc.',
    lastLogin: '2025-11-26T09:15:00',
    status: 'Active',
    sitesAssigned: ['001', '005', '008'],
  },
  {
    id: '3',
    userId: 'USR-003',
    name: 'Michael Chen',
    email: 'michael.chen@clinicaltrials.com',
    role: 'CRA',
    organization: 'Clinical Trials Inc.',
    lastLogin: '2025-11-25T16:45:00',
    status: 'Active',
    sitesAssigned: ['002', '006', '009'],
  },
  {
    id: '4',
    userId: 'USR-004',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@clinicaltrials.com',
    role: 'CRA',
    organization: 'Clinical Trials Inc.',
    lastLogin: '2025-11-25T14:20:00',
    status: 'Active',
    sitesAssigned: ['003', '006', '007'],
  },
  {
    id: '5',
    userId: 'USR-005',
    name: 'David Kim',
    email: 'david.kim@clinicaltrials.com',
    role: 'CRA',
    organization: 'Clinical Trials Inc.',
    lastLogin: '2025-11-24T11:30:00',
    status: 'Active',
    sitesAssigned: ['004', '007', '010'],
  },
  {
    id: '6',
    userId: 'USR-006',
    name: 'Dr. James Wilson',
    email: 'james.wilson@sponsor.com',
    role: 'Sponsor',
    organization: 'PharmaCorp',
    lastLogin: '2025-11-26T08:00:00',
    status: 'Active',
  },
  {
    id: '7',
    userId: 'USR-007',
    name: 'Dr. Lisa Anderson',
    email: 'lisa.anderson@memorial.com',
    role: 'Site Staff',
    organization: 'Memorial Hospital',
    lastLogin: '2025-11-25T17:30:00',
    status: 'Active',
    sitesAssigned: ['001'],
  },
  {
    id: '8',
    userId: 'USR-008',
    name: 'Dr. Robert Martinez',
    email: 'robert.martinez@citymedical.com',
    role: 'Site Staff',
    organization: 'City Medical Center',
    lastLogin: '2025-11-25T15:45:00',
    status: 'Active',
    sitesAssigned: ['002'],
  },
  {
    id: '9',
    userId: 'USR-009',
    name: 'Jennifer Lee',
    email: 'jennifer.lee@sponsor.com',
    role: 'Sponsor',
    organization: 'PharmaCorp',
    lastLogin: '2025-11-24T09:00:00',
    status: 'Active',
  },
  {
    id: '10',
    userId: 'USR-010',
    name: 'Thomas Brown',
    email: 'thomas.brown@clinicaltrials.com',
    role: 'CRA',
    organization: 'Clinical Trials Inc.',
    lastLogin: '2025-11-20T13:15:00',
    status: 'Inactive',
    sitesAssigned: ['010'],
  },
];
