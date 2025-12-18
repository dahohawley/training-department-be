import { Controller, Delete, Get, Param, Patch, Post, Body, Query, HttpCode } from '@nestjs/common'
import { DepartmentsService } from './departments.service'
import { CreateDepartmentDto } from './dto/create-department.dto'
import { UpdateDepartmentDto } from './dto/update-department.dto'

@Controller('departments')
export class DepartmentsController {
  constructor(private readonly service: DepartmentsService) {}

  @Get()
  findAll(
    @Query('page') page = '1',
    @Query('limit') limit = '10',
    @Query('search') search = '',
  ) {
    return this.service.findAll({ page: Number(page), limit: Number(limit), search })
  }

  @Get(':id')
  findById(@Param('id') id: string) {
    return this.service.findById(id)
  }

  @Post()
  create(@Body() dto: CreateDepartmentDto) {
    return this.service.create(dto)
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateDepartmentDto) {
    return this.service.update(id, dto)
  }

  @Delete(':id')
  @HttpCode(204) 
  async remove(@Param('id') id: string) {
    await this.service.softDelete(id)
  }
}
