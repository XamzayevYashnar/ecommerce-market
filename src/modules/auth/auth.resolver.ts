import { Args, Context, Mutation, Resolver } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { SignInInput } from './dto/sign-in.dto';
import { Response } from 'express';
import { SignIn } from './model/sign-in.model';

@Resolver()
export class AuthResolver {
  constructor(private readonly authService: AuthService) {}

  @Mutation(() => SignIn)
  async signIn(
    @Args('signInInput') signInInput: SignInInput,
    @Context() context: { res: Response }
  ){
    return await this.authService.signIn(signInInput, context.res);
  }
}
