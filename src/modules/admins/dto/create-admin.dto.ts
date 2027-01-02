import { Field, InputType, OmitType } from '@nestjs/graphql';
import { IsEnum, IsIn } from 'class-validator';
import { Role } from '../../../../generated/prisma/enums'; 
import { CreateUserInput } from 'src/modules/users/dto/create-user.input';

@InputType()
export class CreateAdminInput extends OmitType(CreateUserInput, ['role'] as const) {
  @Field(() => Role)
  @IsEnum(Role)
  @IsIn([Role.ADMIN])
  role: Role;
}
