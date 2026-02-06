import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PaginationDto } from '../common/pagination.dto';
import { CreateDocumentDto } from './dto/create-document.dto';

@Injectable()
export class DocumentsService {
  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateDocumentDto, uploadedById: string) {
    return this.prisma.document.create({
      data: {
        ...dto,
        uploadedById,
        tags: dto.tags ?? [],
      },
      include: {
        uploadedBy: { select: { id: true, fullName: true, email: true } },
        project: { select: { id: true, code: true, title: true } },
        office: { select: { id: true, name: true } },
      },
    });
  }

  async search(query: PaginationDto) {
    const where = query.q
      ? {
          OR: [
            { name: { contains: query.q, mode: 'insensitive' as const } },
            { tags: { has: query.q } },
          ],
        }
      : undefined;

    const [items, total] = await this.prisma.$transaction([
      this.prisma.document.findMany({
        where,
        include: {
          uploadedBy: { select: { id: true, fullName: true } },
          project: { select: { id: true, code: true, title: true } },
          office: { select: { id: true, name: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip: query.skip,
        take: query.take,
      }),
      this.prisma.document.count({ where }),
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
