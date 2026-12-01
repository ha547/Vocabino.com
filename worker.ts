import { httpServerHandler } from "cloudflare:node";
import { app } from "./server";

// Cloudflare Workers Express adapter.
// Existing Express API routes are preserved.

app.listen(8787);

export default httpServerHandler({
  port: 8787
});