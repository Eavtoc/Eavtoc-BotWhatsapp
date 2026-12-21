// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {disabled}=require('../lib/free');
let handler=disabled('Stalk akun ini tidak tersedia di versi gratis.');
handler.help = ['twitterstalk <username>'];
handler.tags = ['stalk'];
handler.command = /^(twstalk|twitterstalk)$/i;
handler.limit = true;
module.exports=handler;
