// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {aiText}=require('../lib/free');
let handler=async(m,{args})=>{let chat=global.db.data.chats[m.chat];if(args[0]==='enable'){chat.autoai=true;await m.reply('AutoAI aktif')}else if(args[0]==='disable'){chat.autoai=false;await m.reply('AutoAI mati')}else await m.reply('Ketik .autoai enable / .autoai disable')};
handler.before=async(m,{conn})=>{try{let chat=global.db.data.chats[m.chat];if(!chat||!chat.autoai||m.fromMe||!m.text||/^[.!#\/]/.test(m.text))return;await m.reply(await aiText(m.text))}catch(e){}};
handler.command = ['autoai'];
handler.tags = ['main'];
handler.help = ['autoai'].map(a => a + ' *enable/disable*');
handler.limit = true;
module.exports=handler;
