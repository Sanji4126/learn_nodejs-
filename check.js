require("dotenv").config();
const axios = require("axios");
const { parse } = require("dotenv");
// check on file dot env
if (process.env.CHAT_ID || process.env.BOT_TOKEN) {
  console.log("File env loaded CHAT_ID & bot token successful!");
  console.log("1.CHAT_ID : ", process.env.CHAT_ID);
  console.log("1.BOT_TOKEN  : ", process.env.BOT_TOKEN);
} else {
  console.log("ERROR load env file, please check again !");
}
// async must use along with await

async function getTelegramBot() {
  try {
    const response = await axios.get(
      `https://api.telegram.org/bot${process.env.BOT_TOKEN}/getMe`,
    );
    const product_id = 1,
      product_name = "Coca Cola",
      price = 3.89,
      qty = 30,
      Amount = price * qty;
    ((description = "THIS IS COCA"), (created = "12-05-2026"));
    const formate_id = product_id.toString().padStart(3, 0);
    const USdolar = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    });
   const message = `
<b>========== PRODUCT INFORMATION ============</b>
1. Product ID   = ${formate_id}
2. Product Name = <b>${product_name}</b>
3. Price        = <u>${USdolar.format(price)}</u>
4. QTY          = ${qty} Units
5. Amount       = ${USdolar.format(Amount)}
6. Description  = <a href="https://www.coca-cola.com/us/en">${description}</a>
7. Created      = <code>${created}</code>
<i>============ END OF PRODUCT ===============</i>`;
    await axios.post(
      `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
      {
        chat_id: process.env.CHAT_ID,
        text: message,
        parse_mode: "HTML",
      },
    );
    if (response.data.ok) {
      console.log("NodeJs connect to telegram bot successful!");
      console.log("Username BOT : ", response.data.result.username);
    }
  } catch (error) {
    console.log("ERROR get telegram bot : ", error);
  }
}
getTelegramBot();
