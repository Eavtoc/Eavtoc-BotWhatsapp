// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {gameHandler}=require('../lib/free');
let handler=gameHandler('tebakgambar','tebakgambar','gambar');
handler.help = ['tebakgambar'];
handler.tags = ['game'];
handler.command = /^tebakgambar/i;
handler.limit = false;
handler.group = true;
module.exports=handler;
