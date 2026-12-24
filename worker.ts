import { handleAsNodeRequest } from "cloudflare:node";
import { app } from "./server";

// Cloudflare Workers Express adapter with an edge-native API request limit.
app.listen(8787);

interface Env {
  AI_API_RATE_LIMITER: {
    limit(input: { key: string }): Promise<{ success: boolean }>;
  };
}

export default {
  async fetch(request: Request, env: Env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/") && request.method === "POST") {
      const clientIp = request.headers.get("CF-Connecting-IP") || "unknown";
      const { success } = await env.AI_API_RATE_LIMITER.limit({
        key: `${clientIp}:${url.pathname}`,
      });

      if (!success) {
        return Response.json(
          { error: "Too many AI requests. Please wait one minute and try again." },
          { status: 429, headers: { "Retry-After": "60" } },
        );
      }
    }

    return handleAsNodeRequest(8787, request);
  },
};
