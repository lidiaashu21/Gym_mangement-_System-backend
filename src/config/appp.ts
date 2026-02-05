import dotenv from "dotenv";
dotenv.config();
export const AppConfig = {
  name: process.env.APP_NAME || "gem_mangement",
  version: process.env.APP_VERSION || "1.0.0",
  env:
    (process.env.NODE_ENV as "development" | "production" | "test") ||
    "development",
  port: parseInt(process.env.PORT || "9000", 10),
  baseUrl:
    process.env.BASE_URL || `https://localhost:${process.env.PORT || "9000"}`,
  apiPrefix: process.env.API_PREFIX || "/api",

  jwt: {
    secret: process.env.JWT_SECRET || "super secret key",
    expiresIn: "1d",
  },
};
