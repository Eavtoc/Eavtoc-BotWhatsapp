// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {pick}=require('../lib/free');
const cerita=['Di sebuah desa kecil, Rani menanam pohon mangga di halaman rumahnya. Setiap hari ia menyiramnya sambil berdoa. Bertahun-tahun kemudian, pohon itu berbuah lebat dan jadi tempat berteduh seluruh warga. Rani tersenyum, kebaikan kecil yang dirawat ternyata tumbuh jadi manfaat besar.','Bima selalu takut gelap. Suatu malam listrik padam, ia berani menyalakan lilin untuk adiknya yang menangis. Sejak itu Bima sadar, berani bukan berarti tidak takut, tapi tetap melangkah meski takut.'];
let handler=async(m)=>{await m.reply(pick(cerita))};
handler.help = handler.command = ['cerpenremaja', 'cerpenanak', 'cerpenbudaya', 'cerpenmisteri', 'cerpenromantis', 'cerpencinta', 'cerpengokil', 'cerpengalau', 'cerpenkehidupan', 'cerpeninspiratif', 'cerpensastra', 'cerpenjepang', 'cerpenkorea', 'cerpenkeluarga', 'cerpenpersahabatan', 'cerpenkristen', 'cerpenramadhan', 'cerpenhiburan', 'cerpenlingkungan', 'cerpenmengharukan'];
handler.tags = ['internet'];
handler.limit = true;
module.exports=handler;
