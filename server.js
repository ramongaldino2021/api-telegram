const { Telegraf } = require('telegraf');
const express = require('express');

const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);
const app = express();

app.use(express.json());

// Resposta para evitar erro na raiz
app.get('/', (req, res) => {
  res.send('Servidor ativo e operando.');
});

// Rota para o webhook da Shopee
app.post('/webhook-shopee', async (req, res) => {
  const shopeeData = req.body;
  
  try {
    const mensagem = `📊 Atualização da Shopee:\n${JSON.stringify(shopeeData, null, 2)}`;
    await bot.telegram.sendMessage(process.env.TELEGRAM_CHAT_ID, mensagem);
    res.status(200).send('Webhook recebido com sucesso');
  } catch (error) {
    console.error('Erro ao processar webhook:', error);
    res.status(500).send('Erro ao enviar mensagem');
  }
});

// Comando /start no Telegram
bot.start(async (ctx) => {
  try {
    await ctx.reply('Olá! Bot ativo. Aqui você receberá as atualizações da Shopee.');
  } catch (error) {
    console.error('Erro ao responder /start:', error);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  bot.launch();
});

// Comando /start no Telegram
bot.start(async (ctx) => {
  try {
    await ctx.reply('Olá! Bot ativo. Aqui você receberá as atualizações da Shopee.');
  } catch (error) {
    console.error('Erro ao responder /start:', error);
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  bot.launch();
});
