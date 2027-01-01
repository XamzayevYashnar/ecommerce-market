import type { Response } from "express";
import { conf } from "src/config";

export class Cookie {
    static async saveData(name: string, data: any, res: Response){
        try {
            res.cookie(name, data, {
                httpOnly: true,
                secure: conf.NODE_ENV === 'production',
                sameSite: 'lax',
                maxAge: 1000 * 60 * 60 * 24 * 7,
            });
        } catch (error) {
            console.log(error);
        }
    }

    static clearData(name: string, res: Response){
        try {
            res.clearCookie(name);
        } catch (error) {
            console.log(error)
        }
    }
}