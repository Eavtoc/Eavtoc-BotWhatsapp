// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const fs=require('fs'),os=require('os'),path=require('path'),{execFile}=require('child_process');
let handler=async(m,{conn})=>{let q=m.quoted?m.quoted:m;let mime=(q.msg||q).mimetype||'';if(!/video/.test(mime))throw 'Reply video yang mau diambil audionya';let media=await q.download();let dir=fs.mkdtempSync(path.join(os.tmpdir(),'v2a-'));let inp=path.join(dir,'in'),out=path.join(dir,'out.mp3');fs.writeFileSync(inp,media);await new Promise((res,rej)=>execFile('ffmpeg',['-y','-i',inp,'-vn','-c:a','libmp3lame',out],e=>e?rej(e):res()));await conn.sendMessage(m.chat,{audio:fs.readFileSync(out),mimetype:'audio/mpeg'},{quoted:m})};
handler.help = ['video2audio'];
handler.tags = ['tools'];
handler.command = /^(video2audio)$/i;
handler.limit = true;
module.exports=handler;
