// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {jget}=require('../lib/free');
let handler=async(m,{conn,text,usedPrefix,command})=>{if(!text)throw `Masukkan URL TikTok!\n${usedPrefix+command} https://vm.tiktok.com/...`;global._ttDedupe=global._ttDedupe||{};let k=m.chat+'|'+text;if(Date.now()-(global._ttDedupe[k]||0)<60000)return;global._ttDedupe[k]=Date.now();await m.reply(global.wait);let j=await jget('https://www.tikwm.com/api/?url='+encodeURIComponent(text)).catch(()=>null);if(!j||j.code!==0)throw 'Gagal mengambil video, periksa URL-nya.';let d=j.data;if(d.images&&d.images.length){for(let img of d.images)await conn.sendFile(m.chat,img,null,d.title||'',m)}else await conn.sendMessage(m.chat,{document:{url:(d.hdplay||d.play)},mimetype:'video/mp4',fileName:'tiktok-hd.mp4',caption:d.title||''},{quoted:m});if(d.music)await conn.sendMessage(m.chat,{audio:{url:d.music},mimetype:'audio/mpeg'},{quoted:m})};
handler.help = ['tiktok'];
handler.command = /^(tiktok|tt|tiktokdl|tiktoknowm)$/i;
handler.tags = ['downloader'];
handler.limit = true;
handler.group = false;
handler.premium = false;
handler.owner = false;
handler.admin = false;
handler.botAdmin = false;
handler.fail = null;
handler.private = false;
module.exports=handler;
