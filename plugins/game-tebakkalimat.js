// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {gameHandler}=require('../lib/free');
let handler=gameHandler('tebakkalimat','tebakkalimat','tela');
handler.help = ['tebakkalimat'];
handler.tags = ['game'];
handler.command = /^tebakkalimat/i;
handler.register = false;
handler.group = true;
module.exports=handler;
