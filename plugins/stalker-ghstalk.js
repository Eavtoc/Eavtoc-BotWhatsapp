// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {jget}=require('../lib/free');
let handler=async(m,{conn,text,usedPrefix,command})=>{if(!text)throw `Contoh: ${usedPrefix+command} Eavtoc`;let u=await jget('https://api.github.com/users/'+encodeURIComponent(text.trim())).catch(()=>null);if(!u||!u.login)throw 'User GitHub tidak ditemukan';await conn.sendFile(m.chat,u.avatar_url,'gh.jpg',`*${u.name||u.login}* (@${u.login})\n${u.bio||''}\nRepo publik: ${u.public_repos}\nFollowers: ${u.followers} | Following: ${u.following}\n${u.html_url}`,m)};
handler.help = ['ghstalk <username>'];
handler.tags = ['stalk'];
handler.command = /^(ghstalk|githubstalk)$/i;
handler.limit = true;
module.exports=handler;
