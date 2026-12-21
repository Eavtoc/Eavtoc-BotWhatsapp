// Dimatikan: cek tagihan PLN hanya lewat API PPOB berbayar/API key (Digiflazz, GGapi, dll), tidak ada jalur gratis tanpa key
const {disabled}=require('../lib/free');
let handler=disabled('Cek tagihan PLN belum bisa gratis: semua API-nya wajib akun PPOB/API key. Cek manual di aplikasi PLN Mobile.');
handler.command = handler.help = ['cekbillpln','tagihanpln','pln'];
handler.tags = ['tools'];
handler.limit = true;
module.exports=handler;
