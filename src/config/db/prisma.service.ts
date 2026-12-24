import { Logger, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { PrismaPg } from "@prisma/adapter-pg" 
import { PrismaClient } from "../../../generated/prisma/client.js";

export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
    logger = new Logger(PrismaService.name);

    constructor(){
        const adapter = new PrismaPg({
            connectionString: process.env.DATABASE_URI,
        })
        super({ adapter });
    }

    async onModuleInit() {
        await this.$connect();
        this.logger.log("Database connected");
    }

    async onModuleDestroy() {
        await this.$disconnect();
        this.logger.log("Database disconnected");
    }
}