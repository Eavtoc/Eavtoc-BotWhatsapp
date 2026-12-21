// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {disabled}=require('../lib/free');
let handler=disabled('Fitur ini belum ada pengganti gratisnya, jadi dimatikan rapi di versi gratis.');
handler.command = handler.help = ['threads', 'threadsdl'];
handler.tags = ['downloader'];
handler.limit = true;
handler.group = false;
handler.premium = false;
module.exports=handler;
