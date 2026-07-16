import type { Request, Response } from "express";
import { issueService } from "./issue.service";
import { issueValidation } from "./issue.validation";
import sendResponse from "../../utils/sendResponse";
import AppError from "../../utils/AppError";

const createIssue = async (req: Request, res: Response) => {
  try {
    issueValidation.validateCreateIssue(req.body);
    const reporterId = req.user?.id;
    const result = await issueService.createIssueIntoDB(req.body, reporterId);
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Issue created successfully",
      data: result,
    });
  } catch (error) {
    const statusCode = error instanceof AppError ? error.statusCode : 500;
    sendResponse(res, {
      statusCode,
      success: false,
      message: error instanceof Error ? error.message : "Something went wrong",
      errors: error instanceof Error ? error.message : "Something went wrong",
    });
  }
};

const getAllIssues = async (req: Request, res: Response) => {
  try {
    const result = await issueService.getAllIssuesFromDB(req.query);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Issues retrived successfully",
      data: result,
    });
  } catch (error) {
    const statusCode = error instanceof AppError ? error.statusCode : 500;
    sendResponse(res, {
      statusCode,
      success: false,
      message: error instanceof Error ? error.message : "Something went wrong",
      errors: error instanceof Error ? error.message : "Something went wrong",
    });
  }
};

const getSingleIssue = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await issueService.getSingleIssueFromDB(id as string);

    if (!result) {
      return sendResponse(res, {
        statusCode: 404,
        success: false,
        message: "Issue not found",
      });
    }

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Issue retrived successfully",
      data: result,
    });
  } catch (error) {
    const statusCode = error instanceof AppError ? error.statusCode : 500;
    sendResponse(res, {
      statusCode,
      success: false,
      message: error instanceof Error ? error.message : "Something went wrong",
      errors: error instanceof Error ? error.message : "Something went wrong",
    });
  }
};

const updateIssue = async (req: Request, res: Response) => {
  try {
    issueValidation.validateUpdateIssue(req.body);
    const { id } = req.params;
    const user = {
      id: req.user?.id,
      role: req.user?.role,
    };

    const result = await issueService.updateIssueInDB(
      id as string,
      req.body,
      user,
    );

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Issue updated successfully",
      data: result,
    });
  } catch (error) {
    const statusCode = error instanceof AppError ? error.statusCode : 500;
    sendResponse(res, {
      statusCode,
      success: false,
      message: error instanceof Error ? error.message : "Something went wrong",
      errors: error instanceof Error ? error.message : "Something went wrong",
    });
  }
};

const deleteIssue = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await issueService.deleteIssueFromDB(id as string);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Issue deleted successfully",
    });
  } catch (error) {
    const statusCode = error instanceof AppError ? error.statusCode : 500;
    sendResponse(res, {
      statusCode,
      success: false,
      message: error instanceof Error ? error.message : "Something went wrong",
      errors: error instanceof Error ? error.message : "Something went wrong",
    });
  }
};

export const issueController = {
  createIssue,
  getAllIssues,
  getSingleIssue,
  updateIssue,
  deleteIssue,
};
