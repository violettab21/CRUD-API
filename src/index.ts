import fastify from "fastify";
import type { IBody, IParams, IProduct, IReply } from "./types.js";
import {
  getProductsSchema,
  getProductSchema,
  postProductSchema,
  deleteProductSchema,
  updateProductSchema,
} from "./schemas.js";
import { randomUUID } from "node:crypto";
import {
  GENERIC_ERROR_MESSAGE,
  GENERIC_SUCCESS_MESSAGE,
  NOT_FOUND_MESSAGE,
} from "./constants.js";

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
        reply.code(404).send({ message: NOT_FOUND_MESSAGE });
      }
    } catch {
      reply.code(500).send({ message: GENERIC_ERROR_MESSAGE });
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
      const { name, description, price, category, inStock } = request.body;
      const id = randomUUID();
      const product = {
        id,
        name,
        description,
        price,
        category,
        inStock,
      };
      products.push(product);

      reply.code(201).send(product);
    } catch {
      reply.code(500).send({ message: GENERIC_ERROR_MESSAGE });
    }
  },
);

server.delete<{ Params: IParams }>(
  "/api/products/:productId",
  {
    schema: deleteProductSchema,
  },
  async (request, reply) => {
    try {
      const { productId } = request.params;
      const productToDelete = products.findIndex(
        (product) => product.id === productId,
      );
      if (productToDelete === -1) {
        reply.code(404).send({ message: NOT_FOUND_MESSAGE });
      } else {
        products.splice(productToDelete, 1);
        reply.code(204).send({ message: GENERIC_SUCCESS_MESSAGE });
      }
    } catch {
      reply.code(500).send({ message: GENERIC_ERROR_MESSAGE });
    }
  },
);

server.put<{ Params: IParams; Body: IBody }>(
  "/api/products/:productId",
  {
    schema: updateProductSchema,
  },
  async (request, reply) => {
    try {
      const { productId } = request.params;
      const { name, description, category, price, inStock } = request.body;
      const productToUpdateIndex = products.findIndex(
        (product) => product.id === productId,
      );
      if (productToUpdateIndex === -1) {
        reply.code(404).send({ message: NOT_FOUND_MESSAGE });
      } else {
        const updatedProduct: IProduct = {
          id: productId,
          name: name,
          description: description,
          price: price,
          category: category,
          inStock: inStock,
        };
        products[productToUpdateIndex] = updatedProduct;
        reply.code(200).send(products[productToUpdateIndex]);
      }
    } catch {
      reply.code(500).send({ message: GENERIC_ERROR_MESSAGE });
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
