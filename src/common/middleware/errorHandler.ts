import { Request, Response, NextFunction } from "express"
import { AppError } from "../errors/AppError"

export const errorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(err)

  if (err instanceof AppError) {
    res.status(err.statusCode).json({ error: err.message })
  } else {
    res.status(500).json({ error: "Internal Server Error" })
  }
}
