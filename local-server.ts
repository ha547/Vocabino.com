import "dotenv/config";
import express from "express";
import path from "node:path";
import { createServer as createViteServer } from "vite";

async function startServer() {

  process.env.PORT = process.env.PORT || "3000";

  const { app } = await import("./server");

  const PORT = Number(process.env.PORT) || 3000;

  if (process.env.NODE_ENV !== "production") {

    const vite = await createViteServer({
      server: {
        middlewareMode: true
      },
      appType: "spa"
    });

    app.use(vite.middlewares);

  } else {

    const publicPath = path.resolve(process.cwd(), "public");
    const distPath = path.resolve(process.cwd(), "dist");

    // Serve publisher/legal and editorial pages directly from /public first.
    // Keep index.html handling in the built Vite output below.
    app.use(express.static(publicPath, { index: false }));
    app.use(express.static(distPath));

    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });

  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Vocabino running on port ${PORT}`);
  });

}

startServer().catch(error => {
  console.error("Vocabino startup failed:", error);
  process.exitCode = 1;
});