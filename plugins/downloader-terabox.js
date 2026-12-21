// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {disabled}=require('../lib/free');
let handler=disabled('Fitur ini belum ada pengganti gratisnya, jadi dimatikan rapi di versi gratis.');
handler.help = ['teraboxdl'].map(v => v + ' <url>');
handler.tags = ['downloader'];
handler.command = /^(teraboxdl|terabox)$/i;
handler.limit = true;
handler.premium = true;
module.exports=handler;
