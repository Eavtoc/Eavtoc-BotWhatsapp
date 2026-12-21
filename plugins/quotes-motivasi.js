// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {pick,quotes}=require('../lib/free');
let handler=async(m)=>{await m.reply(pick(quotes.motivasi))};
handler.help = ['motivasi'];
handler.tags = ['quotes'];
handler.command = /^(motivasi)$/i;
module.exports=handler;
