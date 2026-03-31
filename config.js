const fs = require('fs');
if (fs.existsSync('config.env')) require('dotenv').config({ path: './config.env' });

function convertToBool(text, fault = 'true') {
    return text === fault ? true : false;
}
module.exports = {
SESSION_ID: process.env.SESSION_ID || "",
ALIVE_IMG: process.env.ALIVE_IMG || "https://github.com/Jdhdhdhfh/ENTAPIX-Bot/blob/main/images/photo_2026-03-31_15-02-17.jpg?raw=true",
ALIVE_MSG: process.env.ALIVE_MSG || "*Hello👋 ENTAPIX-BOT Is Online Now😍*",
BOT_OWNER: '94740576624',  // Replace with the owner's phone number



};
