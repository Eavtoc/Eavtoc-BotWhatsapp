// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {gameHandler}=require('../lib/free');
let handler=gameHandler('tebaklogo','tebaklogo','lgo');
handler.help = ['tebaklogo'];
handler.tags = ['game'];
handler.command = /^tebaklogo/i;
handler.limit = false;
handler.group = true;
module.exports=handler;
