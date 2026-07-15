import type { NextFunction, Request, Response } from "express";
import fs from "fs";

const logger = (req: Request, res: Response, next: NextFunction): void => {
  const log = `Method -> ${req.method} | URL -> ${req.url} | Time -> ${new Date().toISOString()}\n`;
  console.log(log.trim());

  fs.appendFile("logger.txt", log, (err) => {
    if (err) console.log("Logger write error:", err);
  });

  next();
};

export default logger;
