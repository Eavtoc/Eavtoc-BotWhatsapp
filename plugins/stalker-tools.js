// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {jget}=require('../lib/free');
let handler=async(m,{text,usedPrefix,command})=>{if(!text)throw `Contoh: ${usedPrefix+command} express`;if(command==='npmstalk'){let j=await jget('https://registry.npmjs.org/'+encodeURIComponent(text.trim())+'/latest').catch(()=>null);if(!j)throw 'Package tidak ditemukan';await m.reply(`*${j.name}* v${j.version}\n${j.description||''}`)}else if(command==='repostalk'){let j=await jget('https://api.github.com/repos/'+text.trim()).catch(()=>null);if(!j||!j.full_name)throw 'Repo tidak ditemukan, format owner/repo';await m.reply(`*${j.full_name}*\n${j.description||''}\n⭐ ${j.stargazers_count} | Fork ${j.forks_count}\n${j.html_url}`)}else await m.reply('Stalk game ini tidak tersedia di versi gratis.')};
handler.command = handler.help = ['ffstalk', 'mlstalk','supersusstalk','npmstalk','repostalk'];
handler.tags = ['stalk'];
handler.limit = true;
module.exports=handler;
