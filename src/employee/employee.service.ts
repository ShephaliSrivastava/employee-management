import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateEmployeeDTO } from './dto/create-employee.dto.js';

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
}
