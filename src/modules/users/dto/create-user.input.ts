import { Field, InputType } from '@nestjs/graphql';
import { IsEmail, IsEnum, IsIn, IsNotEmpty, IsOptional, IsString, IsStrongPassword } from 'class-validator';
import { IsActive, Role } from '../../../../generated/prisma/enums';

@InputType() 
export class CreateUserInput {
  @Field()
  @IsEmail()
  email: string;

  @Field()
  @IsString()
  username: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  @IsStrongPassword()
  password: string;

  @Field(() => Role) 
  @IsEnum(Role)
  @IsIn([Role.CLIENT, Role.SELLER])
  role: Role;

  @Field(() => IsActive, { nullable: true }) 
  @IsOptional()
  @IsEnum(IsActive)
  isActive?: IsActive;
}
