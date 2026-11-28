import { AppNav } from "@/components/learn/AppNav";
import { Container } from "@/components/ui";

export default function HubLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="border-b border-ink-100 bg-white">
        <Container><AppNav /></Container>
      </div>
      {children}
    </>
  );
}
