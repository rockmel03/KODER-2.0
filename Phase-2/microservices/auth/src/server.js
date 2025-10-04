import http from "http";
import config from "./config/config.js";
import { connectDB } from "./db/index.js";
import { connect } from "./broker/rabbit.js";
import app from "./app.js";

const port = config.PORT;
const server = http.createServer(app);

connectDB()
  .then(() => {
    connect();
    server.listen(port, () => {
      console.log(`auth server is listning on port : ${port}`);
    });
  })
  .catch((err) => {
    console.log(err);
    process.exit(1);
  });
