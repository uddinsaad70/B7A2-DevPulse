import AppError from "../../utils/AppError";
import type { ICreateIssue, IUpdateIssue } from "./issue.interface";

const validateCreateIssue = (payload: ICreateIssue): void => {
  const { title, description, type } = payload;

  if (!title || title.trim() === "") {
    throw new AppError(400, "Title is required");
  }

  if (title.length > 150) {
    throw new AppError(400, "Title must not exceed 150 characters");
  }

  if (!description || description.trim() === "") {
    throw new AppError(400, "Description is required");
  }

  if (description.length < 20) {
    throw new AppError(400, "Description must be at least 20 characters");
  }

  if (!type || (type !== "bug" && type !== "feature_request")) {
    throw new AppError(400, "Type must be either bug or feature_request");
  }
};

const validateUpdateIssue = (payload: IUpdateIssue): void => {
  const { title, description, type } = payload;

  if (title !== undefined && title.trim() === "") {
    throw new AppError(400, "Title cannot be empty");
  }

  if (title !== undefined && title.length > 150) {
    throw new AppError(400, "Title must not exceed 150 characters");
  }

  if (description !== undefined && description.length < 20) {
    throw new AppError(400, "Description must be at least 20 characters");
  }

  if (type !== undefined && type !== "bug" && type !== "feature_request") {
    throw new AppError(400, "Type must be either bug or feature_request");
  }
};

export const issueValidation = {
  validateCreateIssue,
  validateUpdateIssue,
};
