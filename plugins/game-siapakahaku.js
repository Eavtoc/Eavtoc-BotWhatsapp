// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {gameHandler}=require('../lib/free');
let handler=gameHandler('siapakahaku','siapakahaku','maka');
handler.help = ['siapakahaku'];
handler.tags = ['game'];
handler.command = /^siapakahaku/i;
handler.register = false;
handler.group = true;
module.exports=handler;
