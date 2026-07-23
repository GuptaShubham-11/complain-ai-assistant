from sqlalchemy import Column, Integer, String, Text

from app.database import Base


class Complaint(Base):
    __tablename__ = "complaints"

    id = Column(Integer, primary_key=True, index=True)

    # Origin & Customer Details
    complaint_source = Column(String(100), nullable=True)
    customer_name = Column(String(255), nullable=True)

    # Product & Batch Details
    product_name = Column(String(255), nullable=True)
    product_strength = Column(String(100), nullable=True)
    batch_number = Column(String(100), nullable=True)
    manufacturing_date = Column(String(20), nullable=True)
    expiry_date = Column(String(20), nullable=True)
    quantity_affected = Column(String(100), nullable=True)

    # Complaint Details
    complaint_type = Column(String(100), nullable=True)
    complaint_date = Column(String(20), nullable=True)
    description = Column(Text, nullable=True)

    # Assessment
    severity = Column(String(20), nullable=True)
    priority = Column(String(20), nullable=True)

    # AI Summary
    summary = Column(Text, nullable=True)

    # Next Action
    next_action_suggested = Column(Text, nullable=True)

    # Initial Risk Assessment
    initial_risk_assessment = Column(Text, nullable=True)