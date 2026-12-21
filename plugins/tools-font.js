// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
let handler=async(m,{text,usedPrefix,command})=>{if(!text)throw `Contoh: ${usedPrefix+command} halo`;let map=s=>[...s].map(c=>{let n=c.charCodeAt(0);if(n>=97&&n<=122)return String.fromCodePoint(0x1D5EE+n-97);if(n>=65&&n<=90)return String.fromCodePoint(0x1D5D4+n-65);return c}).join('');await m.reply(map(text))};
handler.help = ['font','styletext'].map(v => v + ' <text>');
handler.tags = ['tools'];
handler.command = /^(font|styletext)$/i;
handler.owner = false;
handler.mods = false;
handler.premium = false;
handler.group = false;
handler.private = false;
handler.admin = false;
handler.botAdmin = false;
handler.fail = null;
handler.limit = true;
module.exports=handler;
