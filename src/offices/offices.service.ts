import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PaginationDto } from '../common/pagination.dto';
import { CreateOfficeDto } from './dto/create-office.dto';

@Injectable()
export class OfficesService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateOfficeDto) {
    return this.prisma.office.create({ data: dto });
  }

  async list(query: PaginationDto) {
    const where = query.q
      ? {
          OR: [
            { name: { contains: query.q, mode: 'insensitive' as const } },
            { city: { contains: query.q, mode: 'insensitive' as const } },
            { country: { contains: query.q, mode: 'insensitive' as const } },
          ],
        }
      : undefined;

    const [items, total] = await this.prisma.$transaction([
      this.prisma.office.findMany({
        where,
        include: {
          _count: {
            select: { users: true, projects: true, documents: true },
          },
        },
        orderBy: { name: 'asc' },
        skip: query.skip,
        take: query.take,
      }),
      this.prisma.office.count({ where }),
    ]);

    return {
      items,
      meta: {
        total,
        page: query.page ?? 1,
        limit: query.limit ?? 20,
      },
    };
  }
}
