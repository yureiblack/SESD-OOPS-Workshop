import express from "express"
import bookRoutes from "./modules/library/book.routes"
import { prisma } from "./prisma/client"
import { errorHandler } from "./common/middleware/errorHandler"

export class App {
  public instance: express.Application
  private PORT = 4000

  constructor() {
    this.instance = express()
    this.initializeMiddleware()
    this.initializeRoutes()
    this.connectDatabase()
    this.startServer()
  }

  private initializeMiddleware() {
    this.instance.use(express.json())
  }

  private initializeRoutes() {
    this.instance.use("/books", bookRoutes)
    this.instance.use(errorHandler) // global error handler
  }

  private async connectDatabase() {
    await prisma.$connect()
    console.log("Database connected")
  }

  private startServer() {
    this.instance.listen(this.PORT, () =>
      console.log(`Server running on ${this.PORT}`)
    )
  }
}
