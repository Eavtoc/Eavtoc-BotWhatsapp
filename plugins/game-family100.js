// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {pick,family100}=require('../lib/free');
let handler=async(m,{conn,usedPrefix})=>{conn.game=conn.game||{};let id='family100_'+m.chat;if(id in conn.game){conn.reply(m.chat,'Masih ada soal belum terjawab di chat ini',conn.game[id].msg);throw false}let s=pick(family100);let json={soal:s.soal,jawaban:s.jawaban,terjawab:s.jawaban.map(()=>false)};let caption=`*FAMILY 100*\n${s.soal}\n\nTerdapat *${s.jawaban.length}* jawaban\nBalas soal ini untuk menjawab`;let msg=await conn.reply(m.chat,caption,m);conn.game[id]={msg,json,poin:10000,timeout:setTimeout(()=>{if(conn.game[id])conn.reply(m.chat,'Waktu habis! Jawabannya: '+s.jawaban.join(', '),msg);delete conn.game[id]},120000)}};
handler.help = ['family100'];
handler.tags = ['game'];
handler.group = true;
handler.command = /^family100$/i;
module.exports=handler;
