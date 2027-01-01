import { IsActive, Role } from "../../../generated/prisma/enums";
import { IPayload } from "../../common/interface/IPayload";

export function generatePayload(sub: number, role: Role, status: IsActive): IPayload {
    return {
        sub,
        role,
        status
    }
}