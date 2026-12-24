import { httpServerHandler } from "cloudflare:node";
import { app } from "./server";

// Cloudflare Workers Express adapter with an edge-native API request limit.
app.listen(8787);
const nodeHandler = httpServerHandler({ port: 8787 });

interface Env {
  AI_API_RATE_LIMITER: {
    limit(input: { key: string; delta?: number }): Promise<{ success: boolean }>;
  };
}

export default {
  async fetch(request: Request, env: Env, ctx: any) {
    const url = new URL(request.url);

    if (url.pathname.startsWith("/api/") && request.method === "POST") {
      const clientIp = request.headers.get("CF-Connecting-IP") || "unknown";
      const requestWeight = url.pathname === "/api/transcribe-and-evaluate-audio" ? 2 : 1;
      const { success } = await env.AI_API_RATE_LIMITER.limit({
        key: `${clientIp}:${url.pathname}`,
        delta: requestWeight,
      });

      if (!success) {
        return Response.json(
          { error: "Too many AI requests. Please wait one minute and try again." },
          { status: 429, headers: { "Retry-After": "60" } },
        );
      }
    }

    const response = await nodeHandler.fetch!(request, env, ctx);
    const headers = new Headers(response.headers);
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("X-Frame-Options", "DENY");
    headers.set("Permissions-Policy", "camera=(self), microphone=(self), geolocation=()");
    headers.set("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};
