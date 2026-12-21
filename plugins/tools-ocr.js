let ocrapi = require("ocr-space-api-wrapper")
let uploadImage = require('../lib/uploadImage')

let handler = async (m, { conn, text }) => {
    let q = m.quoted ? m.quoted : m
    let mime = (q.msg || q).mimetype || ''
    if (!mime) throw `balas gambar dengan perintah .ocr`
    if (!/image\/(jpe?g|png)/.test(mime)) throw `_*jenis ${mime} tidak didukung!*_`
    let img = await q.download()
    let url = await uploadImage(img)
    let hasil = await ocrapi.ocrSpace(url)
    let teks = hasil && hasil.ParsedResults && hasil.ParsedResults[0] ? hasil.ParsedResults[0].ParsedText : ''
    await m.reply(teks && teks.trim() ? teks : 'Tidak ada teks terbaca di gambar itu.')
}

handler.help = ['ocr', 'totext']
handler.tags = ['tools']
handler.command = /^(ocr|totext)$/i
handler.limit = true

module.exports = handler
