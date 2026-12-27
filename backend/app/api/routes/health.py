from fastapi import APIRouter

from app.core.config import APP_NAME, APP_VERSION
from app.schemas.health import HealthResponse

router = APIRouter(tags=["health"])


@router.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    return HealthResponse(status="healthy", application=APP_NAME, version=APP_VERSION)
