import AppError from "../../utils/AppError";
import type { IRegisterUser, ILoginUser } from "./auth.interface";

const validateRegister = (payload: IRegisterUser): void => {
  const { name, email, password, role } = payload;

  if (!name || name.trim() === "") {
    throw new AppError(400, "Name is required");
  }

  if (!email || email.trim() === "") {
    throw new AppError(400, "Email is required");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    throw new AppError(400, "Invalid email format");
  }

  if (!password || password.length < 6) {
    throw new AppError(400, "Password must be at least 6 characters");
  }

  if (role && role !== "contributor" && role !== "maintainer") {
    throw new AppError(400, "Role must be either contributor or maintainer");
  }
};

const validateLogin = (payload: ILoginUser): void => {
  const { email, password } = payload;

  if (!email || email.trim() === "") {
    throw new AppError(400, "Email is required");
  }

  if (!password || password.trim() === "") {
    throw new AppError(400, "Password is required");
  }
};

export const authValidation = {
  validateRegister,
  validateLogin,
};
