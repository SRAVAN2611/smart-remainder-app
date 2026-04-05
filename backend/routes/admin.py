from flask import Blueprint

from services import build_admin_summary
from utils.api import success_response
from utils.auth import roles_required

admin_bp = Blueprint("admin", __name__, url_prefix="/admin")


@admin_bp.get("/overview")
@roles_required("admin")
def get_admin_overview():
    return success_response(
        "Admin overview loaded successfully.",
        data=build_admin_summary(),
    )
