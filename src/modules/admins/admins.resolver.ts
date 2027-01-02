import { Args, Int, Mutation, Resolver } from "@nestjs/graphql";
import { User } from "../users/models/user.model";
import { Query } from "@nestjs/graphql";
import { UpdateAdminDto } from "./dto/update-admin.dto";
import { CreateAdminInput } from "./dto/create-admin.dto";
import { AdminsService } from "./admins.service";

@Resolver(() => User)
export class AdminsResolver {
    constructor(private readonly adminsService: AdminsService) {}
    
    @Query(() => [User], { name: 'admins' })
    async findAll(){
        return await this.adminsService.findAll();
    }

    @Query(() => User, { name: 'admin' })
    async findOne(@Args('id', { type: () => Int }) id: number){
    return await this.adminsService.findOne(id);
    }

    @Mutation(() => User, { name: 'createAdmin' })
    async create(
    @Args('CreateUserInput') createUserInput: CreateAdminInput,
    ){
        return await this.adminsService.create(createUserInput);
    }

    @Mutation(() => User, { name: 'updateAdmin' })
    async update(
    @Args('id', { type: () => Int }) id: number,
    @Args('UpdateUserInput') updateUserInput: UpdateAdminDto,
    ){
        return await this.adminsService.update(id, updateUserInput);
    }

    @Mutation(() => User, { name: 'deleteAdmin' })
    async delete(
    @Args('id', { type: () => Int }) id: number,
    ){
        return await this.adminsService.delete(id);
    }
}