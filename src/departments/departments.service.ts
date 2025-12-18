import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Like, Repository } from 'typeorm'
import { Department } from './department.entity'
import { CreateDepartmentDto } from './dto/create-department.dto'
import { UpdateDepartmentDto } from './dto/update-department.dto'

@Injectable()
export class DepartmentsService {
  constructor(
    @InjectRepository(Department)
    private readonly repo: Repository<Department>,
  ) {}

  async create(dto: CreateDepartmentDto): Promise<Department> {
    // Hindari overload error + hindari description null
    const entity = this.repo.create()
    entity.code = dto.code
    entity.name = dto.name
    entity.description = dto.description ?? undefined
    entity.isActive = true

    return this.repo.save(entity)
  }

  async findAll(params: { page: number; limit: number; search?: string }) {
    const page = Math.max(1, Number(params.page || 1))
    const limit = Math.min(50, Math.max(1, Number(params.limit || 10)))
    const search = (params.search ?? '').trim()

    const where = search
      ? [
          { isActive: true, name: Like(`%${search}%`) },
          { isActive: true, code: Like(`%${search}%`) },
        ]
      : [{ isActive: true }]

    const [data, total] = await this.repo.findAndCount({
      where,
      order: { createdAt: 'DESC' }, // pastikan entity punya @CreateDateColumn() createdAt
      skip: (page - 1) * limit,
      take: limit,
    })

    return { data, total, page, limit }
  }

  async findById(id: string): Promise<Department> {
    const entity = await this.repo.findOne({
      where: { id, isActive: true },
    })
    if (!entity) throw new NotFoundException('Department not found')
    return entity
  }

  async update(id: string, dto: UpdateDepartmentDto): Promise<Department> {
    const entity = await this.findById(id)

    if (dto.code !== undefined) entity.code = dto.code
    if (dto.name !== undefined) entity.name = dto.name
    if (dto.description !== undefined) entity.description = dto.description ?? undefined

    return this.repo.save(entity)
  }

  async softDelete(id: string): Promise<void> {
    const entity = await this.findById(id)
    entity.isActive = false
    await this.repo.save(entity)
  }
}
