// Upload gratis tanpa API key: litterbox (1 jam) -> tmpfiles -> catbox
const fetch = require('node-fetch');
const FormData = require('form-data');
const { fromBuffer } = require('file-type');

async function litterbox(buffer, ext) {
  const form = new FormData();
  form.append('reqtype', 'fileupload');
  form.append('time', '1h');
  form.append('fileToUpload', buffer, 'file.' + ext);
  const res = await fetch('https://litterbox.catbox.moe/resources/internals/api.php', { method: 'POST', body: form, timeout: 30000 });
  const text = (await res.text()).trim();
  if (!/^https?:\/\//.test(text)) throw new Error('litterbox gagal');
  return text;
}

async function tmpfiles(buffer, ext) {
  const form = new FormData();
  form.append('file', buffer, 'file.' + ext);
  const res = await fetch('https://tmpfiles.org/api/v1/upload', { method: 'POST', body: form, timeout: 30000 });
  const json = await res.json();
  if (!json.data || !json.data.url) throw new Error('tmpfiles gagal');
  return json.data.url.replace('tmpfiles.org/', 'tmpfiles.org/dl/');
}

async function catbox(buffer, ext) {
  const form = new FormData();
  form.append('reqtype', 'fileupload');
  form.append('fileToUpload', buffer, 'file.' + ext);
  const res = await fetch('https://catbox.moe/user/api.php', { method: 'POST', body: form, timeout: 30000 });
  const text = (await res.text()).trim();
  if (!/^https?:\/\//.test(text)) throw new Error('catbox gagal');
  return text;
}

module.exports = async function (buffer) {
  const type = await fromBuffer(buffer).catch(() => null);
  const ext = (type && type.ext) || 'bin';
  let err;
  for (const upload of [litterbox, tmpfiles, catbox]) {
    try { return await upload(buffer, ext); } catch (e) { err = e; }
  }
  throw err || new Error('Upload gagal');
};
