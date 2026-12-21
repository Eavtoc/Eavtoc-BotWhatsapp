// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {pick,quotes}=require('../lib/free');
let handler=async(m)=>{await m.reply(pick(quotes.umum))};
handler.help = ['katabijak'];
handler.tags = ['quotes'];
handler.command = /^(katabijak)$/i;
handler.owner = false;
handler.mods = false;
handler.premium = false;
handler.group = false;
handler.private = false;
handler.register = false;
handler.admin = false;
handler.botAdmin = false;
handler.fail = null;
module.exports=handler;
