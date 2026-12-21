// Dimatikan: AudD/Shazam/ACRCloud semua wajib API key, token demo AudD sudah mati (dicek 21 Des 2026)
const {disabled}=require('../lib/free');
let handler=disabled('Whatmusic belum bisa gratis: layanan pengenal lagu (AudD/Shazam/ACRCloud) semuanya wajib API key berbayar.');
handler.help = ['whatmusic'];
handler.tags = ['tools'];
handler.command = /^(whatmusic)$/i;
handler.limit = true;
module.exports=handler;
