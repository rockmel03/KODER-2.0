import config from "./config/config.js";
import http from "http";
import app from "./app.js";
import transporter from "./utils/email.js";
import { connect } from "./broker/rabbit.js";
import listener from "./broker/listner.js";

const port = config.PORT;
const server = http.createServer(app);

transporter.verify((error, success) => {
  if (error) {
    console.error("Error connecting to email server:", error);
  } else {
    console.log("Email server is ready to send messages");
  }
});

connect()
  .then(() => {
    listener();
  })
  .catch((error) => {
    console.log("error connecting to rabbitmq", error);
  });

server.listen(port, () => {
  console.log(`notification service running on port ${port}`);
});
