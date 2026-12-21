// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
let handler=async(m,{conn,text,usedPrefix,command})=>{if(!text)throw `Masukkan link Google Drive!\n${usedPrefix+command} https://drive.google.com/file/d/...`;let id=(text.match(/\/d\/([\w-]+)/)||text.match(/[?&]id=([\w-]+)/)||[])[1];if(!id)throw 'Link Drive tidak valid';await conn.sendFile(m.chat,'https://drive.google.com/uc?export=download&id='+id,null,'',m)};
handler.command = handler.help = ['gdrive','gdrivedl'];
handler.tags = ['downloader'];
handler.limit = true;
module.exports=handler;
