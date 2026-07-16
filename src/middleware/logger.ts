import type { NextFunction, Request, Response } from "express";

const logger = (req: Request, res: Response, next: NextFunction) => {
  console.log(
    `Method -> ${req.method} | URL -> ${req.url} | Time -> ${new Date().toISOString()}`,
  );
  next();
};

export default logger;
