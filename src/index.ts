import fastify from "fastify";
import type { IBody, IParams, IProduct, IReply } from "./types.js";
import {
  getProductsSchema,
  getProductSchema,
  postProductSchema,
} from "./schemas.js";

const server = fastify();
const products: IProduct[] = [
  {
    id: "8a3aca80-5029-4979-b66d-9b579f8780d8",
    name: "Book1",
    description: "hello it's description1",
    price: 2,
    category: "books",
    inStock: true,
  },
  {
    id: "8a3aca80-5029-4979-b66d-9b579f8780d7",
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

server.get<{ Params: IParams; Replay: IReply }>(
  "/api/products/:productId",
  { schema: getProductSchema },
  async (request, reply) => {
    try {
      const { productId } = request.params;
      const productToReturn = products.find(
        (product) => product.id === productId,
      );
      if (productToReturn) {
        reply.code(200).send(productToReturn);
      } else {
        reply.code(404).send({ message: "No product found" });
      }
    } catch (error) {
      console.log(error);
    }
  },
);

server.post<{ Body: IBody }>(
  "/api/products",
  {
    schema: postProductSchema,
    preValidation: (request, reply, done) => {
      const { price } = request.body;
      if (price < 0 || !Number(price)) {
        reply.code(400).send({ message: "Price should be a positive number" });
      } else {
        done();
      }
    },
  },
  async (request, reply) => {
    try {
      const newProduct = request.body;
      products.push(newProduct);

      reply.code(201).send(newProduct);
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
