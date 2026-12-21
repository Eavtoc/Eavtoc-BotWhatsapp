// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {disabled}=require('../lib/free');
let handler=disabled('Fitur ini belum ada pengganti gratisnya, jadi dimatikan rapi di versi gratis.');
handler.help = ['sshp', 'sshandphone', 'sstablet'];
handler.tags = ['tools'];
handler.command = ['sshp', 'sshandphone', 'sstablet',];
handler.limit = true;
handler.fail = null;
module.exports=handler;
