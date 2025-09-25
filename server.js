import Fastify from "fastify";
import dotenv from 'dotenv';
import productsRouter from "./routes/productsRouter.js";
import cors from "@fastify/cors";

dotenv.config();

const fastify = Fastify({
  logger: {
    transport: {
      target: 'pino-pretty',
      options: {
        translateTime: 'SYS:standard',
        ignore: 'pid,hostname',
        singleLine: false,
      },
    },
  },
});

await fastify.register(cors, {
  origin: [`https://${process.env.SHOPIFY_STORE_DOMAIN}`], // or specify ['http://localhost:3000']
});

fastify.register(productsRouter, { prefix: 'api/' });

try {
  fastify.listen({ port: process.env.PORT || 8000, host: '0.0.0.0' });
  fastify.log.info(`Server listening at port ${process.env.PORT}`);
} catch (error) {
  fastify.log.error(error);
  process.exit(1);
}
