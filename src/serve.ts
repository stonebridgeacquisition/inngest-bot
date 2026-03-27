import { serve } from "inngest/express";
import express, { type Express } from "express";
import "dotenv/config";
import { inngest } from "./client.js";
import { dailyTelegramPost } from "./functions/daily-telegram-post.js";

const app: Express = express();

// Middleware
app.use(express.json());

/**
 * Serve all Inngest functions at /api/inngest
 * This endpoint receives events and schedules from Inngest
 */
app.use(
  "/api/inngest",
  serve({
    client: inngest,
    functions: [dailyTelegramPost],
  })
);

// Health check endpoint
app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    functions: ["daily-telegram-post"]
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✓ Inngest bot server listening on http://localhost:${PORT}`);
  console.log(`✓ Functions available at http://localhost:${PORT}/api/inngest`);
  console.log(`✓ Health check: http://localhost:${PORT}/health`);
});
