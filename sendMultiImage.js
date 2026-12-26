require("dotenv").config();
const axios = require("axios");
const FormData = require("form-data");
const fs = require("fs"); //file system
const path = require("path");
const API = `https://api.telegram.org/bot${process.env.BOT_TOKEN}`;
const chatID = process.env.CHAT_ID;

async function sendMultiImages(chatID,images) {
    try {
        const form = new FormData();
        form.append("chat_id",chatID);
        form.append("caption",`ភ្ជាប់គណនីរបស់អ្នកតាម ACLEDA KHQR ដើម្បីទទួលបានការទូទាត់រហ័ស`);
        const media=[];
        images.forEach((image,index)=>{
            const fileName = `photo${index}`;
            media.push({
                type: "photo",
                media: `attach://${fileName}`
            })
            form.append(
                fileName,
                fs.createReadStream(image)
            );
        });
        form.append("media",JSON.stringify(media));
        const response = await axios.post(`${API}/sendMediaGroup`,form,{
           headers: form.getHeaders()
        })
        console.log(response.data);
        console.log("Image send Successful!");
        console.log("Multiple image sent Successfully ");

    } catch (error) {
        console.log(error);
    }
}

const listImages=[
    path.join(__dirname,"Photo","1.jpg"),
    path.join(__dirname,"Photo","2.jpg"),
    path.join(__dirname,"Photo","3.jpg")
];  


sendMultiImages(process.env.CHAT_ID,listImages);