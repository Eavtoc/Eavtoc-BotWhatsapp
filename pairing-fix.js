const Module = require('module');
const origLoad = Module._load;
Module._load = function (request, parent, isMain) {
  const mod = origLoad.apply(this, arguments);
  if (request === '@adiwajshing/baileys' && mod && !mod.PHONENUMBER_MCC) {
    return new Proxy(mod, {
      get(target, prop) {
        if (prop === 'PHONENUMBER_MCC') return { 62: 'ID' };
        return target[prop];
      }
    });
  }
  return mod;
};
