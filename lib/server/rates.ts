import "server-only";
import { ratePlans, type PublishedRate } from "@/lib/content/rates";
import { getEnv } from "./env";

export async function getRates(): Promise<PublishedRate[]> {
  const { DB } = await getEnv();
  const overrides = new Map<string, { rate: string; revision: number }>();
  try {
    const { results } = await DB.prepare("SELECT plan_id, rate, revision FROM plan_rates")
      .all<{ plan_id: string; rate: string; revision: number }>();
    for (const row of results) overrides.set(row.plan_id, { rate: row.rate, revision: row.revision });
  } catch (error) {
    // A code rollout can precede migration 0007. Never substitute defaults for a DB outage.
    if (!(error instanceof Error && error.message.includes("no such table: plan_rates"))) throw error;
  }
  return ratePlans.map((plan) => ({
    ...plan,
    ...(overrides.get(plan.id) ?? { rate: plan.defaultRate, revision: 0 }),
  }));
}
