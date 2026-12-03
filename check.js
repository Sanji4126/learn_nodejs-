require("dotenv").config();
const axios = require("axios");
// check on file dot env 
if(process.env.CHAT_ID || process.env.BOT_TOKEN){
    console.log("File env loaded CHAT_ID & bot token successful!")
    console.log("1.CHAT_ID : ",process.env.CHAT_ID);
    console.log("1.BOT_TOKEN  : ",process.env.BOT_TOKEN);
}
else{
    console.log("ERROR load env file, please check again !");
}
// async must use along with await 

async function getTelegramBot(){
    try{
        const response = await axios.get(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/getMe`);
        await axios.post(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendMessage`,{
        chat_id: process.env.CHAT_ID,
        text: "hello i'm bot!"
       }
    );
        if(response.data.ok){
            console.log("NodeJs connect to telegram bot successful!");
            console.log('Username BOT : ',response.data.result.username);
        }
    }catch(error){
        console.log("ERROR get telegram bot : ",error);
    }
    
}

getTelegramBot();