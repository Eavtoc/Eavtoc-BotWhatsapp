// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {disabled}=require('../lib/free');
let handler=disabled('Fitur ini belum ada pengganti gratisnya, jadi dimatikan rapi di versi gratis.');
handler.help = ['krakendownload'].map(v => v + ' <url>');
handler.tags = ['downloader'];
handler.command =  /^(krakendl|krakendownload)$/i;
handler.limit = true;
handler.register = false;
handler.premium = false;
module.exports=handler;
