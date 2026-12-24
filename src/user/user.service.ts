/*
https://docs.nestjs.com/providers#services
*/

import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user-dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import * as bcrypt from 'bcrypt';  

@Injectable()
export class UserService {
    constructor(private readonly prismaService: PrismaService) {}

    async login(email: string, password: string) {  
        const hashedPassword = await bcrypt.hash(password, 10);  
        const isValid = await bcrypt.compare(
            password,
            hashedPassword,
        );  

        const user = await this.prismaService.user.findFirst({
            where: {
                email: email,
            }
        })  


        if (!user) {
            throw new NotFoundException(`User with email ${email} not found`);
        }  

        if(!(await bcrypt.compare(password, user.password))) {
            throw new NotFoundException(`Invalid password for user with email ${email}`);
        }
    }  

    async registerNewUser(userObject: CreateUserDto) {  
        const hashedPassword = await bcrypt.hash(userObject.password, 10);  

        await this.prismaService.user.create({
            data: {
                ...userObject,
                password: hashedPassword
            }
        });
    }
}
