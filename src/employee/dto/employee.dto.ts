import { IsString, IsEmail, IsNotEmpty, IsNumber, IsPositive, IsUUID, IsOptional } from 'class-validator';

export class UpdateEmployeeDTO {  
    @IsUUID()  
    id: string;  

    @IsString()
    @IsNotEmpty()
    firstName: string;

    @IsString()
    @IsNotEmpty()
    lastName: string;

    @IsEmail()
    email: string;

    @IsNumber()
    @IsPositive()
    salary: number;

    @IsOptional()
    @IsUUID()
    departmentId?: string;
}

