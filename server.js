const { Telegraf } = require('telegraf');
const bot = new Telegraf(process.env.BOT_TOKEN);
bot.launch();
console.log('Bot iniciado');

const port = process.env.PORT || 3000;
