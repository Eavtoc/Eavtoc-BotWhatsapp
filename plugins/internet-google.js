// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
let handler=async(m,{text,usedPrefix,command})=>{if(!text)throw `Contoh: ${usedPrefix+command} cuaca jakarta`;try{let googleIt=require('google-it');let r=await googleIt({query:text,limit:5});await m.reply(r.map((x,i)=>`${i+1}. *${x.title}*\n${x.link}\n${x.snippet||''}`).join('\n\n')||'Tidak ada hasil')}catch(e){await m.reply('Pencarian: https://www.google.com/search?q='+encodeURIComponent(text))}};
handler.help = ['google'].map(v => v + ' <pencarian>');
handler.tags = ['internet'];
handler.command = /^google$/i;
handler.limit = true;
module.exports=handler;
