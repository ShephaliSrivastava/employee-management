/*
https://docs.nestjs.com/controllers#controllers
*/

import { Controller, Post, Body } from '@nestjs/common';
import { UserService } from './user.service.js';
import { CreateUserDto } from './dto/create-user-dto.js';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Post('/login')
    async getUser(@Body('email') email: string, @Body('password') password: string) {
        return this.userService.login(email, password);
    }

    @Post('/register')
    async registerUser(@Body() userObject: CreateUserDto) {
        return this.userService.registerNewUser(userObject);
    }
}
