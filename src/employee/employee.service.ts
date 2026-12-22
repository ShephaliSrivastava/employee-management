import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateEmployeeDTO } from './dto/create-employee.dto.js';
import { UpdateEmployeeDTO } from './dto/employee.dto.js';

@Injectable()
export class EmployeeService {
    constructor(private readonly prisma: PrismaService) {}

    getAllEmployees() {
        return this.prisma.employee.findMany();
    }

    async getEmployeeById(id: string) {
        const employee = await this.prisma.employee.findUnique({ where: { id } });

        if (!employee) {
            throw new NotFoundException(`Employee with ID ${id} not found`);
        }

        return employee;
    }

    createEmployee(employee: CreateEmployeeDTO) {
        return this.prisma.employee.create({ data: employee });
    }  

    async updateEmployee(employee: UpdateEmployeeDTO) {
        const existingEmployee = await this.prisma.employee.findUnique({ where: { id: employee.id } });

        if (!existingEmployee) {
            throw new NotFoundException(`Employee with ID ${employee.id} not found`);
        }

        return this.prisma.employee.update({
            where: { id: employee.id },
            data: employee,
        });
    }  

    async deleteEmployee(id: string) {
        const existingEmployee = await this.prisma.employee.findUnique({ where: { id: id } });

        if (!existingEmployee) {
            throw new NotFoundException(`Employee with ID ${id} not found`);
        }

        return this.prisma.employee.delete({ where: { id: id } });
    }
}  
