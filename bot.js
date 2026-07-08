require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');

const TOKEN = process.env.TELEGRAM_BOT_TOKEN;

if (!TOKEN) {
  console.error('❌ TELEGRAM_BOT_TOKEN missing! Add it to your .env file.');
  process.exit(1);
}

const bot = new TelegramBot(TOKEN, { polling: true });

console.log('🤖 Telegram bot is running...');

// /start command
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, '👋 Hi! I am your Telegram bot. Send me a message and I will echo it back.');
});

// /help command
bot.onText(/\/help/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(chatId, 'Available commands:\n/start - Start the bot\n/help - Show this help message');
});

// Echo any other message
bot.on('message', (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text || '';
  if (!text.startsWith('/')) {
    bot.sendMessage(chatId, `You said: ${text}`);
  }
});

bot.on('polling_error', (err) => console.error('Polling error:', err));
