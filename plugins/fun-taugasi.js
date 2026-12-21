// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {pick,facts}=require('../lib/free');
let handler=async(m)=>{await m.reply(pick(facts))};
handler.help = ['taugasih'];
handler.tags = ['fun'];
handler.command = /^(taugasih)$/i;
handler.limit = true;
handler.admin = false;
handler.fail = null;
module.exports=handler;
