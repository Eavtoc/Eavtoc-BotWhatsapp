// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {pick,dare}=require('../lib/free');
let handler=async(m)=>{await m.reply(pick(dare))};
handler.help = ['dare'];
handler.tags = ['fun'];
handler.command = /^(dare|berani|tantangan)$/i;
handler.limit = true;
module.exports=handler;
