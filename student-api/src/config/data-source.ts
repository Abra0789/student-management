import "reflect-metadata";
import { DataSource } from "typeorm";
import { Config } from "./env";
import { Student } from "../models/Student";

export const AppDataSource = new DataSource({
  type: "postgres",
  url: Config.DATABASE_URL,
  ssl: Config.DB_SSL,
  entities: [Student],
  synchronize: Config.NODE_ENV !== "production" && !process.env.VERCEL,
  logging: false,
  poolSize: 5,
});
