// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {pick,truth}=require('../lib/free');
let handler=async(m)=>{await m.reply(pick(truth))};
handler.help = ['truth'];
handler.tags = ['fun'];
handler.command = /^(truth|kebenaran|kejujuran)$/i;
handler.limit = true;
module.exports=handler;
