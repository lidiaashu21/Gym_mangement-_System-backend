import express from "express";
import cors from "cors";
import multer from "multer";
//import authRoutes from "./routes/auth.route"; // Login route
import userRoutes from "./routes/user.routes";
import memberRoutes from "./routes/member.route";
// User CRUD + /me + admin
import { logger } from "./middlewares/logger";
import { notFound } from "./middlewares/notFoundHandler";
import { errorHandler } from "./middlewares/errorHandeler.middleware";
import routes from "./routes";

const app = express();

// ---------------- Middleware ----------------
app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);
app.use((req, res, next) => {
  res.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
  next();
});
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(logger);

app.use("/api", routes);
app.use(notFound);
app.use(errorHandler);

app.use(
  (
    err: any,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({ error: "File too large" });
      }
    }
    if (err.message === "Only image files are allowed") {
      return res.status(400).json({ error: "Only image files are allowed" });
    }
    res.status(500).json({ error: "Internal server error" });
  }
);

// ---------------- 404 handler ----------------
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

export default app;
