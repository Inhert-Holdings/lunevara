import "dotenv/config";
import { defineConfig } from "prisma/config";

const isLocal = process.env.DB_PROVIDER === "sqlite";

export default defineConfig({
  schema: isLocal
    ? "prisma/schema.sqlite.prisma"
    : "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env["DATABASE_URL"]!,
  },
});
