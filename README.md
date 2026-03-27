# Inngest Bot - Salim Automates

A durable, event-driven automation bot powered by Inngest. This replaces Claude Code's cloud scheduled tasks with a more powerful platform that handles retries, error recovery, and complex workflows.

## What This Does

**Daily Telegram Post Function:**
- Runs every day at 10 AM UTC
- Generates an automation tip
- Sends it to your Telegram channel
- Automatically retries up to 3 times on failure
- Recovers gracefully from network errors

## Setup

### 1. Install Dependencies

```bash
cd inngest-bot
npm install
```

### 2. Set Environment Variables

Copy `.env.example` to `.env` and fill in your keys:

```bash
cp .env.example .env
```

**Get your keys:**
- **Inngest keys**: Sign up at https://app.inngest.com, create a new app
- **Telegram**: Use your existing `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` from `.env`

### 3. Run Locally (Development)

```bash
npm run dev
```

This starts the Inngest dev server which:
- Runs your functions locally
- Provides a UI to monitor and test at http://localhost:8288

### 4. Deploy to Production

You can deploy this anywhere Node.js runs:

**Option A: Cloud (Heroku, Railway, Vercel):**
```bash
npm start
```

**Option B: Keep on your Mac:**
Run `npm start` in a tmux/screen session so it stays alive

## How It Works

### Architecture

```
┌─────────────────┐
│  Inngest Cloud  │  (manages scheduling, retries, state)
└────────┬────────┘
         │ (sends cron trigger)
         ▼
┌─────────────────┐
│  Your Server    │  (runs the actual functions)
│  /api/inngest   │
└─────────────────┘
         │ (calls Telegram API)
         ▼
┌─────────────────┐
│   Telegram      │
└─────────────────┘
```

### Key Features

1. **Durable Execution** - If the server crashes mid-execution, Inngest automatically retries
2. **Built-in Retries** - Automatically retries failed functions up to 3 times
3. **Step Memoization** - If a step succeeds but the function fails later, that step won't re-run
4. **Monitoring** - Inngest dashboard shows all runs, logs, and errors
5. **Easy Scaling** - Add more functions without changing infrastructure

## Project Structure

```
inngest-bot/
├── src/
│   ├── client.ts              # Inngest client setup
│   ├── serve.ts               # Express server + function registration
│   └── functions/
│       └── daily-telegram-post.ts  # The scheduled function
├── package.json
├── tsconfig.json
└── README.md
```

## Add More Functions

Create a new file in `src/functions/`:

```typescript
export const myNewFunction = inngest.createFunction(
  { id: "my-function", name: "My Function" },
  { cron: "0 12 * * *" }, // Runs at noon daily
  async ({ step }) => {
    const result = await step.run("do-something", async () => {
      // Your logic here
    });
    return result;
  }
);
```

Then import and register it in `src/serve.ts`:

```typescript
app.use(
  "/api/inngest",
  serve({
    client: inngest,
    functions: [dailyTelegramPost, myNewFunction],
  })
);
```

## Testing

Test the function manually:

```bash
# Generate a test event
curl -X POST http://localhost:3000/api/inngest \
  -H "Content-Type: application/json" \
  -d '{"ts": 1234567890}'
```

Or use the Inngest UI at http://localhost:8288 to trigger functions.

## Troubleshooting

**Function not running?**
- Check that your `.env` has correct Inngest keys
- Check logs in Inngest dashboard

**Telegram not sending?**
- Verify `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` are correct
- Try sending a test message manually to the API

**Server won't start?**
- Check that port 3000 is not in use: `lsof -i :3000`
- Install missing dependencies: `npm install`

## Resources

- [Inngest Docs](https://www.inngest.com/docs)
- [Durable Functions Guide](https://www.inngest.com/docs/sdk/functions)
- [Cron Syntax](https://crontab.guru/)

---

Built with Inngest Skills guidance.
