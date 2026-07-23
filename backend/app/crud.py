from sqlalchemy.orm import Session

from app import models, schemas


def create_complaint(
    db: Session,
    complaint: schemas.ComplaintCreate,
):
    db_complaint = models.Complaint(
        **complaint.model_dump()
    )

    db.add(db_complaint)
    db.commit()
    db.refresh(db_complaint)

    return db_complaint


def get_complaints(
    db: Session,
    skip: int = 0,
    limit: int = 100,
):
    return (
        db.query(models.Complaint)
        .offset(skip)
        .limit(limit)
        .all()
    )


def get_complaint(
    db: Session,
    complaint_id: int,
):
    return (
        db.query(models.Complaint)
        .filter(models.Complaint.id == complaint_id)
        .first()
    )


def update_complaint(
    db: Session,
    complaint_id: int,
    complaint: schemas.ComplaintUpdate,
):
    db_complaint = get_complaint(db, complaint_id)

    if not db_complaint:
        return None

    update_data = complaint.model_dump(exclude_unset=True)

    for field, value in update_data.items():
        setattr(db_complaint, field, value)

    db.commit()
    db.refresh(db_complaint)

    return db_complaint


def delete_complaint(
    db: Session,
    complaint_id: int,
):
    db_complaint = get_complaint(db, complaint_id)

    if not db_complaint:
        return None

    db.delete(db_complaint)
    db.commit()

    return db_complaint