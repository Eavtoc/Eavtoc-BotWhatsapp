// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {gameHandler}=require('../lib/free');
let handler=gameHandler('tebakbendera','tebakbendera2','teii');
handler.help = ['tebakbendera'];
handler.tags = ['game'];
handler.command = /^tebakbendera/i;
handler.register = false;
handler.group = true;
module.exports=handler;
