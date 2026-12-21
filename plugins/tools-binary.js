let handler = async (m, { conn, text }) => {
    if (!text) return conn.reply(m.chat, 'Masukan Teksnya', m)
    let binary = [...Buffer.from(text, 'utf8')].map(b => b.toString(2).padStart(8, '0')).join(' ')
    conn.reply(m.chat, `Teks : ${text}\nBinary : ${binary}`, m)
}
handler.help = ['binary'].map(v => v + ' <teks>')
handler.tags = ['tools']
handler.command = /^(binary)$/i
module.exports = handler
