// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const sharp=require('sharp');
let handler=async(m,{conn})=>{let q=m.quoted?m.quoted:m;let mime=(q.msg||q).mimetype||'';if(!/image/.test(mime))throw 'Reply foto yang mau diwarnai ulang';let media=await q.download();let buf=await sharp(media).tint({r:120,g:170,b:255}).png().toBuffer();await conn.sendFile(m.chat,buf,'recolor.png','',m)};
handler.help = ['recolor'];
handler.command = ['recolor'];
handler.tags = ['maker'];
handler.premium = false;
handler.limit = 5;
module.exports=handler;
