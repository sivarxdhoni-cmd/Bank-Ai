from typing import Literal

from pydantic import BaseModel


class ModuleInfo(BaseModel):
    slug: str
    name: str
    status: Literal["foundation", "planned"]
