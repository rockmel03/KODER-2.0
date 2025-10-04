import http from "http";
import config from "./config/config.js";
import { connectDB } from "./db/index.js";
import app from "./app.js";

const port = config.PORT;
const server = http.createServer(app);

connectDB()
  .then(() => {
    server.listen(port, () => {
      console.log(`auth server is listning on port : ${port}`);
    });
  })
  .catch((err) => {
    console.log(err);
    process.exit(1);
  });
