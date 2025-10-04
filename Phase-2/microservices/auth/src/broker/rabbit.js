import amqp from "amqplib";
import config from "../config/config.js";

let channel, connection;

export const connect = async () => {
  try {
    connection = await amqp.connect(config.RABBITMQ_URI);
    channel = await connection.createChannel();
    console.log("Connected to RabbitMQ");
  } catch (error) {
    console.log(error);
  }
};

export const publishMessage = async (queue, message) => {
  try {
    if (!channel) {
      await connect();
    }
    await channel.assertQueue(queue, { durable: true });
    channel.sendToQueue(
      queue,
      Buffer.from(JSON.stringify(message), { persistent: true })
    );
  } catch (error) {
    console.log(error);
  }
};
