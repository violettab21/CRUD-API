import Fastify from "fastify";
import type { IBody, IParams, IReply } from "./types.js";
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
import { productsStorage } from "./products.js";

export const setUpServer = () => {
  const server = Fastify({
    logger: true,
  });

  server.get(
    "/api/products",
    { schema: getProductsSchema },
    async (request, reply) => {
      try {
        reply.code(200).send(productsStorage.getProducts());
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
        const productToReturn = productsStorage.getProduct(productId);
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
          reply
            .code(400)
            .send({ message: "Price should be a positive number" });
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
        productsStorage.addProduct(product);
        if (process && process.send) {
          process.send(productsStorage.products);
        }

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
        const productToDelete = productsStorage.getProductIndex(productId);
        if (productToDelete === -1) {
          reply.code(404).send({ message: NOT_FOUND_MESSAGE });
        } else {
          productsStorage.deleteProduct(productId);
          reply.code(204).send({ message: GENERIC_SUCCESS_MESSAGE });
          if (process && process.send) {
            process.send(productsStorage.products);
          }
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
      preValidation: (request, reply, done) => {
        const { price } = request.body;
        if (price < 0 || !Number(price)) {
          reply
            .code(400)
            .send({ message: "Price should be a positive number" });
        } else {
          done();
        }
      },
    },
    async (request, reply) => {
      try {
        const { productId } = request.params;
        const productToUpdateIndex = productsStorage.getProductIndex(productId);
        if (productToUpdateIndex === -1) {
          reply.code(404).send({ message: NOT_FOUND_MESSAGE });
        } else {
          productsStorage.updateProduct(productId, request.body);
          reply.code(200).send(productsStorage.products[productToUpdateIndex]);
          if (process && process.send) {
            process.send(productsStorage.products);
          }
        }
      } catch {
        reply.code(500).send({ message: GENERIC_ERROR_MESSAGE });
      }
    },
  );
  return server;
};
