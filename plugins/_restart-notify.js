const fs = require('fs');
let tries = 0;
let timer = setInterval(async () => {
  tries++;
  if (tries > 60 || !fs.existsSync('./.restart-notify')) { clearInterval(timer); return; }
  if (!global.conn || !global.conn.user) return;
  clearInterval(timer);
  let chat = fs.readFileSync('./.restart-notify', 'utf8').trim();
  fs.unlinkSync('./.restart-notify');
  try { await global.conn.sendMessage(chat, { text: 'Bot sudah selesai restart dan siap dipakai.' }); } catch (e) {}
}, 5000);
let handler = async () => {};
handler.all = handler;
module.exports = handler;
