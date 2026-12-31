const { Telegraf } = require('telegraf');
const express = require('express');
require('dotenv/config');

const app = express();
app.use(express.json());

// Rota raiz para o UptimeRobot não dar erro 404
app.get('/', (req, res) => {
  res.status(200).send('API ShopeeTrends está online e operante!');
});

const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);

bot.start((ctx) => {
  ctx.reply('ShopeeTrends Bot ativo! Pronto para receber alertas de vendas.');
});

// Endpoint para receber dados do dashboard e enviar ao Telegram
app.post('/api/shopee-alert', async (req, res) => {
  const { produto, preco, crescimento, categoria } = req.body;
  if (!produto || !preco) {
    return res.status(400).json({ error: 'Dados do produto incompletos.' });
  }

  const mensagem = `🔥 <b>Tendência Shopee</b>\n\n` +
                   `📦 <b>Produto:</b> ${produto}\n` +
                   `💰 <b>Preço:</b> R$ ${preco}\n` +
                   `📈 <b>Crescimento:</b> ${crescimento}\n` +
                   `🏷 <b>Categoria:</b> ${categoria}`;

  try {
    await bot.telegram.sendMessage(process.env.CHAT_ID, mensagem, { parse_mode: 'HTML' });
    res.status(200).json({ success: true, message: 'Alerta enviado ao Telegram!' });
  } catch (error) {
    res.status(500).json({ error: 'Erro ao enviar mensagem', details: error.message });
  }
});

bot.launch().then(() => console.log('Bot do Telegram rodando...'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor de integração rodando na porta ${PORT}`));
