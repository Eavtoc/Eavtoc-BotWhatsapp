// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {gameHandler}=require('../lib/free');
let handler=gameHandler('tekateki','tekateki','tekateki');
handler.help = ['tekateki'];
handler.tags = ['game'];
handler.command = /^tekateki/i;
handler.group = true;
module.exports=handler;
