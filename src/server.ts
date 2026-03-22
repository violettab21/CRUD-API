import { setUpServer } from "./routes.js";

export const createServer = (port: number) => {
  const server = setUpServer(true);
  server.listen({ port: port }, (err, address) => {
    if (err) {
      console.error(err);
      process.exit(1);
    }
    console.log(`Server listening at ${address}`);
  });
};
