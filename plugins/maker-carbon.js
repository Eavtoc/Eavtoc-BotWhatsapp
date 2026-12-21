// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const sharp=require('sharp');
let handler=async(m,{conn,text,usedPrefix,command})=>{text=text||(m.quoted&&m.quoted.text)||'';if(!text)throw `Contoh: ${usedPrefix+command} halo`;let esc=text.slice(0,200).replace(/&/g,'&amp;').replace(/</g,'&lt;');let words=esc.split(' '),lines=[],cur='';for(let w of words){if((cur+' '+w).length>24){lines.push(cur);cur=w}else cur=cur?cur+' '+w:w}lines.push(cur);let svg=`<svg width="800" height="800" xmlns="http://www.w3.org/2000/svg"><rect width="800" height="800" fill="#1e1e2e"/>${lines.map((l,i)=>`<text x="400" y="${400-(lines.length-1)*35+i*70}" font-size="56" font-family="sans-serif" font-weight="bold" fill="#a6e3a1" text-anchor="middle">${l}</text>`).join('')}</svg>`;let buf=await sharp(Buffer.from(svg)).png().toBuffer();await conn.sendFile(m.chat,buf,'maker.png','',m)};
handler.help = ['carbon'];
handler.tags = ['maker'];
handler.command = /^(carbon|carbonara)$/i;
handler.limit = true;
module.exports=handler;
