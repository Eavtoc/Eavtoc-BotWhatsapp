// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const sharp=require('sharp');const {sticker5}=require('../lib/sticker');
let handler=async(m,{conn,text,usedPrefix,command})=>{text=text||(m.quoted&&m.quoted.text)||'';if(!text)throw `Contoh: ${usedPrefix+command} halo`;let esc=text.slice(0,120).replace(/&/g,'&amp;').replace(/</g,'&lt;');let svg=`<svg width="512" height="512" xmlns="http://www.w3.org/2000/svg"><rect width="512" height="512" fill="white"/><text x="256" y="270" font-size="64" font-family="sans-serif" font-weight="bold" fill="black" text-anchor="middle">${esc}</text></svg>`;let buf=await sharp(Buffer.from(svg)).png().toBuffer();let st=await sticker5(buf,false,global.packname,global.author);await conn.sendFile(m.chat,st,'sticker.webp','',m)};
handler.command = handler.help = ['brat', 'brat2', 'bratgif', 'bratvid', 'ttp', 'attp'];
handler.tags = ['sticker'];
handler.limit = true;
module.exports=handler;
