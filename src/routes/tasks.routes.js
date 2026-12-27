import { Router } from "express";
import { validate } from "../middleware/validate.js";

function methodNotAllowed(allowMethods) {
  return (req, res) => {
    res.set("Allow", allowMethods.join(", "));
    res.status(405).json({
      error: {
        status: 405,
        message: "Method not allowed"
      }
    });
  };
}

export function createTasksRouter(controller) {
  const router = Router();

  router
    .route("/")
    .get(controller.list)
    .post(validate("create"), controller.create)
    .all(methodNotAllowed(["GET", "POST"]));

  router
    .route("/:id")
    .get(controller.getOne)
    .put(validate("replace"), controller.replace)
    .patch(validate("patch"), controller.patch)
    .delete(controller.remove)
    .all(methodNotAllowed(["GET", "PUT", "PATCH", "DELETE"]));

  return router;
}
