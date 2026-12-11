from django.contrib import admin

from .models import DocsSettings, PitchSection, TeamMember


@admin.register(DocsSettings)
class DocsSettingsAdmin(admin.ModelAdmin):
    list_display = ("is_enabled", "visible_from", "visible_until", "updated_by", "updated_at")


@admin.register(PitchSection)
class PitchSectionAdmin(admin.ModelAdmin):
    list_display = ("order", "title", "slug", "is_active", "updated_at")
    ordering = ("order",)


@admin.register(TeamMember)
class TeamMemberAdmin(admin.ModelAdmin):
    list_display = ("display_order", "name", "role", "email", "updated_at")
    ordering = ("display_order",)
