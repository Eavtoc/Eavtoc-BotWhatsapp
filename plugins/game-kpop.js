// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {gameHandler}=require('../lib/free');
let handler=gameHandler('tebakkpop','tebakkpop','kpp');
handler.help = ['tebakkpop'];
handler.tags = ['game'];
handler.command = /^tebakkpop/i;
handler.limit = false;
handler.group = true;
module.exports=handler;
