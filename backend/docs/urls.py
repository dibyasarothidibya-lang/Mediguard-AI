from django.urls import path

from .views import (
    DocsAdminDetailView,
    DocsAdminPitchSectionView,
    DocsAdminSettingsView,
    DocsAdminTeamDetailView,
    DocsAdminTeamListCreateView,
    DocsOverviewView,
    DocsTelemetryView,
)

urlpatterns = [
    path("overview/", DocsOverviewView.as_view(), name="docs-overview"),
    path("telemetry/", DocsTelemetryView.as_view(), name="docs-telemetry"),
    path("admin/", DocsAdminDetailView.as_view(), name="docs-admin-detail"),
    path("admin/settings/", DocsAdminSettingsView.as_view(), name="docs-admin-settings"),
    path("admin/pitch/<int:pk>/", DocsAdminPitchSectionView.as_view(), name="docs-admin-pitch"),
    path("admin/team/", DocsAdminTeamListCreateView.as_view(), name="docs-admin-team-create"),
    path("admin/team/<int:pk>/", DocsAdminTeamDetailView.as_view(), name="docs-admin-team-detail"),
]
