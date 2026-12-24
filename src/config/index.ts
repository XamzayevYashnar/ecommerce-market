import { config } from "dotenv";

config()

export const conf = {
    port: String(process.env.PORT),
    api: String('api/v1'),
    NODE_ENV: String(process.env.NODE_ENV),
    DATABASE_URI: String(process.env.DATABASE_URI),
}