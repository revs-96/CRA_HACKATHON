from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey, Text, Float
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from database import Base
import uuid

def generate_uuid():
    return str(uuid.uuid4())

class Profile(Base):
    __tablename__ = "profiles"

    id = Column(String, primary_key=True, default=generate_uuid)
    email = Column(String, unique=True, index=True, nullable=True)
    full_name = Column(String, nullable=True)
    role = Column(String, default="cra") # cra, sponsor, site_staff, admin
    organization = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

class Site(Base):
    __tablename__ = "sites"

    id = Column(String, primary_key=True, default=generate_uuid)
    site_number = Column(String, nullable=True)
    site_name = Column(String, index=True)
    principal_investigator = Column(String, nullable=True)
    address = Column(String, nullable=True)
    city = Column(String, nullable=True)
    state = Column(String, nullable=True)
    country = Column(String, nullable=True)
    postal_code = Column(String, nullable=True)
    phone = Column(String, nullable=True)
    email = Column(String, nullable=True)
    status = Column(String, default="active") # active, inactive, pending
    enrollment_target = Column(Integer, default=0)
    current_enrollment = Column(Integer, default=0)
    irb_approval_date = Column(DateTime(timezone=True), nullable=True)
    contract_status = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    visits = relationship("SiteVisit", back_populates="site", cascade="all, delete-orphan")
    action_items = relationship("ActionItem", back_populates="site", cascade="all, delete-orphan")
    verifications = relationship("DataVerification", back_populates="site", cascade="all, delete-orphan")
    queries = relationship("Query", back_populates="site", cascade="all, delete-orphan")
    alerts = relationship("Alert", back_populates="site", cascade="all, delete-orphan")
    documents = relationship("Document", back_populates="site", cascade="all, delete-orphan")
    deviations = relationship("ProtocolDeviation", back_populates="site", cascade="all, delete-orphan")

class SiteVisit(Base):
    __tablename__ = "site_visits"

    id = Column(String, primary_key=True, default=generate_uuid)
    site_id = Column(String, ForeignKey("sites.id"))
    monitor_id = Column(String, ForeignKey("profiles.id"), nullable=True)
    visit_type = Column(String, nullable=True) # initiation, monitoring, closeout, remote
    scheduled_date = Column(DateTime(timezone=True), nullable=True)
    actual_date = Column(DateTime(timezone=True), nullable=True)
    status = Column(String, default="scheduled") # scheduled, completed, cancelled, rescheduled
    notes = Column(Text, nullable=True)
    follow_up_required = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    site = relationship("Site", back_populates="visits")
    monitor = relationship("Profile")

