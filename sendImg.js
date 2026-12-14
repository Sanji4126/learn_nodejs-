require("dotenv").config();
const axios = require("axios");
const { response } = require("express");
const formData = require("form-data");
const fs = require("fs"); //file system
const path = require("path");
const API = `https://api.telegram.org/bot${process.env.BOT_TOKEN}`;
const chatID = process.env.CHAT_ID;

const listImage = path.join(__dirname, "Photo", "3.jpg");
async function sendImage(imagepath) {
  try {
    const form = new formData();
    form.append("chat_id", chatID);
    form.append("photo", fs.createReadStream(imagepath));
    form.append("caption",`ភ្ជាប់គណនីរបស់អ្នកតាម ACLEDA KHQR ដើម្បីទទួលបានការទូទាត់រហ័ស`);

    const response = await axios.post(`${API}/sendPhoto`, form, {
      headers: form.getHeaders(),
    });

    console.log(response.data);
    console.log("Image send Successful!");
  } catch (error) {
    console.log(error);
  }
}

fs.existsSync(listImage)
  ? sendImage(listImage)
  : console.log("image not FOUND");
