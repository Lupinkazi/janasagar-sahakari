"use server";

import { revalidatePath } from "next/cache";
import { ratePlans } from "@/lib/content/rates";
import { requireAdminAction } from "@/lib/server/auth";
import { getEnv } from "@/lib/server/env";

export async function saveRate(id: string, revision: number, input: string) {
  await requireAdminAction();
  const plan = ratePlans.find((item) => item.id === id);
  if (!plan || !Number.isSafeInteger(revision) || revision < 0 || typeof input !== "string" || input.length > 24) {
    return { error: "Invalid plan or rate." };
  }

  const parts = input.trim().replace(/%$/, "").split(/\s*[-–]\s*/);
  if (parts.length > (plan.kind === "savings" ? 2 : 1) ||
      parts.some((part) => !/^(?:0|[1-9]\d{0,2})(?:\.\d{1,2})?$/.test(part) || Number(part) > 100)) {
    return { error: "Enter a percentage from 0 to 100 with up to two decimal places." };
  }
  if (Number(parts[0]) > Number(parts[1])) {
    return { error: "Enter the lower rate first." };
  }
  const rate = parts.join("-");
  try {
    const { DB } = await getEnv();
    // Never overwrite a more recent edit from another tab or administrator.
    const result = revision === 0
      ? await DB.prepare("INSERT INTO plan_rates (plan_id, rate) VALUES (?, ?) ON CONFLICT DO NOTHING")
          .bind(id, rate).run()
      : await DB.prepare("UPDATE plan_rates SET rate = ?, revision = revision + 1 WHERE plan_id = ? AND revision = ?")
          .bind(rate, id, revision).run();
    if (!result.meta.changes) return { error: "This rate has changed. Reload before editing." };
  } catch (error) {
    if (error instanceof Error && error.message.includes("no such table: plan_rates")) {
      return { error: "Apply database migration 0007 before saving rates." };
    }
    return { error: "Could not save the rate. Please try again." };
  }
  revalidatePath("/savings");
  revalidatePath("/admin/rates");
  return { rate, revision: revision + 1 };
}
