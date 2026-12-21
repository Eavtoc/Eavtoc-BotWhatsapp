// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {aiText,aiImageUrl}=require('../lib/free');
let handler=m=>m;
handler.before=async(m,{conn})=>{try{if(!m.isGroup||m.fromMe||!m.mentionedJid||!conn.user)return;let bot=conn.user.jid.split('@')[0];if(!m.mentionedJid.some(j=>j.includes(bot)))return;let t=(m.text||'').replace(/@\d+/g,'').trim();if(!t)return;if(t.toLowerCase().startsWith('/imagine')){let p=t.slice(8).trim();if(p)await conn.sendFile(m.chat,aiImageUrl(p),'ai.jpg',p,m);return}await m.reply(await aiText(t))}catch(e){}};

module.exports=handler;
