import express from "express";
import { requestId } from "./middleware/requestId.js";
import { logger } from "./middleware/logger.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { TasksModel } from "./models/tasks.model.js";
import { createTasksController } from "./controllers/tasks.controller.js";
import { createTasksRouter } from "./routes/tasks.routes.js";

export function createApp() {
  const app = express();
  const taskModel = new TasksModel();
  app.locals.taskModel = taskModel;

  const controller = createTasksController(taskModel);

  app.use(requestId);
  app.use(logger);
  app.use(express.json());

  app.get("/", (req, res) => {
    res.status(200).json({
      name: "Tasks API",
      version: "2.0.0",
      resource: "/api/tasks"
    });
  });

  app.use("/api/tasks", createTasksRouter(controller));

  app.use(notFound);
  app.use(errorHandler);

  return app;
}

export default createApp();
