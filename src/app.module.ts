import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { DepartmentsModule } from './departments/departments.module'
import { Department } from './departments/department.entity'

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'db.sqlite',
      entities: [Department],
      synchronize: true,
      logging: false,
    }),
    DepartmentsModule,
  ],
})
export class AppModule {}
