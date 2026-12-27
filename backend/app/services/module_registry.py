"""The nine platform modules. A later phase adds a service and router per module."""
from app.schemas.module import ModuleInfo

_MODULES = [
    ("learn", "Insurance Awareness and Interactive Learning", "planned"),
    ("assistant", "AI-Powered Personalized Insurance Assistant", "planned"),
    ("languages", "Multilingual Insurance Accessibility", "planned"),
    ("policy-analyzer", "AI-Based Policy PDF Analyzer", "planned"),
    ("calculator", "Personalized Insurance Protection Calculator", "planned"),
    ("claims", "Insurance Claim Guidance Assistant", "planned"),
    ("dashboard", "Personalized User Dashboard", "foundation"),
    ("fraud-alerts", "Fraud Detection and Suspicious Activity Alerts", "planned"),
    ("community", "Insurance Community and People Connection", "planned"),
]


def list_modules() -> list[ModuleInfo]:
    return [ModuleInfo(slug=s, name=n, status=st) for s, n, st in _MODULES]


def find_module(slug: str) -> ModuleInfo | None:
    return next((m for m in list_modules() if m.slug == slug), None)
