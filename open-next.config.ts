import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Pages are pre-rendered at build time; serve that cache from the static assets bundle.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
