import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { join } from 'path';
import { UsersModule } from './modules/users/users.module';
import { PrismaModule } from './config/db/prisma.module';
import { App } from './app.service';
import { conf } from './config';

@Module({
  imports: [
    GraphQLModule.forRootAsync<ApolloDriverConfig>({
      driver: ApolloDriver,
      useFactory: () => ({
        autoSchemaFile: join(process.cwd(), 'graphql/schema.gql'),
        playground: true,
        path: `/${conf.api}/graphql`,
      }),
    }),
    PrismaModule,
    UsersModule,
  ],
})
export class AppModule {}
