import express from "express";
import {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
  getApplicationById,
  replaceApplication,
} from "../controllers/applicationController.js";

import {
  validateApplicationData,
  isValidId,
  validateApplicationUpdate,
} from "../middleware/validateApplication.js";

import { AppError } from "../middleware/errorHandler.js";

const router = express.Router();

router.get("/applications", getApplications);
router.get("/applications/:id", isValidId, getApplicationById);
router.post("/applications", validateApplicationData, createApplication);
router.patch(
  "/applications/:id",
  isValidId,
  validateApplicationUpdate,
  updateApplication,
);
router.put(
  "/applications/:id",
  isValidId,
  validateApplicationData,
  replaceApplication,
);
router.delete("/applications/:id", isValidId, deleteApplication);

export default router;
