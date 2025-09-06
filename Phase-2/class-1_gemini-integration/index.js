import http from "http";
import { generateContent } from "./gemini.js";

const server = http.createServer(async (req, res) => {
  if (req.url === "/api/ask" && req.method === "POST") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      body = JSON.parse(body); // parse json body

      generateContent(body.prompt)
        .then((response) => {
          res.statusCode = 200;
          res.setHeader("content-type", "application/json");
          res.end(JSON.stringify({ result: response.text }));
        })
        .catch((err) => {
          res.statusCode = 500;
          res.setHeader("content-type", "application/json");
          res.end(JSON.stringify({ error: err.message }));
        });
    });
  } else {
    res.statusCode = 200;
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ message: "hello world!" }));
  }
});

server.listen(8080, () => console.log("server is listning on port : " + 8080));
