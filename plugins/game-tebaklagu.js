// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {gameHandler}=require('../lib/free');
let handler=gameHandler('tebaklagu','tebaklagu','lag');
handler.help = ['tebaklagu'];
handler.tags = ['game'];
handler.command = /^tebaklagu/i;
handler.limit = true;
module.exports=handler;
