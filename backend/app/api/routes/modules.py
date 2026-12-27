from typing import Annotated

from fastapi import APIRouter, HTTPException, Path

from app.schemas.module import ModuleInfo
from app.services.module_registry import find_module, list_modules

router = APIRouter(prefix="/modules", tags=["modules"])


@router.get("", response_model=list[ModuleInfo])
def get_modules() -> list[ModuleInfo]:
    return list_modules()


@router.get("/{slug}", response_model=ModuleInfo)
def get_module(slug: Annotated[str, Path(pattern=r"^[a-z-]{1,40}$")]) -> ModuleInfo:
    module = find_module(slug)
    if module is None:
        raise HTTPException(status_code=404, detail="Module not found")
    return module
