// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {disabled}=require('../lib/free');
let handler=disabled('Fitur ini belum ada pengganti gratisnya, jadi dimatikan rapi di versi gratis.');
handler.help = ['chord <judul lagu>'];
handler.tags = ['internet'];
handler.command = /^(chord)$/i;
handler.limit = true;
module.exports=handler;
