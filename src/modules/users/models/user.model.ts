import { Field, Int, ObjectType, registerEnumType } from '@nestjs/graphql';
import { IsActive, Role } from '../../../../generated/prisma/enums';

registerEnumType(Role, {
  name: 'Role',
});

registerEnumType(IsActive, {
  name: 'IsActive',
});

@ObjectType()
export class User {
  @Field(() => Int)
  id: number;

  @Field()
  email: string;

  @Field()
  username: string;

  @Field(() => Role) 
  role: Role;

  @Field(() => IsActive)
  isActive: IsActive;

  @Field(() => Date)
  createdAt: Date;

  @Field(() => Date)
  updatedAt: Date;
}
