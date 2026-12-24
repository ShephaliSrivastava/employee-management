import { IsAlphanumeric, IsEmail, IsNotEmpty, IsString } from "class-validator";

export class CreateUserDto {  
    @IsString()  
    @IsNotEmpty()  
    firstName: string;

    @IsString()  
    lastName: string;

    @IsEmail()  
    email: string;  

    @IsAlphanumeric()
    password: string;
}  