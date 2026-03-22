import { availableParallelism } from "node:os";
import cluster from "node:cluster";
import { createServer } from "./server.js";
import dotenv from "dotenv";
import fastify from "fastify";
import proxy from "@fastify/http-proxy";
import { productsStorage } from "./products.js";
import type { IProduct } from "./types.js";

dotenv.config({ path: ".env" });
const port = Number(process.env.PORT);
const parallelism = availableParallelism();

let currentPort = port;

const getClusterPort = () => {
  if (currentPort === port + parallelism - 1) {
    currentPort = port + 1;
  } else {
    currentPort += 1;
  }
  return `http://localhost:${currentPort}`;
};

if (cluster.isPrimary) {
  const loadBalancer = fastify();
  loadBalancer.register(proxy, {
    upstream: "",
    prefix: "/",
    replyOptions: {
      getUpstream: getClusterPort,
    },
  });

  loadBalancer.listen({ port: port }, (err) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }
  });
  const clusters: cluster.Worker[] = [];
  for (let i = 0; i < parallelism - 1; i++) {
    clusters.push(cluster.fork());
  }
  clusters.forEach((cluster) => {
    cluster.on("message", (msg) => {
      clusters.forEach((cluster) => {
        cluster.send(msg);
      });
    });
  });
} else {
  if (cluster?.worker?.id) {
    createServer(port + cluster?.worker?.id);
  }
  process.on("message", (msg) => {
    const products = msg as IProduct[];
    productsStorage.syncProducts(products);
  });
}
