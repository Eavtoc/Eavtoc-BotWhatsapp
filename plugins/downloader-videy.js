// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {disabled}=require('../lib/free');
let handler=disabled('Fitur ini belum ada pengganti gratisnya, jadi dimatikan rapi di versi gratis.');
handler.help = ['videy'];
handler.command = /^(videy|videydl)$/i;
handler.tags = ['downloader'];
handler.limit = true;
handler.premium = true;
module.exports=handler;
