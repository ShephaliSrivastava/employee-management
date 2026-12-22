/*
https://docs.nestjs.com/controllers#controllers
*/

import { Get, Controller, Param, Post, Body, Put, Delete } from '@nestjs/common';
import { EmployeeService } from './employee.service.js';
import { CreateEmployeeDTO } from './dto/create-employee.dto.js';
import { UpdateEmployeeDTO } from './dto/employee.dto.js';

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

    @Put('/:id')  
    updateEmployee(@Body() employee: UpdateEmployeeDTO) {
        return this.employeeService.updateEmployee(employee);
    }  

    @Delete('/:id')  
    deleteEmployee(@Param('id') id: string) {
        return this.employeeService.deleteEmployee(id);
    }  
}
