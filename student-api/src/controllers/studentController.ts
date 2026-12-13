import type { Request, Response } from "express";
import { AppDataSource } from "../config/data-source";
import { Student } from "../models/Student";

const students = () => AppDataSource.getRepository(Student);

const parseId = (value: unknown): number | null => {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 && id <= 2147483647 ? id : null;
};

const toPayload = (body: { name: string; email: string; age: number }) => ({
  name: body.name.trim(),
  email: body.email.trim().toLowerCase(),
  age: body.age,
});

const badId = (res: Response) => {
  res.status(400).json({ success: false, message: "Invalid student id" });
};

const notFound = (res: Response) => {
  res.status(404).json({ success: false, message: "Student not found" });
};

export const createStudent = async (req: Request, res: Response) => {
  const repo = students();
  const student = await repo.save(repo.create(toPayload(req.body)));
  res.status(201).json({ success: true, data: student });
};

export const getStudents = async (_req: Request, res: Response) => {
  const list = await students().find({ order: { createdAt: "DESC" } });
  res.json({ success: true, count: list.length, data: list });
};

export const getStudent = async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  if (id === null) return badId(res);

  const student = await students().findOneBy({ id });
  if (!student) return notFound(res);

  res.json({ success: true, data: student });
};

export const updateStudent = async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  if (id === null) return badId(res);

  const repo = students();
  const student = await repo.findOneBy({ id });
  if (!student) return notFound(res);

  repo.merge(student, toPayload(req.body));
  res.json({ success: true, data: await repo.save(student) });
};

export const deleteStudent = async (req: Request, res: Response) => {
  const id = parseId(req.params.id);
  if (id === null) return badId(res);

  const result = await students().delete(id);
  if (!result.affected) return notFound(res);

  res.json({ success: true, message: "Student deleted" });
};
