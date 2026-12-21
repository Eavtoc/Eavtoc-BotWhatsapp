// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const fs=require('fs'),os=require('os'),path=require('path'),{execFile}=require('child_process');
let handler=async(m,{conn})=>{let q=m.quoted?m.quoted:m;let mime=(q.msg||q).mimetype||'';if(!/audio/.test(mime))throw 'Reply audio yang mau dijadikan video';let media=await q.download();let dir=fs.mkdtempSync(path.join(os.tmpdir(),'a2v-'));let inp=path.join(dir,'in'),out=path.join(dir,'out.mp4');fs.writeFileSync(inp,media);await new Promise((res,rej)=>execFile('ffmpeg',['-y','-f','lavfi','-i','color=c=black:s=720x720:r=25','-i',inp,'-shortest','-c:v','libx264','-c:a','aac',out],e=>e?rej(e):res()));await conn.sendFile(m.chat,fs.readFileSync(out),'audio.mp4','',m)};
handler.help = ['audio2video'];
handler.tags = ['tools'];
handler.command = /^(audio2video)$/i;
handler.limit = true;
module.exports=handler;
