import "./config/env.js";
import http from "http";
import app from "./app.js";
import { connectDB } from "./db/index.js";
import { connectSocketIo } from "./socket/index.js";
import logger from "./config/logger.js";

const port = process.env.PORT;
const server = http.createServer(app);

connectDB().then(() => {
  connectSocketIo(server);
  server.listen(port, () =>
    logger.info(`server is listning on port : ${port}`)
  );
});
