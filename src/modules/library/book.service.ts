import { BookRepository } from "./book.repository"
import { AppError } from "../../common/errors/AppError"

export class BookService {
  private bookRepo = new BookRepository()

  createBook(data: any) {
    if (!data.title || !data.author || !data.isbn) {
      throw new AppError("Missing required fields: title, author, isbn", 400)
    }
    return this.bookRepo.create(data)
  }

  async getBooks(query: any) {
    const {
      search,
      category,
      sortBy = "createdAt",
      order = "desc",
      page = 1,
      limit = 10,
    } = query

    return this.bookRepo.findAll({
      where: {
        ...(search && {
          OR: [
            { title: { contains: search } },
            { author: { contains: search } },
          ],
        }),
        ...(category && { category }),
      },
      orderBy: { [sortBy]: order },
      skip: (page - 1) * Number(limit),
      take: Number(limit),
    })
  }

  async getBook(id: number) {
    const book = await this.bookRepo.findById(id)
    if (!book) throw new AppError("Book not found", 404)
    return book
  }

  updateBook(id: number, data: any) {
    return this.bookRepo.update(id, data)
  }

  deleteBook(id: number) {
    return this.bookRepo.delete(id)
  }
}
