import dotenv from "dotenv";
import { server } from "./routes.js";

dotenv.config({ path: ".env" });

server.listen({ port: Number(process.env.PORT) }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Server listening at ${address}`);
});
