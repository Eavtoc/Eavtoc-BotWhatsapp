// Vision gratis tanpa API key: OVHcloud AI Endpoints (Qwen2.5-VL-72B-Instruct)
const sharp = require('sharp');
async function aiVision(img, prompt) {
  const small = await sharp(img).resize({ width: 512, height: 512, fit: 'inside' }).jpeg({ quality: 75 }).toBuffer();
  let r;
  for (let i = 0; i < 4; i++) {
    r = await fetch('https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: 'Qwen2.5-VL-72B-Instruct', messages: [{ role: 'user', content: [
      { type: 'text', text: prompt },
      { type: 'image_url', image_url: { url: 'data:image/jpeg;base64,' + small.toString('base64') } }
    ] }] })
    });
    if (r.status !== 429) break;
    await new Promise(res => setTimeout(res, 20000));
  }
  if (!r.ok) throw new Error('vision HTTP ' + r.status);
  const j = await r.json();
  const out = j.choices?.[0]?.message?.content;
  if (!out) throw new Error('vision kosong');
  return out.trim();
}
module.exports = { aiVision };
