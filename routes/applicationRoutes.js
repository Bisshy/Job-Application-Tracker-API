import express from "express";
import {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
  getApplicationById,
} from "../controllers/applicationController.js";

import {
  validateApplicationData,
  isValidId,
  validateApplicationUpdate,
} from "../middleware/validateApplication.js";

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
router.put("/applications/:id", updateApplication);
router.delete("/applications/:id", isValidId, deleteApplication);

export default router;
