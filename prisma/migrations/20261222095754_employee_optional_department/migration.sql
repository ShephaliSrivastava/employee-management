-- DropForeignKey
ALTER TABLE `employee` DROP FOREIGN KEY `employee_departmentId_fkey`;

-- DropIndex
DROP INDEX `employee_departmentId_fkey` ON `employee`;

-- AlterTable
ALTER TABLE `employee` MODIFY `departmentId` CHAR(36) NULL;

-- AddForeignKey
ALTER TABLE `Employee` ADD CONSTRAINT `employee_departmentId_fkey` FOREIGN KEY (`departmentId`) REFERENCES `Department`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
