import { Field, ObjectType } from "@nestjs/graphql";

@ObjectType()
export class SignIn {
    @Field()
    accessToken: string;

    @Field()
    refreshToken: string;

    @Field()
    message: string;

    @Field()
    status: boolean;
}