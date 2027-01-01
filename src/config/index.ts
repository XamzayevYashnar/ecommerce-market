import { JwtSignOptions } from "@nestjs/jwt";
import { config } from "dotenv";

config()

export const conf = {
    port: String(process.env.PORT),
    api: String('api/v1'),
    NODE_ENV: String(process.env.NODE_ENV),
    DATABASE_URI: String(process.env.DATABASE_URI),
    CLIENT_URL: String(process.env.CLIENT_URL),
    SUPER_ADMIN: {
        EMAIL: String(process.env.ADMIN_EMAIL),
        USERNAME: String(process.env.ADMIN_USERNAME),
        PASSWORD: String(process.env.ADMIN_PASSWORD),
    },
    JWT: {
        JWT_ACCESS_SECRET: String(process.env.JWT_ACCESS_SECRET),
        JWT_ACCESS_EXPIRES: String(process.env.JWT_ACCESS_EXPIRES) as JwtSignOptions['expiresIn'],
        JWT_REFRESH_SECRET: String(process.env.JWT_REFRESH_SECRET),
        JWT_REFRESH_EXPIRES: String(process.env.JWT_REFRESH_EXPIRES) as JwtSignOptions['expiresIn'],
    },
}