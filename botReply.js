require("dotenv").config();
const axios = require("axios");

const API = `https://api.telegram.org/bot${process.env.BOT_TOKEN}`;
let offset = 0;

async function runBotReply() {
  try {
    const response = await axios.get(`${API}/getUpdates`, {
      params: { offset, timeout: 25 },
      timeout: 30_000,
    });

    for (const update of response.data.result) {
      offset = update.update_id + 1;

      const message = update.message;
      if (!message?.text) continue;

      const chatID = message.chat.id;
      const text = message.text.trim().toLowerCase();

      const reply =
        text === "hi"
          ? "HELLO, Mr/Mrs"
          : text === "what is your name"
            ? "I am BOT Telegram!"
            : text === "where are u study ?"
              ? "I am studying at SETEC Institute"
              : "I didn't understand that.";

      await axios.post(`${API}/sendMessage`, {
        chat_id: chatID,
        text: reply,
      });
    }
  } catch (error) {
    console.error(error);
  }

  setTimeout(runBotReply, 10_000);
}

runBotReply();