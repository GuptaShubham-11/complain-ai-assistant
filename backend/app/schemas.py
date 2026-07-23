from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


class ComplaintBase(BaseModel):
    model_config = ConfigDict(
        populate_by_name=True,
        from_attributes=True,
    )

    complaint_source: Optional[str] = Field(None, alias="complaintSource")
    customer_name: Optional[str] = Field(None, alias="customerName")

    product_name: Optional[str] = Field(None, alias="productName")
    product_strength: Optional[str] = Field(None, alias="productStrength")
    batch_number: Optional[str] = Field(None, alias="batchNumber")
    manufacturing_date: Optional[str] = Field(None, alias="manufacturingDate")
    expiry_date: Optional[str] = Field(None, alias="expiryDate")
    quantity_affected: Optional[str] = Field(None, alias="quantityAffected")

    complaint_type: Optional[str] = Field(None, alias="complaintType")
    complaint_date: Optional[str] = Field(None, alias="complaintDate")
    description: Optional[str] = None

    severity: Optional[str] = None
    priority: Optional[str] = None

    summary: Optional[str] = None
    next_action_suggested: Optional[str] = Field(
        None,
        alias="nextActionSuggested",
    )
    initial_risk_assessment: Optional[str] = Field(
        None,
        alias="initialRiskAssessment",
    )


class ComplaintCreate(ComplaintBase):
    pass


class ComplaintUpdate(ComplaintBase):
    pass


class ComplaintResponse(ComplaintBase):
    id: int