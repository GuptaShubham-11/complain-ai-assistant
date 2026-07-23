from pathlib import Path
import json
import shutil
from typing import Optional

from fastapi import (
    APIRouter,
    File,
    Form,
    HTTPException,
    UploadFile,
)

from app.services.ai_service import analyze_complaint
from app.services.pdf_parser import extract_text

router = APIRouter(
    prefix="/assistant",
    tags=["AI Assistant"],
)

UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)


@router.post("/")
async def assistant(
    file: Optional[UploadFile] = File(None),
    message: Optional[str] = Form(""),
    current_data: Optional[str] = Form(None),
):
    # Require at least one input
    if not file and not message.strip():
        raise HTTPException(
            status_code=400,
            detail="Please provide a PDF, a message, or both.",
        )

    pdf_text = ""

    # Handle uploaded PDF
    if file:
        if file.content_type != "application/pdf":
            raise HTTPException(
                status_code=400,
                detail="Only PDF files are supported.",
            )

        file_path = UPLOAD_DIR / file.filename

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        pdf_text = extract_text(str(file_path))

    # Parse current form data
    parsed_current_data = None

    if current_data:
        try:
            parsed_current_data = json.loads(current_data)
        except json.JSONDecodeError:
            raise HTTPException(
                status_code=400,
                detail="Invalid current_data JSON.",
            )

    # Build structured payload for the AI
    new_information = {
        "user_message": message,
        "pdf_text": pdf_text,
    }

    print(new_information)

    result = analyze_complaint(
        new_information=json.dumps(new_information),
        current_json=parsed_current_data,
    )

    return result