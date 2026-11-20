import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Pages that show admin-editable content read D1 on every request, so no
// incremental cache is needed for them to stay current.
export default defineCloudflareConfig({});
