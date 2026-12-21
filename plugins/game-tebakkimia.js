// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {gameHandler}=require('../lib/free');
let handler=gameHandler('tebakkimia','kimia','kmi');
handler.help = ['tebakkimia'];
handler.tags = ['game'];
handler.command = /^tebakkimia/i;
handler.register = false;
handler.group = false;
module.exports=handler;
