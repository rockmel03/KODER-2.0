import { Server } from "socket.io";

export const connectSocketIo = (server) => {
  const io = new Server(server);

  io.on("connection", (socket) => {
    console.log("socket connected", socket.id);

    setTimeout(() => {
      socket.emit("hello", "world");
    }, 2000);

    socket.on("disconnect", () => {
      console.log("socket disconnected", socket.id);
    });
  });
};
