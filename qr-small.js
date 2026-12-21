const Module = require('module');
const origLoad = Module._load;
Module._load = function (request, parent, isMain) {
  const mod = origLoad.apply(this, arguments);
  if (request === 'qrcode-terminal' && mod && !mod.__smallPatched) {
    const origGenerate = mod.generate.bind(mod);
    mod.generate = (text, opts, cb) => {
      if (typeof opts === 'function') return origGenerate(text, { small: true }, opts);
      return origGenerate(text, { ...(opts || {}), small: true }, cb);
    };
    mod.__smallPatched = true;
  }
  return mod;
};
