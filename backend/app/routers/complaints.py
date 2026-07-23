from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app import crud, schemas
from app.database import get_db

router = APIRouter(
    prefix="/complaints",
    tags=["Complaints"],
)


@router.post(
    "/",
    response_model=schemas.ComplaintResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_complaint(
    complaint: schemas.ComplaintCreate,
    db: Session = Depends(get_db),
):
    print(complaint, 'compalint')
    return crud.create_complaint(db, complaint)


@router.get(
    "/",
    response_model=list[schemas.ComplaintResponse],
)
def get_all_complaints(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
):
    return crud.get_complaints(
        db=db,
        skip=skip,
        limit=limit,
    )


@router.get(
    "/{complaint_id}",
    response_model=schemas.ComplaintResponse,
)
def get_complaint(
    complaint_id: int,
    db: Session = Depends(get_db),
):
    complaint = crud.get_complaint(
        db,
        complaint_id,
    )

    if complaint is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Complaint not found",
        )

    return complaint


@router.put(
    "/{complaint_id}",
    response_model=schemas.ComplaintResponse,
)
def update_complaint(
    complaint_id: int,
    complaint: schemas.ComplaintUpdate,
    db: Session = Depends(get_db),
):
    updated = crud.update_complaint(
        db,
        complaint_id,
        complaint,
    )

    if updated is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Complaint not found",
        )

    return updated


@router.delete(
    "/{complaint_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_complaint(
    complaint_id: int,
    db: Session = Depends(get_db),
):
    deleted = crud.delete_complaint(
        db,
        complaint_id,
    )

    if deleted is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Complaint not found",
        )

    return