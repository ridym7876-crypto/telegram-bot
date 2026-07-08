# Telegram Bot 🤖

A simple, extendable Telegram bot built with Node.js and [node-telegram-bot-api](https://github.com/yagop/node-telegram-bot-api).

## Setup

1. Get a bot token from [@BotFather](https://t.me/BotFather) on Telegram.
2. Clone this repo and install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and add your token:
   ```bash
   cp .env.example .env
   ```
4. Run the bot:
   ```bash
   npm start
   ```

## Features
- `/start` — welcome message
- `/help` — list commands
- Echoes any text message back to the user

## Next steps
- Add more commands
- Connect to a database
- Deploy to a server (Railway, Render, VPS, etc.)