class ActionItem(Base):
    __tablename__ = "action_items"

    id = Column(String, primary_key=True, default=generate_uuid)
    visit_id = Column(String, ForeignKey("site_visits.id"), nullable=True)
    site_id = Column(String, ForeignKey("sites.id"))
    assigned_to = Column(String, ForeignKey("profiles.id"), nullable=True)
    title = Column(String, nullable=True)
    description = Column(Text, nullable=True)
    priority = Column(String, default="medium") # low, medium, high, critical
    status = Column(String, default="open") # open, in_progress, completed, overdue
    due_date = Column(DateTime(timezone=True), nullable=True)
    completed_date = Column(DateTime(timezone=True), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    site = relationship("Site", back_populates="action_items")
    assignee = relationship("Profile")

class DataVerification(Base):
    __tablename__ = "data_verifications"

    id = Column(String, primary_key=True, default=generate_uuid)
    site_id = Column(String, ForeignKey("sites.id"))
    patient_id = Column(String, nullable=True)
    visit_number = Column(String, nullable=True)
    verification_date = Column(DateTime(timezone=True), nullable=True)
    verified_by = Column(String, ForeignKey("profiles.id"), nullable=True)
    data_points_checked = Column(Integer, default=0)
    discrepancies_found = Column(Integer, default=0)
    integrity_score = Column(Float, nullable=True)
    status = Column(String, default="pending") # pending, in_progress, completed, issues_found
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    site = relationship("Site", back_populates="verifications")
    verifier = relationship("Profile")

class Query(Base):
    __tablename__ = "queries"

    id = Column(String, primary_key=True, default=generate_uuid)
    site_id = Column(String, ForeignKey("sites.id"))
    patient_id = Column(String, nullable=True)
    query_type = Column(String, nullable=True) # minor, moderate, complex
    category = Column(String, nullable=True)
    subject = Column(String, nullable=True)
    description = Column(Text, nullable=True)
    raised_by = Column(String, ForeignKey("profiles.id"), nullable=True)
    assigned_to = Column(String, ForeignKey("profiles.id"), nullable=True)
    status = Column(String, default="open") # open, pending_response, resolved, closed
    priority = Column(String, default="medium") # low, medium, high
    response = Column(Text, nullable=True)
    resolution_date = Column(DateTime(timezone=True), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    site = relationship("Site", back_populates="queries")
    raiser = relationship("Profile", foreign_keys=[raised_by])
    assignee = relationship("Profile", foreign_keys=[assigned_to])

class Alert(Base):
    __tablename__ = "alerts"

    id = Column(String, primary_key=True, default=generate_uuid)
    site_id = Column(String, ForeignKey("sites.id"))
    alert_type = Column(String, nullable=True) # outlier, trend, compliance, safety
    severity = Column(String, default="info") # info, warning, critical
    title = Column(String, nullable=True)
    description = Column(Text, nullable=True)
    detected_at = Column(DateTime(timezone=True), nullable=True)
    acknowledged_by = Column(String, ForeignKey("profiles.id"), nullable=True)
    acknowledged_at = Column(DateTime(timezone=True), nullable=True)
    status = Column(String, default="active") # active, acknowledged, resolved
    resolution_notes = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    site = relationship("Site", back_populates="alerts")
    acknowledger = relationship("Profile")

class Document(Base):
    __tablename__ = "documents"

    id = Column(String, primary_key=True, default=generate_uuid)
    site_id = Column(String, ForeignKey("sites.id"))
    document_type = Column(String, nullable=True)
    document_name = Column(String, nullable=True)
    file_url = Column(String, nullable=True)
    file_size = Column(Integer, nullable=True)
    version = Column(String, default="1.0")
    uploaded_by = Column(String, ForeignKey("profiles.id"), nullable=True)
    upload_date = Column(DateTime(timezone=True), server_default=func.now())
    expiration_date = Column(DateTime(timezone=True), nullable=True)
    status = Column(String, default="current") # current, expired, pending_review
    compliance_status = Column(String, default="pending") # compliant, non_compliant, pending
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    site = relationship("Site", back_populates="documents")
    uploader = relationship("Profile")

class ProtocolDeviation(Base):
    __tablename__ = "protocol_deviations"

    id = Column(String, primary_key=True, default=generate_uuid)
    site_id = Column(String, ForeignKey("sites.id"))
    patient_id = Column(String, nullable=True)
    deviation_type = Column(String, nullable=True)
    severity = Column(String, default="minor") # minor, major, critical
    description = Column(Text, nullable=True)
    detected_date = Column(DateTime(timezone=True), nullable=True)
    detected_by = Column(String, ForeignKey("profiles.id"), nullable=True)
    corrective_action = Column(Text, nullable=True)
    preventive_action = Column(Text, nullable=True)
    status = Column(String, default="open") # open, under_review, resolved
    resolution_date = Column(DateTime(timezone=True), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    site = relationship("Site", back_populates="deviations")
    reporter = relationship("Profile", foreign_keys=[detected_by])

class Communication(Base):
    __tablename__ = "communications"

    id = Column(String, primary_key=True, default=generate_uuid)
    sender_id = Column(String, ForeignKey("profiles.id"), nullable=True)
    recipient_id = Column(String, ForeignKey("profiles.id"), nullable=True)
    site_id = Column(String, ForeignKey("sites.id"), nullable=True)
    subject = Column(String, nullable=True)
    message = Column(Text, nullable=True)
    message_type = Column(String, default="direct") # direct, announcement, broadcast
    is_read = Column(Boolean, default=False)
    read_at = Column(DateTime(timezone=True), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    sender = relationship("Profile", foreign_keys=[sender_id])
    recipient = relationship("Profile", foreign_keys=[recipient_id])
    site = relationship("Site")
