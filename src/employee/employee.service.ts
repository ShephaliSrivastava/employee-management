import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateEmployeeDTO } from './dto/create-employee.dto.js';
import { UpdateEmployeeDTO } from './dto/employee.dto.js';
import { IPagination } from '../shared/interfaces/pagination.interface.js';

@Injectable()
export class EmployeeService {
    constructor(private readonly prisma: PrismaService) { }

    async getAllEmployees(filterObject?: IPagination) {
        const page = Math.max(filterObject?.pageNumber ?? 1, 1);
        const size = Number(filterObject?.pageSize);
        const search = filterObject?.search ? filterObject.search.toLowerCase() : undefined;
        const whereClause = search
            ? {
                OR: [
                    { firstName: { contains: search } },
                    { lastName: { contains: search } },
                    { email: { contains: search } },
                    { salary: Number.isFinite(Number(search)) ? Number(search) : undefined, },
                ],
            }
            : undefined;
        return await this.prisma.employee.findMany({
            skip: size ? (page - 1) * size : undefined,
            take: size,
            orderBy: filterObject?.sortBy ? { [filterObject.sortBy]: filterObject.sortOrder || 'asc' } : undefined,
            where: whereClause,
        });
    }

    async getEmployeeById(id: string) {
        const employee = await this.prisma.employee.findUnique({ where: { id } });

        if (!employee) {
            throw new NotFoundException(`Employee with ID ${id} not found`);
        }

        return employee;
    }

    async createEmployee(employee: CreateEmployeeDTO) {
        return await this.prisma.employee.create({ data: employee });
    }

    async updateEmployee(employee: UpdateEmployeeDTO) {
        const existingEmployee = await this.prisma.employee.findUnique({ where: { id: employee.id } });

        if (!existingEmployee) {
            throw new NotFoundException(`Employee with ID ${employee.id} not found`);
        }

        return await this.prisma.employee.update({
            where: { id: employee.id },
            data: employee,
        });
    }

    async deleteEmployee(id: string) {
        const existingEmployee = await this.prisma.employee.findUnique({ where: { id: id } });

        if (!existingEmployee) {
            throw new NotFoundException(`Employee with ID ${id} not found`);
        }

        return await this.prisma.employee.delete({ where: { id: id } });
    }
}  
