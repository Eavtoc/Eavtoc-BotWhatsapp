// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {jget}=require('../lib/free');
let handler=async(m,{conn,text,usedPrefix,command})=>{if(!text)throw `Masukkan URL Twitter/X!\n${usedPrefix+command} https://x.com/user/status/...`;let id=(text.match(/status\/(\d+)/)||[])[1];if(!id)throw 'Link Twitter/X tidak valid.';await m.reply(global.wait);let j=await jget('https://api.fxtwitter.com/status/'+id).catch(()=>null);let t=j&&j.tweet;let media=t&&t.media&&(t.media.all||[]);if(!media||!media.length)throw 'Tidak ada media di postingan itu.';for(let md of media)await conn.sendFile(m.chat,md.url,null,t.text||'',m)};
handler.command=handler.help=['twitter','twitdl','twitterdl'];
handler.tags=['downloader'];handler.limit=true;
module.exports=handler;
