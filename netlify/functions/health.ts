import type { Handler } from "@netlify/functions";

export const handler: Handler = async () => ({
  statusCode: 200,
  headers: { "content-type": "application/json", "cache-control": "no-store" },
  body: JSON.stringify({
    service: "Pace Studio AI",
    status: "online",
    generation: "not_configured",
    message: "Frontend and API gateway are reachable. Configure a server-side provider adapter to enable real generation."
  })
});