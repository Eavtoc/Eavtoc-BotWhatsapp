// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
let handler=async(m)=>{await m.reply('Bot ini versi gratis tanpa API key. Semua fitur jalan pakai sumber gratis.')};
handler.command = handler.help = ['checkapi', 'api'];
handler.tags = ['main'];
handler.owner = true;
module.exports=handler;
