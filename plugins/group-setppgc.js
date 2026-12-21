const { S_WHATSAPP_NET } = require('@adiwajshing/baileys');
const sharp = require('sharp');

let handler = async (m, { conn }) => {
   try {
    var image = m.quoted ? m.quoted : m
    var mime = (image.msg || image).mimetype || ''
    var media = await image.download()
    const group = m.chat;
    var { img } = await generateProfilePicture(media);
    await conn.query({
        tag: 'iq',
        attrs: {
            target: group,
            to: S_WHATSAPP_NET,
            type: 'set',
            xmlns: 'w:profile:picture'
        },
        content: [
            {
                tag: 'picture',
                attrs: { type: 'image' },
                content: img
            }
        ]
    });
    m.reply(`Update Profile Group ✅`)
   } catch (e) {
   await m.reply('*[ERROR]* Reply gambar untuk mengganti profile group!')
  }
};

handler.help = ['setppgc']
handler.tags = ['group']
handler.command = /^(setppgc|setppgrup|setppgroup)$/i

handler.group = true
handler.admin = true
handler.botAdmin = true
module.exports = handler

async function generateProfilePicture(buffer) {
    const meta = await sharp(buffer).metadata();
    const img = await sharp(buffer).resize(meta.width > meta.height ? { width: 720 } : { height: 720 }).jpeg().toBuffer();
    return { img };
}
