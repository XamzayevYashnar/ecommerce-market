import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthResolver } from './auth.resolver';
import { UsersService } from '../users/users.service';
import { JwtModule } from '@nestjs/jwt';
import { conf } from '../../config';

@Module({
  imports: [],
  providers: [AuthResolver, AuthService, UsersService],
})
export class AuthModule {}
