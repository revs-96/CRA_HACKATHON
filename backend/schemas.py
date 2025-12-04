from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

# Profile
class ProfileBase(BaseModel):
    email: Optional[str] = None
    full_name: Optional[str] = None
    role: Optional[str] = "cra"
    organization: Optional[str] = None

class ProfileCreate(ProfileBase):
    pass

class Profile(ProfileBase):
    id: str
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

# Site
class SiteBase(BaseModel):
    site_number: Optional[str] = None
    site_name: str
    principal_investigator: Optional[str] = None
    address: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    country: Optional[str] = None
    postal_code: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    status: Optional[str] = "active"
    enrollment_target: Optional[int] = 0
    current_enrollment: Optional[int] = 0
    irb_approval_date: Optional[datetime] = None
    contract_status: Optional[str] = None

class SiteCreate(SiteBase):
    pass

class Site(SiteBase):
    id: str
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

# SiteVisit
class SiteVisitBase(BaseModel):
    site_id: str
    monitor_id: Optional[str] = None
    visit_type: Optional[str] = None
    scheduled_date: Optional[datetime] = None
    actual_date: Optional[datetime] = None
    status: Optional[str] = "scheduled"
    notes: Optional[str] = None
    follow_up_required: Optional[bool] = False

class SiteVisitCreate(SiteVisitBase):
    pass

class SiteVisit(SiteVisitBase):
    id: str
    created_at: datetime
    updated_at: Optional[datetime] = None
    site_name: Optional[str] = None # For UI convenience
    cra_name: Optional[str] = None # For UI convenience

    class Config:
        from_attributes = True

# ActionItem
class ActionItemBase(BaseModel):
    visit_id: Optional[str] = None
    site_id: str
    assigned_to: Optional[str] = None
    title: Optional[str] = None
    description: Optional[str] = None
    priority: Optional[str] = "medium"
    status: Optional[str] = "open"
    due_date: Optional[datetime] = None
    completed_date: Optional[datetime] = None

class ActionItemCreate(ActionItemBase):
    pass

class ActionItem(ActionItemBase):
    id: str
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

# DataVerification
class DataVerificationBase(BaseModel):
    site_id: str
    patient_id: Optional[str] = None
    visit_number: Optional[str] = None
    verification_date: Optional[datetime] = None
    verified_by: Optional[str] = None
    data_points_checked: Optional[int] = 0
    discrepancies_found: Optional[int] = 0
    integrity_score: Optional[float] = None
    status: Optional[str] = "pending"
    notes: Optional[str] = None

class DataVerificationCreate(DataVerificationBase):
    pass

class DataVerification(DataVerificationBase):
    id: str
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

# Query
class QueryBase(BaseModel):
    site_id: str
    patient_id: Optional[str] = None
    query_type: Optional[str] = None
    category: Optional[str] = None
    subject: Optional[str] = None
    description: Optional[str] = None
    raised_by: Optional[str] = None
    assigned_to: Optional[str] = None
    status: Optional[str] = "open"
    priority: Optional[str] = "medium"
    response: Optional[str] = None
    resolution_date: Optional[datetime] = None

class QueryCreate(QueryBase):
    pass

class Query(QueryBase):
    id: str
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

# Alert
class AlertBase(BaseModel):
    site_id: str
    alert_type: Optional[str] = None
    severity: Optional[str] = "info"
    title: Optional[str] = None
    description: Optional[str] = None
    detected_at: Optional[datetime] = None
    acknowledged_by: Optional[str] = None
    acknowledged_at: Optional[datetime] = None
    status: Optional[str] = "active"
    resolution_notes: Optional[str] = None

class AlertCreate(AlertBase):
    pass

class Alert(AlertBase):
    id: str
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

# Document
class DocumentBase(BaseModel):
    site_id: str
    document_type: Optional[str] = None
    document_name: Optional[str] = None
    file_url: Optional[str] = None
    file_size: Optional[int] = None
    version: Optional[str] = "1.0"
    uploaded_by: Optional[str] = None
    upload_date: Optional[datetime] = None
    expiration_date: Optional[datetime] = None
    status: Optional[str] = "current"
    compliance_status: Optional[str] = "pending"

class DocumentCreate(DocumentBase):
    pass

class Document(DocumentBase):
    id: str
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

# ProtocolDeviation
class ProtocolDeviationBase(BaseModel):
    site_id: str
    patient_id: Optional[str] = None
    deviation_type: Optional[str] = None
    severity: Optional[str] = "minor"
    description: Optional[str] = None
    detected_date: Optional[datetime] = None
    detected_by: Optional[str] = None
    corrective_action: Optional[str] = None
    preventive_action: Optional[str] = None
    status: Optional[str] = "open"
    resolution_date: Optional[datetime] = None

class ProtocolDeviationCreate(ProtocolDeviationBase):
    pass

class ProtocolDeviation(ProtocolDeviationBase):
    id: str
    created_at: datetime
    updated_at: Optional[datetime] = None

    class Config:
        from_attributes = True

# Communication
class CommunicationBase(BaseModel):
    sender_id: Optional[str] = None
    recipient_id: Optional[str] = None
    site_id: Optional[str] = None
    subject: Optional[str] = None
    message: Optional[str] = None
    message_type: Optional[str] = "direct"
    is_read: Optional[bool] = False
    read_at: Optional[datetime] = None

class CommunicationCreate(CommunicationBase):
    pass

class Communication(CommunicationBase):
    id: str
    created_at: datetime

    class Config:
        from_attributes = True

# Dashboard Stats
class DashboardStats(BaseModel):
    totalSites: int
    activeSites: int
    totalVisits: int
    upcomingVisits: int
    openQueries: int
    activeAlerts: int
    pendingVerifications: int
    openDeviations: int
