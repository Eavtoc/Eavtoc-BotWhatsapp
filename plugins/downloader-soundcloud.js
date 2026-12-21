// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {disabled}=require('../lib/free');
let handler=disabled('Fitur ini belum ada pengganti gratisnya, jadi dimatikan rapi di versi gratis.');
handler.help = ['soundcloud <url>'];
handler.tags = ['downloader'];
handler.command = /^(s(ound)?cloud)$/i;
module.exports=handler;
