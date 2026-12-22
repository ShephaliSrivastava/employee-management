/*
https://docs.nestjs.com/controllers#controllers
*/

import { Get, Controller, Param, Post, Body } from '@nestjs/common';
import { EmployeeService } from './employee.service.js';
import { CreateEmployeeDTO } from './dto/create-employee.dto.js';

@Controller('employee')
export class EmployeeController {  
    constructor(private readonly employeeService: EmployeeService) {}

    @Get('/')  
    getAllEmployees() {
        return this.employeeService.getAllEmployees();
    }  

    @Get(':id')  
    getEmployeeById(@Param('id') id: string) {
        return this.employeeService.getEmployeeById(id);
    }  

    @Post('/')  
    createEmployee(@Body() employee: CreateEmployeeDTO) {
        return this.employeeService.createEmployee(employee);
    }
}
