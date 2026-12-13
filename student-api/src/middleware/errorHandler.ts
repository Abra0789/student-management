import type { NextFunction, Request, Response } from "express";

export const notFound = (req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

interface AppError {
  status?: number;
  statusCode?: number;
  message?: string;
  code?: string;
  driverError?: { code?: string };
}

export const errorHandler = (
  err: unknown,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const e = err as AppError;
  let status = e.status ?? e.statusCode ?? 500;
  let message = e.message ?? "Something went wrong";

  if ((e.code ?? e.driverError?.code) === "23505") {
    status = 409;
    message = "Email already exists";
  }

  if (status >= 500) {
    console.error(err);
    message = "Internal server error";
  }

  res.status(status).json({ success: false, message });
};
