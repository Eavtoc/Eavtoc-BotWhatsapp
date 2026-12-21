const Module = require('module');
const origLoad = Module._load;
Module._load = function (request, parent, isMain) {
  const mod = origLoad.apply(this, arguments);
  if (!mod || mod.__smallPatched) return mod;
  if (request === 'qrcode-terminal' && mod.generate) {
    const origGenerate = mod.generate.bind(mod);
    mod.generate = (text, opts, cb) => {
      if (typeof opts === 'function') return origGenerate(text, { small: true }, opts);
      return origGenerate(text, { ...(opts || {}), small: true }, cb);
    };
    mod.__smallPatched = true;
  }
  if (request === 'qrcode' && mod.toString) {
    const origToString = mod.toString.bind(mod);
    mod.toString = (text, opts, cb) => {
      if (typeof opts === 'function') return origToString(text, { type: 'terminal', small: true }, opts);
      return origToString(text, { ...(opts || {}), small: true }, cb);
    };
    mod.__smallPatched = true;
  }
  return mod;
};
