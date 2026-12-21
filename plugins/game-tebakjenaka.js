// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {gameHandler}=require('../lib/free');
let handler=gameHandler('tebakjenaka','tebakjenaka','tbk');
handler.help = ['tebakjenaka'];
handler.tags = ['game'];
handler.command = /^tebakjenaka/i;
handler.register = false;
handler.group = false;
module.exports=handler;
