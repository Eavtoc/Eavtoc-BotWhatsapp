// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {gameHandler}=require('../lib/free');
let handler=gameHandler('asahotak','asahotak','toka');
handler.help = ['asahotak'];
handler.tags = ['game'];
handler.command = /^asahotak/i;
handler.register = false;
handler.group = true;
module.exports=handler;
