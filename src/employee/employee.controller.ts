/*
https://docs.nestjs.com/controllers#controllers
*/

import { Get, Controller, Param, Post, Body, Put, Delete, Query } from '@nestjs/common';
import { EmployeeService } from './employee.service.js';
import { CreateEmployeeDTO } from './dto/create-employee.dto.js';
import { UpdateEmployeeDTO } from './dto/employee.dto.js';
import type { IPagination } from '../shared/interfaces/pagination.interface.js';

@Controller('employee')
export class EmployeeController {  
    constructor(private readonly employeeService: EmployeeService) {}

    @Get('/')  
    getAllEmployees(@Query() query: IPagination) {
        return this.employeeService.getAllEmployees(query);
    }

    @Get(':id')  
    getEmployeeById(@Param('id') id: string) {
        return this.employeeService.getEmployeeById(id);
    }  

    @Post('/')  
    createEmployee(@Body() employee: CreateEmployeeDTO) {
        return this.employeeService.createEmployee(employee);
    }  

    @Put('/:id')  
    updateEmployee(@Body() employee: UpdateEmployeeDTO) {
        return this.employeeService.updateEmployee(employee);
    }  

    @Delete('/:id')  
    deleteEmployee(@Param('id') id: string) {
        return this.employeeService.deleteEmployee(id);
    }  
}
