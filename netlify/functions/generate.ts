import type { Handler } from "@netlify/functions";

export const handler: Handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, headers: { Allow: "POST" }, body: "Method not allowed" };
  }

  // Provider adapters are intentionally not stubbed with fake output.
  // Add authentication, quota checks, validation and a server-side adapter
  // before enabling real image/video/audio generation.
  return {
    statusCode: 501,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
    body: JSON.stringify({
      error: "PROVIDER_NOT_CONFIGURED",
      message: "No generation provider is configured yet. Add a server-side adapter and secret in Netlify environment variables."
    })
  };
};