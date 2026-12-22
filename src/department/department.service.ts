/*
https://docs.nestjs.com/providers#services
*/

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateDepartmentDto } from './dto/create-department.dto.js';

@Injectable()
export class DepartmentService {
    constructor(private readonly prismaService: PrismaService) {  }  

    getAllDepartments() {
        return this.prismaService.department.findMany();
    }  

    createDepartment(departmentData: CreateDepartmentDto) {
        return this.prismaService.department.create({
            data: departmentData,
        });
    }
}
