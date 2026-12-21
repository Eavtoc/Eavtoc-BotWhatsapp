// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {gameHandler}=require('../lib/free');
let handler=gameHandler('kuismerdeka','merdeka','mka');
handler.help = ['kuismerdeka'];
handler.tags = ['game'];
handler.command = /^kuismerdeka/i;
handler.register = false;
handler.group = true;
module.exports=handler;
