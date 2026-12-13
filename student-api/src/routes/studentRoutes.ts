import { Router } from "express";
import * as controller from "../controllers/studentController";
import { validateStudent } from "../middleware/validateStudent";

const router = Router();

router
  .route("/")
  .get(controller.getStudents)
  .post(validateStudent, controller.createStudent);

router
  .route("/:id")
  .get(controller.getStudent)
  .put(validateStudent, controller.updateStudent)
  .delete(controller.deleteStudent);

export default router;
