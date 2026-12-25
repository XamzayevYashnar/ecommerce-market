import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UsersService } from './users.service';
import { User } from './models/user.model';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';

@Resolver(() => User)
export class UsersResolver {
  constructor(private readonly usersService: UsersService) {}

  @Query(() => [User], { name: 'users' })
  async findAll(){
    return await this.usersService.findAll();
  }

  @Query(() => User, { name: 'user' })
  async findOne(@Args('id', { type: () => Int }) id: number){
    return await this.usersService.findOne(id);
  }

  @Mutation(() => User, { name: 'createUser' })
  async create(
    @Args('CreateUserInput') createUserInput: CreateUserInput,
  ){
    return await this.usersService.create(createUserInput);
  }

  @Mutation(() => User, { name: 'updateUser' })
  async update(
    @Args('id', { type: () => Int }) id: number,
    @Args('UpdateUserInput') updateUserInput: UpdateUserInput,
  ){
    return await this.usersService.update(id, updateUserInput);
  }

  @Mutation(() => User, { name: 'deleteUser' })
  async delete(
    @Args('id', { type: () => Int }) id: number,
  ){
    return await this.usersService.delete(id);
  }
}
