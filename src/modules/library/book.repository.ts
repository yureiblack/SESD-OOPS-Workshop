import { prisma } from "../../prisma/client"

export class BookRepository {
  create(data: any) {
    return prisma.book.create({ data })
  }

  findAll(params: any) {
    return prisma.book.findMany(params)
  }

  findById(id: number) {
    return prisma.book.findUnique({ where: { id } })
  }

  update(id: number, data: any) {
    return prisma.book.update({
      where: { id },
      data,
    })
  }

  delete(id: number) {
    return prisma.book.delete({ where: { id } })
  }
}
