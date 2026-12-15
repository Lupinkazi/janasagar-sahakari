import type { Metadata } from "next";
import { requireAdmin } from "@/lib/server/auth";
import { getRates } from "@/lib/server/rates";
import { RateEditor } from "./RateEditor";

export const metadata: Metadata = { title: "Interest rates" };

export default async function RatesPage() {
  await requireAdmin();
  return (
    <>
      <header className="admin-page-header">
        <div>
          <h1>Interest rates</h1>
          <p>Save one plan at a time. Changes appear immediately on the public page.</p>
        </div>
        <a className="btn btn--outline" href="/savings" target="_blank" rel="noopener">View public page</a>
      </header>
      <RateEditor rates={await getRates()} />
    </>
  );
}
