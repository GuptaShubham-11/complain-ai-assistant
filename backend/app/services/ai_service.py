import json
import logging
import os
import re
from typing import Any

from dotenv import load_dotenv
from groq import Groq

from app.prompts.complaint_prompt import UNIFIED_COMPLAINT_PROMPT

load_dotenv()

logger = logging.getLogger(__name__)

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

EMPTY_SCHEMA = {
    "complaintSource": "",
    "customerName": "",
    "productName": "",
    "productStrength": "",
    "batchNumber": "",
    "manufacturingDate": "",
    "expiryDate": "",
    "quantityAffected": "",
    "complaintType": "",
    "complaintDate": "",
    "description": "",
    "severity": "",
    "priority": "",
    "summary": "",
    "nextActionSuggested": "",
    "initialRiskAssessment": "",
}


def _clean_response(content: str) -> str:
    """Remove markdown code fences if the model returns them."""
    return re.sub(
        r"^```(?:json)?\s*|\s*```$",
        "",
        content,
        flags=re.MULTILINE,
    ).strip()


def _validate_response(data: dict[str, Any]) -> dict[str, Any]:
    """
    Ensure every expected field exists.
    """

    extracted = data.get("extracted_data", {})

    normalized = EMPTY_SCHEMA.copy()
    normalized.update(extracted)

    return {
        "extracted_data": normalized,
        "ui_message": data.get(
            "ui_message",
            "I couldn't generate a response.",
        ),
    }


def analyze_complaint(
    new_information: dict[str, Any],
    current_json: dict[str, Any] | None = None,
) -> dict[str, Any]:
    """
    Analyze complaint information using Groq LLM.

    Returns:
    {
        "extracted_data": {...},
        "ui_message": "..."
    }
    """

    current_state = current_json or EMPTY_SCHEMA.copy()

    payload = {
        "current_data": current_state,
        "new_information": new_information,
    }

    try:
        response = client.chat.completions.create(
            model="openai/gpt-oss-20b",
            temperature=0,
            messages=[
                {
                    "role": "system",
                    "content": UNIFIED_COMPLAINT_PROMPT,
                },
                {
                    "role": "user",
                    "content": json.dumps(payload),
                },
            ],
        )

        content = response.choices[0].message.content or ""
        content = _clean_response(content)

        result = json.loads(content)

        return _validate_response(result)

    except json.JSONDecodeError:
        logger.exception("Invalid JSON returned by model.")

        return {
            "extracted_data": current_state,
            "ui_message": (
                "I couldn't understand the AI response. "
                "Please try again."
            ),
        }

    except Exception:
        logger.exception("Groq analysis failed.")

        return {
            "extracted_data": current_state,
            "ui_message": (
                "An unexpected error occurred while analyzing "
                "the complaint."
            ),
        }