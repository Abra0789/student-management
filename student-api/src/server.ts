import express from "express";
import helmet from "helmet";
import { AppDataSource } from "./config/data-source";
import { Config } from "./config/env";
import { errorHandler, notFound } from "./middleware/errorHandler";
import { logger } from "./middleware/logger";
import studentRoutes from "./routes/studentRoutes";

const app = express();

app.use(logger);
app.use(helmet());
app.use(express.json({ limit: "10kb" }));

app.use("/api/students", studentRoutes);

app.use(notFound);
app.use(errorHandler);

const start = async () => {
  try {
    await AppDataSource.initialize();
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
  } catch (err) {
    console.error("Startup failed:", err);
    process.exit(1);
  }
};

void start();
