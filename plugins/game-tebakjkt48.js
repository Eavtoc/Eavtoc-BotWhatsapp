// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {gameHandler}=require('../lib/free');
let handler=gameHandler('tebakjkt','tebakjkt','jkcu');
handler.help = ['tebakjkt'];
handler.tags = ['game'];
handler.command = /^tebakjkt/i;
handler.limit = false;
handler.group = true;
module.exports=handler;
