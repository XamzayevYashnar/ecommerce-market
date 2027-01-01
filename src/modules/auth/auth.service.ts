import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../config/db/prisma.service';
import { SignInInput } from './dto/sign-in.dto';
import { UsersService } from '../users/users.service';
import { Crypt } from '../../infrastructure/lib/Crypt';
import { Token } from '../../infrastructure/lib/Token';
import { generatePayload } from '../../infrastructure/utils/generate-payload';
import { Response } from 'express';
import { Cookie } from 'src/infrastructure/lib/Cookie';

@Injectable()
export class AuthService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly users: UsersService,
    ){}
    
    async signIn(dto: SignInInput, res: Response){
        const user = await this.users.isExists(dto.email);

        await Crypt.compare(dto.password, user.password);

        const payload = generatePayload(user.id, user.role, user.isActive);

        const [accessToken, refreshToken] = await Promise.all([
            Token.generateAccessToken(payload),
            Token.generateRefreshToken(payload),
        ]);

        Cookie.saveData('accessToken', accessToken, res);
        Cookie.saveData('refreshToken', refreshToken, res);

        return {
            accessToken,
            refreshToken,
            message: "Tokens has been success created",
            status: true,
        }
    }
}
