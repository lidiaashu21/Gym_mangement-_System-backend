import { Request, Response, NextFunction } from "express";
export const logger = (req: Request, res: Response, next: NextFunction) => {
  const start = Date.now(); // 🔄 Start time

  res.on("finish", () => {
    const duration = Date.now() - start;
    const log = `${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`;
    console.log(log); // 📦 Print to console (you can write to a file if needed)
  });

  next(); // 👉 Move to the next middleware or route
};
