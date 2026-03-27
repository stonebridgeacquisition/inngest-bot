import { inngest } from "../client";

/**
 * Daily scheduled function that sends a post to Telegram
 * Runs every day at 10 AM UTC
 * Has automatic retries on failure
 */
export const dailyTelegramPost = inngest.createFunction(
  {
    id: "daily-telegram-post",
    name: "Daily Telegram Post",
    triggers: [{ cron: "0 10 * * *" }],
  },
  async ({ step }) => {
    // Step 1: Generate AI tip
    const tip = await step.run("generate-tip", async () => {
      const tips = [
        "Use automation to save 2+ hours per day on repetitive tasks",
        "Always test your workflows before running them at scale",
        "Durable functions recover automatically from failures",
        "Document your automations for your future self",
        "Monitor your workflows to catch issues early",
      ];
      return tips[Math.floor(Math.random() * tips.length)];
    });

    // Step 2: Send to Telegram
    const result = await step.run("send-telegram", async () => {
      const botToken = process.env.TELEGRAM_BOT_TOKEN;
      const chatId = process.env.TELEGRAM_CHAT_ID;

      if (!botToken || !chatId) {
        throw new Error("Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID");
      }

      const message = `🤖 Daily Automation Tip\n\n${tip}\n\nPowered by Salim Automates`;

      const response = await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: message,
            parse_mode: "HTML",
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`Telegram API error: ${response.statusText}`);
      }

      return await response.json();
    });

    return {
      success: true,
      tip,
      telegramResponse: result,
      timestamp: new Date().toISOString(),
    };
  }
);
