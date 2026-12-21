const fs = require('fs');
let tries = 0;
let timer = setInterval(async () => {
  tries++;
  if (tries > 120 || !fs.existsSync('./.restart-notify')) { clearInterval(timer); return; }
  if (!global.conn || !global.conn.user) return;
  let chat = fs.readFileSync('./.restart-notify', 'utf8').trim();
  let targets = [chat, (global.numberowner || '6285174137427') + '@s.whatsapp.net'];
  for (let t of targets) {
    try { await global.conn.sendMessage(t, { text: 'Bot sudah selesai restart dan siap dipakai.' }); fs.unlinkSync('./.restart-notify'); clearInterval(timer); return; } catch (e) { console.log('restart notify gagal', t, e.message); }
  }
}, 5000);
let handler = async () => {};
handler.all = handler;
module.exports = handler;
