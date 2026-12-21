// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {disabled}=require('../lib/free');
let handler=disabled('Emojimix belum ada pengganti gratisnya, jadi dimatikan rapi di versi gratis.');
handler.help = ['emojimix'];
handler.tags = ['sticker'];
handler.command = /^(emojimix)$/i;
handler.limit = true;
module.exports=handler;
