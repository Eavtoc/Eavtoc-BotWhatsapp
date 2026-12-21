// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {gameHandler}=require('../lib/free');
let handler=gameHandler('tebaktebakan','tebaktebakan','tika');
handler.help = ['tebaktebakan'];
handler.tags = ['game'];
handler.command = /^tebaktebakan/i;
handler.register = false;
handler.group = true;
module.exports=handler;
