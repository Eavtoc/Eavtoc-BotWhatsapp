let handler = async (m) => {
  await m.reply(`sender: ${m.sender}\nchat: ${m.chat}\nremoteJidAlt: ${m.key && m.key.remoteJidAlt}\nparticipantAlt: ${m.key && m.key.participantAlt}\nfromMe: ${m.fromMe}`);
};
handler.help = ['myid'];
handler.tags = ['info'];
handler.command = /^myid$/i;
module.exports = handler;
