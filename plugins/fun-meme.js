// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {jget}=require('../lib/free');
let handler=async(m,{conn})=>{let j=await jget('https://meme-api.com/gimme').catch(()=>null);if(!j||j.nsfw)throw 'Meme lagi kosong, coba lagi';await conn.sendFile(m.chat,j.url,null,j.title,m)};
handler.command = /^(meme)$/i;
handler.tags = ['fun'];
handler.help = ['meme'];
handler.limit = true;
module.exports=handler;
