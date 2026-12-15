import { getRates } from "@/lib/server/rates";
import type { Metadata } from "next";
import { PageShell } from "../PageShell";
import { SavingsFunnel } from "../SavingsFunnel";
import { SavingsPlanProvider, SavingsPlanSelector } from "../SavingsPlan";

export const metadata: Metadata = { title: "बचत तथा कर्जा | जनसागर सहकारी" };

export default async function Page() {
  return (
    <SavingsPlanProvider>
      <PageShell
        heroAction={<SavingsPlanSelector />}
        pageId="savings"
        background="/about_us_bg.webp"
      >
        <SavingsFunnel rates={await getRates()} />
      </PageShell>
    </SavingsPlanProvider>
  );
}
