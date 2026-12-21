const sharp = require('sharp');
const fetch = require('node-fetch');

async function toBuffer(src) {
    if (Buffer.isBuffer(src)) return src;
    if (/^https?:\/\//.test(src)) return Buffer.from(await (await fetch(src)).arrayBuffer());
    return src;
}

// Fungsi untuk menggambar papan permainan dengan pemain (sharp lokal, gratis)
async function drawBoard(boardImageURL, user1 = null, user2 = null, user3 = null, user4 = null, stabil_x, stabil_y) {
    try {
        const boardBuf = await toBuffer(boardImageURL);
        const playerPositions = [user1, user2, user3, user4].filter(pos => pos !== null && pos >= 1 && pos <= 100);
        const playerImageURLs = [
            "https://telegra.ph/file/30f92f923fb0484f0e4e0.png",
            "https://telegra.ph/file/6e07b5f30b24baedc7822.png",
            "https://telegra.ph/file/34f47137df0dc9aa9c15a.png",
            "https://telegra.ph/file/860b5df98963a1f14a91c.png"
        ];
        const composites = [];
        for (let i = 0; i < playerPositions.length; i++) {
            const position = playerPositions[i];
            const row = Math.floor((position - 1) / 10);
            const col = (row % 2 === 0) ? (position - 1) % 10 : 9 - (position - 1) % 10;
            const x = col * 60 + stabil_x;
            const y = (9 - row) * 60 + stabil_y;
            const playerBuf = await sharp(await toBuffer(playerImageURLs[i])).resize(50, 50).png().toBuffer();
            composites.push({ input: playerBuf, left: Math.max(0, Math.round(x - 4)), top: Math.max(0, Math.round(y - 4)) });
        }
        return await sharp(boardBuf).composite(composites).png().toBuffer();
    } catch (error) {
        console.error('An error occurred:', error);
        return null;
    }
}

module.exports = { drawBoard }
