import { Logger, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { PrismaPg } from "@prisma/adapter-pg" 
import { PrismaClient, Role } from "../../../generated/prisma/client.js";
import { conf } from "../index.js";
import { Crypt } from "../../infrastructure/lib/Crypt.js";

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

        const isExists = await this.user.findFirst({ where: { email: conf.SUPER_ADMIN.EMAIL, username: conf.SUPER_ADMIN.USERNAME, role: Role.SUPER_ADMIN } });
        let hashedPassword = null;

        if (!isExists){
            hashedPassword = await Crypt.hash(conf.SUPER_ADMIN.PASSWORD);
            await this.user.create({ data: {
                email: conf.SUPER_ADMIN.EMAIL,
                password: hashedPassword,
                username: conf.SUPER_ADMIN.USERNAME,
                role: Role.SUPER_ADMIN,
            }});
            this.logger.log("SUPER_ADMIN IS CREATED 👑");
        }

        this.logger.log("Database connected");
    }

    async onModuleDestroy() {
        await this.$disconnect();
        this.logger.log("Database disconnected");
    }
}