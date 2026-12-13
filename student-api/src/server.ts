import express from "express";
import type { NextFunction, Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import { AppDataSource } from "./config/data-source";
import { Config } from "./config/env";
import { errorHandler, notFound } from "./middleware/errorHandler";
import { logger } from "./middleware/logger";
import studentRoutes from "./routes/studentRoutes";

const app = express();
const allowedOrigins = new Set(
  [Config.FRONTEND_URL, "http://localhost:5173"]
    .flatMap((value) => value?.split(",") ?? [])
    .map((origin) => origin.trim())
    .filter(Boolean),
);

let dbReady: Promise<unknown> | null = null;

const ensureDb = async (_req: Request, _res: Response, next: NextFunction) => {
  try {
    if (!AppDataSource.isInitialized) {
      dbReady ??= AppDataSource.initialize();
      await dbReady;
    }
    next();
  } catch (err) {
    dbReady = null;
    next(err);
  }
};

app.use(logger);
app.use(
  cors({
    origin: (origin, callback) => {
      callback(null, !origin || allowedOrigins.has(origin));
    },
  }),
);
app.use(helmet());
app.use(express.json({ limit: "10kb" }));

app.use("/api/students", ensureDb, studentRoutes);

app.use(notFound);
app.use(errorHandler);

if (!process.env.VERCEL) {
  AppDataSource.initialize()
    .then(() => {
      console.log("PostgreSQL connected");

      const server = app.listen(Config.PORT, () => {
        console.log(`Server running on http://localhost:${Config.PORT}`);
      });

      const shutdown = () => {
        server.close(async () => {
          await AppDataSource.destroy();
          process.exit(0);
        });
      };
      process.on("SIGTERM", shutdown);
      process.on("SIGINT", shutdown);
    })
    .catch((err) => {
      console.error("Startup failed:", err);
      process.exit(1);
    });
}

export default app;
