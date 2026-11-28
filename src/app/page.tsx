// OWNER: marketing workstream. Placeholder home page.
import { Container } from "@/components/ui";
import { site } from "@/config/site";
export default function Home() {
  return <Container className="py-20"><h1 className="text-4xl font-bold">{site.name}</h1><p className="mt-4 text-ink-600">{site.tagline}</p></Container>;
}
