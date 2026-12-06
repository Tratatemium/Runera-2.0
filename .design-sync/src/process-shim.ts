// Runs first in the bundle. The app reads process.env at module load
// (src/config/appConfig.ts throws without NEXT_PUBLIC_API_BASE_URL); outside
// Next there is no `process`, so give it a non-secret placeholder. The
// .invalid host never resolves, so any API call simply fails.
const g = globalThis as unknown as { process?: { env: Record<string, string | undefined> } };
g.process ??= { env: {} };
g.process.env.NEXT_PUBLIC_API_BASE_URL ??= "https://api.runera.invalid";
export {};
