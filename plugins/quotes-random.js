// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {pick,quotes}=require('../lib/free');
let handler=async(m,{command})=>{let k={bucin:'bucin',fakta:'fakta',jawa:'jawa',sunda:'sunda',batak:'batak'}[command]||'umum';await m.reply(pick(quotes[k]))};
handler.help = ['bucin', 'katailham', 'katadilan', 'fiersa', 'fakta', 'nyindir', 'ngawur', 'jawa', 'quotes','sunda','batak'];
handler.tags = ['quotes'];
handler.command = /^(bucin|katailham|katadilan|fiersa|fakta|nyindir|ngawur|jawa|quotes|sunda|batak)$/i;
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
