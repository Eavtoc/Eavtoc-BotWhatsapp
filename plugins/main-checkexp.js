// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
let handler=async(m)=>{await m.reply('Versi gratis: tidak ada masa expired API key.')};
handler.command = handler.help = ['checkexp','cekexp'];
handler.tags = ['main'];
handler.private = true;
module.exports=handler;
