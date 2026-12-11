import type { LegalSection } from "@/lib/legal-document";
import { LegalContents } from "./contents-shared";

export default function LegalContentsStatic({
  sections,
  email,
}: {
  sections: LegalSection[];
  email: { value: string; href: string };
}) {
  return (
    <LegalContents
      sections={sections}
      activeId={sections[0]?.id}
      mobileOpen
      email={email}
    />
  );
}
