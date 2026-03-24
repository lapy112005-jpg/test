// index.js
const express = require("express");
const TelegramBot = require("node-telegram-bot-api");
const axios = require("axios");

const app = express();
const PORT = process.env.PORT || 3000;

const token = "8401545597:AAGaIWLXyXq8qMi9896ryf5oAUBX4Zh0S_o";
const bot = new TelegramBot(token, { polling: true });

// Express route
app.get("/download", async (req, res) => {
  const { url } = req.query;
  try {
    const api = `https://www.tikwm.com/api/?url=${url}`;
    const result = await axios.get(api);
    const video = result.data.data.play;
    res.json({ video });
  } catch (err) {
    res.json({ error: true });
  }
});

// Telegram Bot logic
bot.on("message", async (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;
  if (!text.includes("http")) {
      bot.sendMessage(chatId," ابعت لينك وبطل عبط");
      return
  };
  if (text.includes("https://www.instagram")) {
      bot.sendMessage(chatId," تيكتوك بس يحبيبي");
      return
  };

  
  if (text.includes("tiktok.com") ) {
    try {
      const res = await axios.get(
        `http://localhost:${PORT}/download?url=${text}`
      );
      if (res.data.video) {
          bot.sendVideo(chatId, res.data.video);
          bot.sendMessage(chatId,"حازم بيقولك اشتغل يعم");
      } else {
        bot.sendMessage(chatId, "مش قادر احمل الفيديو");
      }
    } catch (err) {
      bot.sendMessage(chatId, "حصل خطأ");
    }
  }
});

// Run server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));








