import { IsActive, Role } from "../../../generated/prisma/enums";

export interface IPayload {
    sub: number,
    role: Role,
    status: IsActive,
}