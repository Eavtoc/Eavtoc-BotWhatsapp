// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {pick,quotes}=require('../lib/free');
let handler=async(m)=>{await m.reply(pick(quotes.anime))};
handler.help = ['anime'];
handler.tags = ['quotes'];
handler.command = /^(anime)$/i;
module.exports=handler;
