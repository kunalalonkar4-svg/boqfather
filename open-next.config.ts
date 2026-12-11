import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import { withRegionalCache } from "@opennextjs/cloudflare/overrides/incremental-cache/regional-cache";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Pages are pre-rendered at build time; serve that cache from the static assets bundle.
// The regional cache keeps hot pages in the data centre's Cache API, and cache interception answers
// pre-rendered pages before the Next.js server code is loaded, so most visits skip the slow path.
export default defineCloudflareConfig({
  incrementalCache: withRegionalCache(staticAssetsIncrementalCache, { mode: "long-lived" }),
  enableCacheInterception: true,
});
