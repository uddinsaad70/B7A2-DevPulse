import type { Request, Response } from "express";
import { authService } from "./auth.service";
import sendResponse from "../../utils/sendResponse";
import { authValidation } from "./auth.validation";
import AppError from "../../utils/AppError";

const registerUser = async (req: Request, res: Response) => {
  try {
    authValidation.validateRegister(req.body);
    const result = await authService.registerUserIntoDB(req.body);
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "User registered successfully",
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

const loginUser = async (req: Request, res: Response) => {
  try {
    authValidation.validateLogin(req.body);
    const result = await authService.loginUserIntoDB(req.body);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Login successful",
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

export const authController = {
  registerUser,
  loginUser,
};
