// Dimatikan: Pollinations vision sekarang wajib API key (dicek 21 Des 2026), model anonim hanya teks
const {disabled}=require('../lib/free');
let handler=disabled('Img2prompt belum bisa gratis: AI vision Pollinations sekarang wajib API key.');
handler.help = ['img2prompt'];
handler.command = ['img2prompt'];
handler.tags = ['tools'];
handler.limit = true;
module.exports=handler;
