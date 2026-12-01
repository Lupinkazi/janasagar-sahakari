import type { Metadata } from "next";
import { PageShell } from "../PageShell";
import { SavingsFunnel } from "../SavingsFunnel";

export const metadata: Metadata = { title: "बचत योजना | जनसागर सहकारी" };

export default function Page() {
  return (
    <PageShell pageId="savings" background="/about_us_bg.webp">
      <SavingsFunnel />
    </PageShell>
  );
}
