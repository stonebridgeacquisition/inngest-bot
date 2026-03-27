# Quick Setup Guide - Inngest Bot

## Why Inngest Instead of Claude Code Scheduled Tasks?

| Feature | Claude Code | Inngest |
|---------|------------|---------|
| Cloud execution | ✓ | ✓ |
| No computer required | ✓ | ✓ |
| Automatic retries | Limited | ✓ Full control |
| Error recovery | Basic | ✓ Step memoization |
| Complex workflows | No | ✓ Yes (steps, loops, events) |
| Monitoring | Basic | ✓ Full dashboard |
| Cost | Free (limited) | Free tier available |

## Step-by-Step Setup

### 1. Sign Up for Inngest (2 minutes)

1. Go to https://app.inngest.com
2. Sign up with email
3. Create a new app (name it "salim-automates-bot")
4. Copy your **Event Key** and **Signing Key**

### 2. Update Your .env

```bash
# In /Users/salim/claude/inngest-bot/.env
INNGEST_EVENT_KEY=<paste-your-event-key>
INNGEST_SIGNING_KEY=<paste-your-signing-key>
TELEGRAM_BOT_TOKEN=8794935161:AAHiD5UsEvxJqUJrjbEC3yy6D65m-eK0UOU
TELEGRAM_CHAT_ID=5550114274
PORT=3000
```

### 3. Install & Run Locally First

```bash
cd inngest-bot
npm install
npm run dev
```

This opens:
- **Dev Server**: http://localhost:3000 (your functions)
- **Inngest UI**: http://localhost:8288 (monitoring/testing)

### 4. Test the Daily Function

In the Inngest UI (http://localhost:8288):
- Click your function "Daily Telegram Post"
- Click "Run"
- Watch it execute
- Check your Telegram to see the message

### 5. Deploy to Production

Once you've tested locally and everything works:

**Option A: Keep on your Mac**
```bash
npm start
# Run in tmux so it stays alive even after closing terminal
```

**Option B: Deploy to Cloud**
- Railway.app (free tier): `railway up`
- Heroku: `git push heroku main`
- Vercel: `vercel deploy`

Each sends your functions to a cloud server, and Inngest orchestrates them.

## What Just Happened?

You built:
✓ A durable scheduled function (runs on cron)
✓ Automatic retry logic (up to 3 times)
✓ Step-based execution (each step is independently memoized)
✓ Telegram integration (sends daily tips)
✓ Monitoring dashboard (see all runs + logs)

## Next Steps

### Add More Functions
- Daily Instagram post (using your carousel generator)
- Event-driven posting (when you send a Telegram command)
- Multi-step workflows (generate → review → post → notify)

### Advanced Features
- Fan-out (send to multiple channels at once)
- Rate limiting (post max 5 times per hour)
- Event subscriptions (listen for Telegram messages)

## Questions?

- Inngest Docs: https://www.inngest.com/docs
- This Project: Check README.md in this directory
- Telegram API: https://core.telegram.org/bots/api

---

**You're all set!** The Inngest bot is ready to test.
