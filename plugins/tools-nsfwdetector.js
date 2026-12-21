// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {disabled}=require('../lib/free');
let handler=disabled('Fitur dewasa dimatikan di versi gratis bot ini.');
handler.help = ['nsfwdetector','nsfwdetect'];
handler.tags = ['tools'];
handler.command = /^(nsfwdetector|nsfwdetect)$/i;
handler.limit = true;
handler.group = true;
module.exports=handler;
