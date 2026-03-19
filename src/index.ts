import fastify from "fastify";
import type { IProduct } from "./types.js";
import { getProductsSchema } from "./schemas.js";

const server = fastify();
const products: IProduct[] = [
  {
    id: "1",
    name: "Book1",
    description: "hello it's description1",
    price: 2,
    category: "books",
    inStock: true,
  },
  {
    id: "2",
    name: "Book2",
    description: "hello it's description2",
    price: 3,
    category: "books",
    inStock: false,
  },
];

server.get(
  "/api/products",
  { schema: getProductsSchema },
  async (request, reply) => {
    try {
      reply.code(200).send(products);
    } catch (error) {
      console.log(error);
    }
  },
);

server.listen({ port: 8080 }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Server listening at ${address}`);
});
