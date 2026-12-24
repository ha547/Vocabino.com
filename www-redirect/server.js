const http = require("node:http");

const port = Number(process.env.PORT || 3000);

http.createServer((req, res) => {
  const destination = new URL(req.url || "/", "https://vocabino.com");
  res.writeHead(301, {
    Location: destination.toString(),
    "Cache-Control": "public, max-age=300"
  });
  res.end();
}).listen(port, "0.0.0.0", () => {
  console.log(`Vocabino www redirect listening on ${port}`);
});
