from django.core.management.base import BaseCommand

from docs.seed_data import seed_docs_defaults


class Command(BaseCommand):
    help = "Idempotently seed DocsSettings and the 10 MediGuard AI pitch deck sections."

    def handle(self, *args, **options):
        created, existing = seed_docs_defaults()
        self.stdout.write(
            self.style.SUCCESS(
                f"Docs seed complete: {created} pitch sections created, {existing} existing preserved."
            )
        )
