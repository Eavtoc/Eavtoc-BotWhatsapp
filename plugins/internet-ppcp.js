// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
let handler=async(m,{conn})=>{let n=Math.floor(Math.random()*1000);await conn.sendFile(m.chat,'https://picsum.photos/seed/cp'+n+'/512/512','pp1.jpg','PP couple 1',m);await conn.sendFile(m.chat,'https://picsum.photos/seed/cp'+(n+1)+'/512/512','pp2.jpg','PP couple 2',m)};
handler.help = ['ppcp'];
handler.tags = ['internet'];
handler.command = /^ppcp$/i;
module.exports=handler;
