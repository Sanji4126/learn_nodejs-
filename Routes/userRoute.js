const express=require("express");
const router= express.Router();
const axios= require("axios");
const { parse } = require("dotenv");

router.post("/sendMessage",async(req,res)=>{
    try {
        const{fullname,email,position,description} =req.body;
        console.log("user Recevice Data.......!");
        const message = `
<s>================</s> <b><u>USER INFO FORM</u></b> <s>================</s>
<b>1. Fullname     :</b> <u>${fullname}</u>
<b>2. Email        :</b> <u>${email}</u>
<b>3. Position     :</b> <b>${position}</b>
<b>4. Description  :</b> ${description}
<b>5. <a href="https://render.com/">OPEN LINK</a></b>
<s>================</s> <b><u>END FORM</u></b> <s>================</s>`;
        const reponse = await axios.post(
            `https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,
            {
                chat_id: process.env.CHAT_ID,text:message,parse_mode:"HTML"
            }
        );
        console.log(reponse.data);
        console.log("User send to Telegram successfully");
    } catch (error) {
        console.error("Error send message",error);
    }
});
module.exports=router;