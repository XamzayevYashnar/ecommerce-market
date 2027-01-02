import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';
import { join } from 'path';
import { UsersModule } from './modules/users/users.module';
import { PrismaModule } from './config/db/prisma.module';
import { conf } from './config';
import { AuthModule } from './modules/auth/auth.module';
import { JwtModule } from '@nestjs/jwt';
import { AdminsModule } from './modules/admins/admins.module';

@Module({
  imports: [
    GraphQLModule.forRootAsync<ApolloDriverConfig>({
      driver: ApolloDriver,
      useFactory: () => ({
        autoSchemaFile: join(process.cwd(), 'graphql/schema.gql'),
        playground: false,
        plugins: [
          ApolloServerPluginLandingPageLocalDefault({
            includeCookies: true,
          }),
        ],
        path: `/${conf.api}/graphql`,
        context: ({ req, res }: { req: Request, res: Response }) => ({ req, res }),
      }),
    }),
    JwtModule.register({
      global: true,
      secret: conf.JWT.JWT_ACCESS_SECRET,
      signOptions: { expiresIn: conf.JWT.JWT_ACCESS_EXPIRES },
    }),
    AdminsModule,
    PrismaModule,
    UsersModule,
    AuthModule,
  ],
})
export class AppModule {}
