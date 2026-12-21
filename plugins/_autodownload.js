// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const {jget}=require('../lib/free');
let handler=m=>m;
handler.before=async(m,{conn})=>{try{if(!m.text||m.fromMe||/^[.!/#]/.test(m.text.trim()))return;let u=(m.text.match(/https?:\/\/\S*(?:tiktok|douyin)\.com\/\S*/i)||[])[0];if(!u)return;let j=await jget('https://www.tikwm.com/api/?url='+encodeURIComponent(u)).catch(()=>null);if(j&&j.code===0&&(j.data.hdplay||j.data.play))await conn.sendFile(m.chat,(j.data.hdplay||j.data.play),null,j.data.title||'',m)}catch(e){}};

module.exports=handler;
