// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {gameHandler}=require('../lib/free');
let handler=gameHandler('tebaklirik','tebaklirik','liga');
handler.help = ['tebaklirik'];
handler.tags = ['game'];
handler.command = /^tebaklirik/i;
handler.register = false;
handler.group = true;
module.exports=handler;
