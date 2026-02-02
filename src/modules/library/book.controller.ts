import { Request, Response, NextFunction } from "express"
import { BookService } from "./book.service"

export class BookController {
  private bookService = new BookService()

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const book = await this.bookService.createBook(req.body)
      res.status(201).json(book)
    } catch (err) {
      next(err)
    }
  }

  getAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const books = await this.bookService.getBooks(req.query)
      res.json(books)
    } catch (err) {
      next(err)
    }
  }

  getOne = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const book = await this.bookService.getBook(Number(req.params.id))
      res.json(book)
    } catch (err) {
      next(err)
    }
  }

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const book = await this.bookService.updateBook(
        Number(req.params.id),
        req.body
      )
      res.json(book)
    } catch (err) {
      next(err)
    }
  }

  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.bookService.deleteBook(Number(req.params.id))
      res.status(204).send()
    } catch (err) {
      next(err)
    }
  }
}
