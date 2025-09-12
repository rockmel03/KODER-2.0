import { createServer } from "http";
import app from "./app.js";
import { connectSocketIo } from "./socket.js";

const server = createServer(app);
connectSocketIo(server);

server.listen(8080, () => console.log(`server is listning on port 8080`));
