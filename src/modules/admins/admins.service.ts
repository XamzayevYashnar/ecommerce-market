import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../config/db/prisma.service';
import { Crypt } from '../../infrastructure/lib/Crypt';
import { CreateAdminInput } from './dto/create-admin.dto';
import { UpdateAdminDto } from './dto/update-admin.dto';
import { Role } from 'generated/prisma/enums';

@Injectable()
export class AdminsService {
    constructor(
        private readonly prisma: PrismaService,
    ){}

    async isExists(email: string){
        const isExists = await this.prisma.user.findUnique({ where: { email } });

        if (!isExists){
            throw new NotFoundException("User is not found");
        }

        return isExists;
    }

    async findAll(){
        return this.prisma.user.findMany({ omit: {
            password: true
        }, where: {
            role: Role.ADMIN
        }
    });
    }

    async findOne(id: number){
        const isExists = await this.prisma.user.findUnique({ where: { id }, omit: { password: true } });

        if (!isExists) throw new NotFoundException("User is not found");

        return isExists;
    }

    async create(dto: CreateAdminInput){
        const isExists = await this.prisma.user.findFirst({ where: { OR: [
            { email: dto.email },
            { username: dto.username },
        ]}});

        if (isExists){
            throw new BadRequestException("Username or email is already exists, please change");
        }

        const hashedPassword = await Crypt.hash(dto.password);

        const newUser = await this.prisma.user.create({ data: {
            email: dto.email,
            username: dto.username,
            password: hashedPassword,
            role: dto.role,
            isActive: dto.isActive,
        }});

        return newUser;
    }

    async update(id: number, dto: UpdateAdminDto){
        await this.findOne(id);
        const { password, ...data } = dto;

        if (dto.email || dto.username){
            const isExists = await this.prisma.user.findFirst({ where: {
                OR: [
                    { email: dto.email },
                    { username: dto.username },
                ],
            }});

            if (isExists){
                throw new BadRequestException("Email or username is already exists");
            }
        }

        const hashedPassword = password ? await Crypt.hash(password) : undefined;

        const updatedUser = await this.prisma.user.update({ where: { id }, data: {
            ...data,
            password: hashedPassword,
            }, omit: { password: true }
        });

        return updatedUser;
    }

    async delete(id: number){
        await this.findOne(id);
        const deletedUser = await this.prisma.user.delete({ where: { id } });
        return deletedUser;
    }
}
