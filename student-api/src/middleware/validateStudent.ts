import type { NextFunction, Request, Response } from "express";

export const validateStudent = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { name, email, age } = (req.body ?? {}) as Record<string, unknown>;
  const errors: string[] = [];

  if (typeof name !== "string" || !name.trim() || name.trim().length > 100) {
    errors.push("name is required (max 100 characters)");
  }
  if (
    typeof email !== "string" ||
    email.length > 255 ||
    !/^\S+@\S+\.\S+$/.test(email)
  ) {
    errors.push("a valid email is required");
  }
  if (
    typeof age !== "number" ||
    !Number.isInteger(age) ||
    age < 1 ||
    age > 120
  ) {
    errors.push("age must be a whole number between 1 and 120");
  }

  if (errors.length > 0) {
    res
      .status(400)
      .json({ success: false, message: "Validation failed", errors });
    return;
  }
  next();
};
