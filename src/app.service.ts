import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { conf } from "./config";
import { Logger } from "@nestjs/common";

export class App {
    static logger = new Logger(App.name);
    static api = 'api/v1';
    static isProd = conf.NODE_ENV === 'production';
    static host = this.isProd ? '0.0.0.0' : 'localhost';
    static port = conf.port ?? 3000;

    static async main() {
        const app = await NestFactory.create(AppModule);

        app.setGlobalPrefix(this.api);

        await app.listen(this.port, this.host, () => {
            this.logger.log(`Server is running on: http://${this.host}:${this.port}/${this.api}`);
        });
    }
}
