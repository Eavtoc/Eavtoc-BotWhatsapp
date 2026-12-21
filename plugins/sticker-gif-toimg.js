// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const sharp=require('sharp');
let handler=async(m,{conn,command})=>{let q=m.quoted?m.quoted:m;let mime=(q.msg||q).mimetype||'';if(!/webp|image|video/.test(mime))throw 'Reply stiker/gif yang mau diubah';let media=await q.download();let buf=await sharp(media).png().toBuffer();await conn.sendFile(m.chat,buf,'toimg.png','',m)};
handler.help = ['toimg', 'togif'];
handler.tags = ['tools'];
handler.command = /^(toimg|togif)$/i;
handler.limit = true;
module.exports=handler;
