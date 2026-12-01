import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i += 1) {
    crc ^= buf[i];
    for (let j = 0; j < 8; j += 1) {
      crc = crc & 1 ? (crc >>> 1) ^ 0xedb88320 : crc >>> 1;
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y += 1) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const idat = zlib.deflateSync(raw);
  return Buffer.concat([
    sig,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', idat),
    makeChunk('IEND', Buffer.alloc(0))
  ]);
}

function drawIcon(size) {
  const buf = Buffer.alloc(size * size * 4);
  const margin = Math.round(size * 0.16);
  const sealSize = Math.round(size * 0.16);
  const sealX = size - margin - Math.round(size * 0.06) - sealSize;
  const sealY = margin + Math.round(size * 0.06);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      let [r, g, b] = [43, 76, 126];
      const inCard = x >= margin && x < size - margin && y >= margin && y < size - margin;
      if (inCard) [r, g, b] = [250, 248, 245];
      const inSeal = x >= sealX && x < sealX + sealSize && y >= sealY && y < sealY + sealSize;
      if (inSeal) [r, g, b] = [217, 78, 52];
      const inBar1 =
        x >= Math.round(size * 0.28) &&
        x < Math.round(size * 0.68) &&
        y >= Math.round(size * 0.42) &&
        y < Math.round(size * 0.48);
      const inBar2 =
        x >= Math.round(size * 0.45) &&
        x < Math.round(size * 0.52) &&
        y >= Math.round(size * 0.32) &&
        y < Math.round(size * 0.72);
      const inBar3 =
        x >= Math.round(size * 0.32) &&
        x < Math.round(size * 0.68) &&
        y >= Math.round(size * 0.62) &&
        y < Math.round(size * 0.68);
      if (inBar1 || inBar2 || inBar3) [r, g, b] = [24, 26, 31];
      const idx = (y * size + x) * 4;
      buf[idx] = r;
      buf[idx + 1] = g;
      buf[idx + 2] = b;
      buf[idx + 3] = 255;
    }
  }
  return encodePng(size, size, buf);
}

const outDir = path.resolve('public/icons');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'icon-192.png'), drawIcon(192));
fs.writeFileSync(path.join(outDir, 'icon-512.png'), drawIcon(512));
fs.writeFileSync(path.join(outDir, 'apple-touch-icon.png'), drawIcon(180));
console.log('Generated PWA PNG icons successfully.');
