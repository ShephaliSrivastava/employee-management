/*
https://docs.nestjs.com/controllers#controllers
*/

import { Controller, Get, Post, Body } from '@nestjs/common';
import { DepartmentService } from './department.service.js';
import { CreateDepartmentDto } from './dto/create-department.dto.js';

@Controller('department')
export class DepartmentController {
    constructor(private readonly departmentService: DepartmentService) {  }  

    @Get('/')  
    getAllDepartments() {
        return this.departmentService.getAllDepartments();
    }  

    @Post('/')  
    createDepartment(@Body() departmentData: CreateDepartmentDto) {
        return this.departmentService.createDepartment(departmentData);
    }
}
