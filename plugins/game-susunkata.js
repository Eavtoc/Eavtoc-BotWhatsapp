// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {gameHandler}=require('../lib/free');
let handler=gameHandler('susunkata','susun','susn');
handler.help = ['susunkata'];
handler.tags = ['game'];
handler.command = /^susunkata/i;
handler.register = false;
handler.group = false;
module.exports=handler;
