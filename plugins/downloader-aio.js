// Versi gratis tanpa API key (ditulis ulang dari plugin BotCahx)
const routes=[[/tiktok\.com|douyin\.com/i,'./downloader-tiktok'],[/instagram\.com/i,'./downloader-ig'],[/facebook\.com|fb\.watch/i,'./downloader-fb'],[/threads\.(com|net)/i,'./downloader-threads'],[/(twitter|x)\.com/i,'./downloader-twitter'],[/pinterest\.|pin\.it/i,'./downloader-pindl'],[/likee\.video/i,'./downloader-likee'],[/snackvideo\.com|sck\.io/i,'./downloader-snackvideo'],[/videy\.co/i,'./downloader-videy'],[/mediafire\.com/i,'./downloader-mediafire'],[/drive\.google\.com/i,'./downloader-gdrive']];
let handler=async(m,ctx)=>{if(!ctx.text)throw `Masukkan URL-nya!\n${ctx.usedPrefix+ctx.command} https://...`;let route=routes.find(([re])=>re.test(ctx.text));if(!route)throw 'Link itu belum didukung. Yang didukung: TikTok, Instagram, Facebook, Threads, Twitter/X, Pinterest, Likee, SnackVideo, Videy, MediaFire, Google Drive.';return require(route[1])(m,ctx)};
handler.help=handler.command=['dl','alldl','aiodl','aio'];
handler.tags=['downloader'];handler.limit=true;
module.exports=handler;
