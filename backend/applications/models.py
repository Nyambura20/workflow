import uuid
from django.db import models


def generate_tracking_number():
    
    from django.utils import timezone
    from django.apps import apps
    from django.db import OperationalError, ProgrammingError

    prefix = timezone.localdate().strftime('%Y%m%d')
    try:
        Application = apps.get_model('applications', 'Application')
        # find latest tracking_number for today
        qs = Application.objects.filter(tracking_number__startswith=prefix + '-').order_by('-tracking_number')
        if not qs.exists():
            seq = 1
        else:
            last = qs.first().tracking_number
            try:
                seq = int(last.split('-')[-1]) + 1
            except Exception:
                seq = 1
    except (LookupError, OperationalError, ProgrammingError):
        seq = 1

    return f"{prefix}-{seq:04d}"

class Application(models.Model):
    TYPE_RECORDATION = 'Recordation'
    TYPE_RENEWAL = 'Renewal'
    TYPE_CHANGE_OWNERSHIP = 'Change of Ownership'
    TYPE_CHANGE_NAME = 'Change of Name'
    TYPE_DISCONTINUATION = 'Discontinuation'

    TYPE_CHOICES = [
        (TYPE_RECORDATION, TYPE_RECORDATION),
        (TYPE_RENEWAL, TYPE_RENEWAL),
        (TYPE_CHANGE_OWNERSHIP, TYPE_CHANGE_OWNERSHIP),
        (TYPE_CHANGE_NAME, TYPE_CHANGE_NAME),
        (TYPE_DISCONTINUATION, TYPE_DISCONTINUATION),
    ]

    STATUS_DRAFT = 'Draft'
    STATUS_SUBMITTED = 'Submitted'
    STATUS_UNDER_REVIEW = 'Under Review'
    STATUS_NEED_MORE = 'Need More Information'
    STATUS_APPROVED = 'Approved'
    STATUS_REJECTED = 'Rejected'

    STATUS_CHOICES = [
        (STATUS_DRAFT, STATUS_DRAFT),
        (STATUS_SUBMITTED, STATUS_SUBMITTED),
        (STATUS_UNDER_REVIEW, STATUS_UNDER_REVIEW),
        (STATUS_NEED_MORE, STATUS_NEED_MORE),
        (STATUS_APPROVED, STATUS_APPROVED),
        (STATUS_REJECTED, STATUS_REJECTED),
    ]

    tracking_number = models.CharField(max_length=64, unique=True, default=generate_tracking_number)
    applicant_name = models.CharField(max_length=200)
    applicant_email = models.EmailField()
    company_name = models.CharField(max_length=200)
    application_type = models.CharField(max_length=50, choices=TYPE_CHOICES)
    description = models.TextField(blank=True)
    status = models.CharField(max_length=32, choices=STATUS_CHOICES, default=STATUS_DRAFT)
    reviewer_comment = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    submitted_at = models.DateTimeField(null=True, blank=True)
    reviewed_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"{self.tracking_number} - {self.applicant_name} ({self.status})"
