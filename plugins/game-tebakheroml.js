// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {gameHandler}=require('../lib/free');
let handler=gameHandler('tebakml','tebakml','tml');
handler.help = ['tebakml'];
handler.tags = ['game'];
handler.command = /^tebakml/i;
handler.limit = false;
handler.group = true;
module.exports=handler;
