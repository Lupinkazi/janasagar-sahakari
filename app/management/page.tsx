import type { Metadata } from "next";
import { PageShell } from "../PageShell";
import { ManagementHoverSlider } from "./ManagementHoverSlider";

export const metadata: Metadata = { title: "सञ्चालक | जनसागर सहकारी" };

export default function Page() {
  return (
    <PageShell pageId="management" background="/about_us_bg.webp" hideSubSections>
      <ManagementHoverSlider />
    </PageShell>
  );
}
