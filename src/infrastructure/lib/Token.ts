import { JwtService, JwtSignOptions } from "@nestjs/jwt";
import { IPayload } from "../../common/interface/IPayload";
import { conf } from "../../config";
import { UnauthorizedException } from "@nestjs/common";

export class Token { 
    private static readonly jwt = new JwtService();
    
    static async generateAccessToken(payload: IPayload){
        return await this.jwt.signAsync(payload, {
            secret: conf.JWT.JWT_ACCESS_SECRET,
            expiresIn: conf.JWT.JWT_ACCESS_EXPIRES,
        });
    }

    static async generateRefreshToken(payload: IPayload){
        return await this.jwt.signAsync(payload, {
            secret: conf.JWT.JWT_REFRESH_SECRET,
            expiresIn: conf.JWT.JWT_REFRESH_EXPIRES,
        });
    }

    static verifyAccessToken(accessToken: string){
        try {
            const verifyData = this.jwt.verifyAsync(accessToken, {
                secret: conf.JWT.JWT_ACCESS_SECRET,
            });
            return verifyData;
        } catch (error) {
            throw new UnauthorizedException("Authentication failed")
        }
    }

    static verifyRefreshToken(refreshToken: string){
        try {
            const verifyData = this.jwt.verifyAsync(refreshToken, {
                secret: conf.JWT.JWT_REFRESH_SECRET,
            });
            return verifyData;
        } catch (error) {
            throw new UnauthorizedException("Authentication failed")
        }
    }
}