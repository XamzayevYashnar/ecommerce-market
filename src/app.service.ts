import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { conf } from "./config";
import { Logger, ValidationPipe } from "@nestjs/common";
import cookieParser from "cookie-parser";

export class App {
    static logger = new Logger(App.name);
    static api = conf.api;
    static isProd = conf.NODE_ENV === 'production';
    static host = this.isProd ? '0.0.0.0' : 'localhost';
    static port = conf.port ?? 3000;

    static async main() {
        const app = await NestFactory.create(AppModule);

        app.setGlobalPrefix(this.api);

        app.use(cookieParser());

        app.enableCors({
            origin: [conf.CLIENT_URL, 'https://apollographql.com', 'http://localhost:3000'],
            credentials: true,
        });

        app.useGlobalPipes(new ValidationPipe({
            whitelist: true,
            transform: true,
        }));

        await app.listen(this.port, this.host, () => {
            this.logger.log(
                `\nServer is running on: http://${this.host}:${this.port}/${this.api}\n` +
                `GraphQL is running on: http://${this.host}:${this.port}/${this.api}/graphql`,
            );
        });
    }
}
