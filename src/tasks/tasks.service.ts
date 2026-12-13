import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateTaskDto } from './dto/create-task.dto.js';

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateTaskDto) {
    return this.prisma.task.create({ data: { title: dto.title } });
  }

  findAll() {
    // Versi awal: daftar belum dibatasi agar perbaikan pagination terlihat saat praktikum.
    return this.prisma.task.findMany({ orderBy: { createdAt: 'desc' } });
  }
}
