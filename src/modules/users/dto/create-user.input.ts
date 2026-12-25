import { Field, InputType } from '@nestjs/graphql';
import { IsEmail, IsEnum, IsOptional, IsString, IsStrongPassword } from 'class-validator';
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
  @IsStrongPassword()
  password: string;

  @Field(() => Role) 
  @IsEnum(Role)
  role: Role;

  @Field(() => IsActive, { nullable: true }) 
  @IsOptional()
  @IsEnum(IsActive)
  isActive?: IsActive;
}
