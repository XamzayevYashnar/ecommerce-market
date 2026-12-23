import { config } from "dotenv";

config()

export const conf = {
    port: String(process.env.PORT),
    NODE_ENV: String(process.env.NODE_ENV),
}