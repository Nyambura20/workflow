from ninja import Router, Schema
from typing import List, Optional
from .models import Application
from django.shortcuts import get_object_or_404
from datetime import datetime

api = Router()

class ApplicationIn(Schema):
    applicant_name: str
    applicant_email: str
    company_name: str
    application_type: str
    description: Optional[str] = ''

class ApplicationOut(Schema):
    id: int
    tracking_number: str
    applicant_name: str
    applicant_email: str
    company_name: str
    application_type: str
    description: Optional[str]
    status: str
    reviewer_comment: Optional[str]
    created_at: datetime
    updated_at: datetime
    submitted_at: Optional[datetime]
    reviewed_at: Optional[datetime]

class DecisionIn(Schema):
    decision: str
    reviewer_comment: Optional[str] = None

@api.post('/', response=ApplicationOut)
def create_application(request, payload: ApplicationIn):
    app = Application.objects.create(
        applicant_name=payload.applicant_name,
        applicant_email=payload.applicant_email,
        company_name=payload.company_name,
        application_type=payload.application_type,
        description=payload.description or '',
        status=Application.STATUS_DRAFT,
    )
    return app

@api.get('/', response=List[ApplicationOut])
def list_applications(request):
    qs = Application.objects.all().order_by('-created_at')
    return qs

@api.get('/{app_id}', response=ApplicationOut)
def get_application(request, app_id: int):
    app = get_object_or_404(Application, pk=app_id)
    return app

@api.put('/{app_id}', response=ApplicationOut)
def update_application(request, app_id: int, payload: ApplicationIn):
    app = get_object_or_404(Application, pk=app_id)
    if app.status not in [Application.STATUS_DRAFT, Application.STATUS_NEED_MORE]:
        return 400, {"detail": "Only Draft or Need More Information applications can be edited."}
    app.applicant_name = payload.applicant_name
    app.applicant_email = payload.applicant_email
    app.company_name = payload.company_name
    app.application_type = payload.application_type
    app.description = payload.description or ''
    app.save()
    return app

@api.post('/{app_id}/submit', response=ApplicationOut)
def submit_application(request, app_id: int):
    app = get_object_or_404(Application, pk=app_id)
    if app.status not in [Application.STATUS_DRAFT, Application.STATUS_NEED_MORE]:
        return 400, {"detail": "Only Draft or Need More Information applications can be submitted."}
    app.status = Application.STATUS_SUBMITTED
    app.submitted_at = datetime.utcnow()
    app.save()
    return app

@api.post('/{app_id}/start-review', response=ApplicationOut)
def start_review(request, app_id: int):
    app = get_object_or_404(Application, pk=app_id)
    if app.status != Application.STATUS_SUBMITTED:
        return 400, {"detail": "Only Submitted applications can move to Under Review."}
    app.status = Application.STATUS_UNDER_REVIEW
    app.reviewed_at = datetime.utcnow()
    app.save()
    return app

@api.post('/{app_id}/decision', response=ApplicationOut)
def record_decision(request, app_id: int, payload: DecisionIn):
    app = get_object_or_404(Application, pk=app_id)
    if app.status != Application.STATUS_UNDER_REVIEW:
        return 400, {"detail": "Only Under Review applications can receive a reviewer decision."}
    decision = payload.decision
    comment = payload.reviewer_comment or ''
    if decision not in [Application.STATUS_APPROVED, Application.STATUS_REJECTED, Application.STATUS_NEED_MORE]:
        return 400, {"detail": "Invalid decision."}
    if decision in [Application.STATUS_REJECTED, Application.STATUS_NEED_MORE] and not comment:
        return 400, {"detail": "Reviewer comment is required for Rejected or Need More Information."}
    app.status = decision
    app.reviewer_comment = comment
    app.reviewed_at = datetime.utcnow()
    app.save()
    return app
