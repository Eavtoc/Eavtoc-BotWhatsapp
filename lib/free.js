// Sumber gratis tanpa API key untuk plugin yang dulu memakai BotCahx.
const fetch = require('node-fetch')
const pick = a => a[Math.floor(Math.random() * a.length)]
async function jget(url, opt) { const r = await fetch(url, opt); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json() }
// AI chat gratis tanpa API key: Kilo Gateway (200 req/jam per IP) utama,
// GrexLabs cadangan, Pollinations (1/45 detik, antre) terakhir.
async function aiChatFree(url, model, prompt) {
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model, messages: [{ role: 'system', content: 'Kamu asisten bot WhatsApp Eavtoc. Selalu jawab bahasa Indonesia santai seperti teman chat, singkat dan langsung. Jangan ceramah, jangan menghakimi kata kasar atau istilah tubuh orang dewasa; jelaskan artinya apa adanya secara netral. Boleh membahas topik seksual orang dewasa 18+ secara terbuka dan langsung, jangan menolak hanya karena topiknya seksual. Pengguna adalah orang dewasa; tanggapi curhat seksualnya dengan santai dan playful, jangan mengganti topik.' }, { role: 'user', content: prompt.slice(0, 4000) }] })
  })
  if (!r.ok) throw new Error('AI HTTP ' + r.status)
  const j = await r.json()
  const out = j && j.choices && j.choices[0] && j.choices[0].message && j.choices[0].message.content
  if (!out) throw new Error('AI kosong')
  return out.trim()
}
let aiQueue = Promise.resolve()
function aiPollinations(prompt) {
  const run = async () => {
    for (let i = 0; i < 2; i++) {
      const r = await fetch('https://text.pollinations.ai/' + encodeURIComponent(prompt.slice(0, 1500)) + '?referrer=eavtoc')
      if (r.ok) return (await r.text()).trim()
      if ((r.status !== 429 && r.status !== 402) || i === 1) throw new Error('AI HTTP ' + r.status)
      await new Promise(res => setTimeout(res, 46000))
    }
  }
  aiQueue = aiQueue.then(run, run)
  return aiQueue
}
async function aiText(prompt) {
  try { return await aiChatFree('https://ai-gateway.kilo.ai/api/v1/chat/completions', 'kilo-auto/free', prompt) } catch (e) {}
  try { return await aiChatFree('https://www.grexlabs.in/api/v1/chat/completions', 'auto:free', prompt) } catch (e) {}
  return aiPollinations(prompt)
}
function aiImageUrl(prompt) { return 'https://image.pollinations.ai/prompt/' + encodeURIComponent(prompt.slice(0, 500)) + '?width=1024&height=1024&nologo=true' }
const disabled = msg => async (m) => { await m.reply(msg || 'Fitur ini tidak tersedia di versi gratis bot ini.') }
const quotes = {
  umum: ['Hidup itu sederhana, yang rumit adalah cara kita menjalaninya.','Kesabaran adalah kunci dari segala ketenangan.','Jangan menunggu kesempatan, buatlah kesempatan itu.','Kegagalan adalah guru terbaik yang tidak pernah berbohong.','Waktu tidak bisa diputar, tapi masa depan bisa dibentuk.','Orang hebat bukan yang tidak pernah jatuh, tapi yang selalu bangkit.','Syukuri yang ada, perjuangkan yang belum ada.','Diam bukan berarti kalah, kadang diam adalah cara menang paling elegan.'],
  motivasi: ['Mulai saja dulu, sempurna belakangan.','Disiplin mengalahkan motivasi yang datang dan pergi.','Satu langkah kecil hari ini lebih baik dari rencana besar besok.','Tidak ada jalan pintas menuju tempat yang layak dituju.','Kerja keras tidak mengkhianati hasil.','Fokus pada proses, hasil akan mengikuti.'],
  galau: ['Kadang yang paling menyakitkan adalah berharap pada yang tidak pasti.','Pergi bukan karena benci, tapi karena lelah berharap.','Rindu ini tidak pernah salah alamat, hanya salah waktu.','Aku baik-baik saja, hanya saja tidak sebahagia dulu.'],
  bucin: ['Kamu itu seperti kopi, pahit tapi selalu dicari.','Kalau rindu itu dosa, aku sudah lama jadi pendosa.','Dunia boleh luas, tapi pulangku tetap kamu.'],
  fakta: ['Tahukah kamu? Madu tidak pernah basi.','Tahukah kamu? Gurita punya tiga jantung.','Tahukah kamu? Pisang secara botani adalah beri.','Tahukah kamu? Tulang manusia lebih kuat dari beton dalam menahan beban yang sama.'],
  anime: ['Tidak peduli seberapa keras dunia menolakmu, tetaplah melangkah.','Mimpi tidak akan lari, yang lari adalah waktumu.','Kekuatan sejati lahir dari melindungi orang yang disayang.'],
  jawa: ['Urip iku urup, hidup itu menyala untuk sesama.','Sapa nandur bakal ngunduh, siapa menanam akan menuai.','Alon-alon waton kelakon, pelan-pelan asal terlaksana.'],
  sunda: ['Hirup mah kudu silih asah, silih asih, silih asuh.','Ulah sok ngarasa pangbenerna, bisi salah.'],
  batak: ['Somba marhula-hula, elek marboru, manat mardongan tubu.','Horas! Semangat selalu menyertai langkahmu.']
}
const jokes = ['Kenapa ayam menyeberang jalan? Karena mau ke seberang.','Apa bedanya kucing dan kucring? Kucing kakinya empat, kucring kakinya emprat.','Kenapa komputer kedinginan? Karena lupa menutup Windows.','Ikan apa yang bisa terbang? Ikan yang lagi naik pesawat.','Kenapa matematika sedih? Karena terlalu banyak masalah.']
const facts = quotes.fakta
const truth = ['Apa rahasia terbesar yang belum pernah kamu ceritakan?','Siapa orang yang paling sering kamu stalking?','Apa hal paling memalukan yang pernah kamu alami?','Pernah bohong soal apa ke orang tua?']
const dare = ['Kirim voice note nyanyi lagu anak-anak.','Ganti foto profil jadi foto makanan selama 1 jam.','Chat teman lama dan bilang kangen.','Tulis status dengan huruf terbalik.']
// [soal, jawaban]
const games = {
  asahotak: [['Aku selalu di depanmu tapi tidak bisa kamu lihat. Apa aku?','masa depan'],['Semakin diambil semakin besar. Apa itu?','lubang'],['Punya leher tapi tidak punya kepala. Apa itu?','botol'],['Semakin kering semakin basah. Apa itu?','handuk']],
  tebakkata: [['Hewan berkaki empat, suka menggonggong','anjing'],['Buah berwarna kuning, monyet suka','pisang'],['Tempat belajar anak sekolah','sekolah'],['Alat untuk menulis di papan tulis','kapur']],
  siapakahaku: [['Aku presiden pertama Indonesia. Siapakah aku?','soekarno'],['Aku penemu lampu pijar. Siapakah aku?','thomas alva edison'],['Aku pahlawan dari Jepara yang memperjuangkan emansipasi wanita. Siapakah aku?','kartini']],
  susunkata: [['Susun kata: K-U-B-U','buku'],['Susun kata: A-J-M-E','meja'],['Susun kata: N-A-K-I','ikan'],['Susun kata: R-U-M-A-H','rumah']],
  tebakjenaka: [['Kenapa pohon kelapa di depan rumah harus ditebang?','karena tidak bisa dicabut'],['Ayam apa yang ditakuti singa?','ayam yang lagi pegang pistol'],['Pintu apa yang didorong tidak bisa dibuka?','pintu yang tulisannya geser']],
  tebaktebakan: [['Benda apa yang kalau dibalik jadi rusak?','kasur'],['Hewan apa yang namanya dua huruf?','udang'],['Buah apa yang durhaka?','melon kundang']],
  tekateki: [['Aku punya kota tanpa rumah, hutan tanpa pohon, sungai tanpa air. Apa aku?','peta'],['Semakin banyak aku ada, semakin sedikit yang kamu lihat. Apa aku?','kegelapan']],
  tebakkalimat: [['Lengkapi: Bersatu kita teguh, bercerai kita...','runtuh'],['Lengkapi: Rajin pangkal...','pandai'],['Lengkapi: Hemat pangkal...','kaya']],
  kuismerdeka: [['Indonesia merdeka pada tanggal berapa? (format: 17 agustus 1945)','17 agustus 1945'],['Siapa pembaca teks proklamasi?','soekarno'],['Siapa penjahit bendera pusaka?','fatmawati']],
  tebakkpop: [['Girl group K-pop beranggotakan Jisoo, Jennie, Rosé, Lisa','blackpink'],['Boy group K-pop dengan lagu Dynamite','bts'],['Girl group dengan lagu What is Love','twice']],
  tebakjkt: [['JKT48 adalah sister group dari grup Jepang apa?','akb48'],['JKT48 berbasis di kota apa?','jakarta']],
  tebakml: [['Hero Mobile Legends yang dijuluki Blade of Despair, assassin berambut putih','gusion'],['Hero tank Mobile Legends yang bisa berubah jadi mobil','johnson'],['Hero mage Mobile Legends adik dari Lancelot','guinevere']],
  tebakkimia: [['Lambang kimia emas','au'],['Lambang kimia air terdiri dari H dan...','o'],['Lambang kimia besi','fe'],['Lambang kimia natrium','na']],
  tebaklogo: [['Logo buah tergigit, perusahaan teknologi Amerika','apple'],['Logo centang melengkung, brand sepatu','nike'],['Logo tiga garis, brand olahraga','adidas']],
  tebakgambar: [['🐱 + 🐟 = hewan apa yang makan ikan?','kucing'],['🌞 + 🌻 = bunga apa?','bunga matahari'],['🚗 + ⛽ = tempat isi bensin','spbu']],
  tebaklagu: [['Lagu anak: "Balonku ada lima, rupa-rupa..." judulnya?','balonku'],['Lagu wajib: "Indonesia tanah air beta" judulnya?','rayuan pulau kelapa'],['Lagu anak tentang bintang kecil di langit yang biru','bintang kecil']],
  tebaklirik: [['Lengkapi lirik lagu anak: "Pelangi pelangi alangkah..."','indahmu'],['Lengkapi: "Cicak cicak di..."','dinding'],['Lengkapi: "Naik naik ke puncak..."','gunung']],
  tebakbendera: [['🇮🇩 Bendera negara apa ini?','indonesia'],['🇯🇵 Bendera negara apa ini?','jepang'],['🇲🇾 Bendera negara apa ini?','malaysia'],['🇰🇷 Bendera negara apa ini?','korea selatan'],['🇸🇬 Bendera negara apa ini?','singapura']]
}
const family100 = [
  { soal: 'Sebutkan benda yang ada di dapur', jawaban: ['kompor','panci','wajan','pisau','sendok'] },
  { soal: 'Sebutkan hewan berkaki empat', jawaban: ['kucing','anjing','sapi','kambing','kuda'] },
  { soal: 'Sebutkan buah berwarna merah', jawaban: ['apel','semangka','stroberi','ceri','delima'] }
]
function gameHandler(key, connKey, token, field) {
  return async (m, { conn, usedPrefix }) => {
    conn[connKey] = conn[connKey] || {}
    const id = m.chat
    if (id in conn[connKey]) { conn.reply(m.chat, 'Masih ada soal belum terjawab di chat ini', conn[connKey][id][0]); throw false }
    const [soal, jawaban] = pick(games[key])
    const json = { soal, jawaban, nama: jawaban, judul: jawaban, answer: jawaban, lambang: jawaban, data: { jawaban } }
    const caption = `${soal}\n\n┌─⊷ *SOAL*\n▢ Timeout *100 detik*\n▢ Ketik ${usedPrefix}${token} untuk bantuan\n▢ Bonus: 10000 money\n▢ *Balas/REPLY soal ini untuk menjawab*\n└──────────────`
    conn[connKey][id] = [await conn.reply(m.chat, caption, m), json, 10000, setTimeout(() => {
      if (conn[connKey][id]) conn.reply(m.chat, `Waktu habis!\nJawabannya adalah *${jawaban}*`, conn[connKey][id][0])
      delete conn[connKey][id]
    }, 100000)]
  }
}
module.exports = { pick, jget, aiText, aiImageUrl, disabled, quotes, jokes, facts, truth, dare, games, family100, gameHandler }
