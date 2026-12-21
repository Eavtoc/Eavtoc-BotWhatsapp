// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {disabled}=require('../lib/free');
let handler=disabled('Stalk akun ini tidak tersedia di versi gratis.');
handler.help = ['igstalk <username>'];
handler.tags = ['stalk'];
handler.command = /^(igstalk)$/i;
handler.limit = true;
module.exports=handler;
