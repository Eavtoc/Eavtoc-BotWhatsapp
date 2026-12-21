// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {disabled}=require('../lib/free');
let handler=disabled('Fitur ini belum ada pengganti gratisnya, jadi dimatikan rapi di versi gratis.');
handler.help = ['ttsearch'].map(v => v + ' <username>');
handler.tags = ['downloader'];
handler.command = /^(tiktoksearch|ttsearch)$/i;
handler.limit = true;
module.exports=handler;
