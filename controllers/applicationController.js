import { application } from "express";
import Application from "../models/Application.js";

import isValidApplication from "../utils/validation.js";
import { AppError } from "../middleware/errorHandler.js";

async function getApplications(req, res) {
  const allApplications = await Application.find();
  res.status(200).json(allApplications);
}

async function getApplicationById(req, res) {
  const { id } = req.params;
  const application = await Application.findById(id);
  if (!application) {
    throw new AppError("Application not found", 404);
  }
  res.status(200).json(application);
}

async function createApplication(req, res) {
  const { companyName, jobTitle, location, status, salary, notes, isRemote } =
    req.body;
  if (!isValidApplication(req.body)) {
    res.status(400).json({
      message: "companyName, jobTitle and location must be non-empty strings",
    });
    return;
  }

  const newApplication = await Application.create({
    companyName,
    jobTitle,
    location,
    salary,
    status,
    notes,
    isRemote,
  });

  res.status(201).json({ message: "success", newApplication });
}

async function deleteApplication(req, res) {
  const { id } = req.params;

  const application = await Application.findByIdAndDelete(id);

  if (!application) {
    res.status(404).json({ message: "application not found" });
    return;
  }
  res.status(200).json({
    message: `application with the ${id} has been deleted`,
    application,
  });
}

async function updateApplication(req, res) {
  const { id } = req.params;

  const options = {
    returnDocument: "after",
    runValidators: true,
  };

  const updateData = req.body;

  const application = await Application.findByIdAndUpdate(
    id,
    updateData,
    options,
  );

  if (!application) {
    res.status(404).json({ message: "Application not found" });
    return;
  }

  res.status(200).json({ message: "success", application });
}

async function replaceApplication(req, res) {
  const { id } = req.params;

  const existingApplication = await Application.findById(id);
  if (!existingApplication) {
    res.status(404).json({ message: "Application not found" });
    return;
  }

  const replacementData = {
    ...req.body,
    createdAt: existingApplication.createdAt,
    updatedAt: new Date(),
  };

  const options = {
    returnDocument: "after",
    runValidators: true,
    timestamps: false,
  };

  const application = await Application.findOneAndReplace(
    { _id: id },
    replacementData,
    options,
  );

  if (!application) {
    res.status(404).json({ message: "Application not found" });
    return;
  }

  res.status(200).json({ message: "success", application });
}

export {
  getApplications,
  getApplicationById,
  createApplication,
  updateApplication,
  replaceApplication,
  deleteApplication,
};
