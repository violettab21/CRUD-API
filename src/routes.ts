import Fastify from "fastify";
import type { IBody, IParams, IReply, IReplyProducts } from "./types.js";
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
  INVALID_PRICE_MESSAGE,
  NOT_FOUND_MESSAGE,
  ROUTES,
} from "./constants.js";
import { productsStorage } from "./products.js";

export const setUpServer = (isLogger: boolean) => {
  const server = Fastify({
    logger: isLogger,
  });

  server.get<{ Reply: IReplyProducts }>(
    ROUTES.products,
    { schema: getProductsSchema },
    async (request, reply) => {
      try {
        reply.code(200).send(productsStorage.getProducts());
      } catch {
        reply.code(500).send({ message: GENERIC_ERROR_MESSAGE });
      }
    },
  );

  server.get<{ Params: IParams; Reply: IReply }>(
    ROUTES.product,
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

  server.post<{ Body: IBody; Reply: IReply }>(
    ROUTES.products,
    {
      schema: postProductSchema,
      preValidation: (request, reply, done) => {
        const { price } = request.body;
        if (price < 0 || !Number(price)) {
          reply.code(400).send({ message: INVALID_PRICE_MESSAGE });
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
    ROUTES.product,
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

  server.put<{ Params: IParams; Body: IBody; Reply: IReply }>(
    ROUTES.product,
    {
      schema: updateProductSchema,
      preValidation: (request, reply, done) => {
        const { price } = request.body;
        if (price < 0 || !Number(price)) {
          reply.code(400).send({ message: INVALID_PRICE_MESSAGE });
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
          if (productsStorage.products[productToUpdateIndex]) {
            reply
              .code(200)
              .send(productsStorage.products[productToUpdateIndex]);
          }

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
