// OWNER: marketing workstream. Minimal placeholder; replace with full footer.
import { site } from "@/config/site";
import { Container } from "@/components/ui";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-ink-100 py-10 text-sm text-ink-500">
      <Container>© {new Date().getFullYear()} {site.company.legalName}</Container>
    </footer>
  );
}
