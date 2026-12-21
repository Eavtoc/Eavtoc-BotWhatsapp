// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {pick,jokes}=require('../lib/free');
let handler=async(m)=>{await m.reply(pick(jokes))};
handler.command = /^(darkjokes)$/i;
handler.tags = ['fun'];
handler.help = ['darkjokes'];
handler.limit = true;
module.exports=handler;
