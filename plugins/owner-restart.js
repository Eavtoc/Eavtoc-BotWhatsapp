let handler = async (m) => {
  await m.reply('Update dan restart bot, tunggu sebentar...');
  setTimeout(() => process.exit(0), 1000);
};
handler.help = ['restart'];
handler.tags = ['owner'];
handler.command = /^(srvrestart|restart)$/i;
handler.rowner = true;
module.exports = handler;
