import type { NextFunction, Request, Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import config from "../config";
import { pool } from "../db";
import type { TRole } from "../types";

const auth = (...roles: TRole[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = req.headers.authorization;
      if (!token) {
        return res.status(401).json({
          success: false,
          message: "You are not authorized!",
          errors: "No token provided",
        });
      }

      const decoded = jwt.verify(
        token,
        config.jwt_secret as string,
      ) as JwtPayload;

      const userData = await pool.query(`SELECT * FROM users WHERE id = $1`, [
        decoded.id,
      ]);

      if (userData.rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: "User not found!",
          errors: "User does not exist",
        });
      }

      if (roles.length && !roles.includes(decoded.role)) {
        return res.status(403).json({
          success: false,
          message: "Forbidden! You don't have permission.",
          errors: "Insufficient role",
        });
      }

      req.user = decoded;
      next();
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired token!",
        errors: error instanceof Error ? error.message : "Auth failed",
      });
    }
  };
};

export default auth;
