import { createServer } from "./server.js";
import dotenv from "dotenv";

dotenv.config({ path: ".env" });

createServer(Number(process.env.PORT));
