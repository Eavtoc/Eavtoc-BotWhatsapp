const Module = require('module');
const origLoad = Module._load;
Module._load = function (request, parent, isMain) {
  const mod = origLoad.apply(this, arguments);
  if (request === '@adiwajshing/baileys' && mod && !mod.PHONENUMBER_MCC) {
    mod.PHONENUMBER_MCC = { 62: 'ID' };
  }
  return mod;
};
