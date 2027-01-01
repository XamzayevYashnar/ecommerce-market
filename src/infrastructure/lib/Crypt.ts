import { BadRequestException } from "@nestjs/common";
import * as bcrypt from "bcrypt";

export class Crypt {
    static async hash(data: string){
        return await bcrypt.hash(data, 7);
    }

    static async compare(data: string, hashedData: string): Promise<boolean>{
        const isMatch = await bcrypt.compare(data, hashedData);

        if (!isMatch){
            throw new BadRequestException("Incorrect password or email");
        }

        return true
    }
}