/**
 * Figma Plugin API script — Washi & Sumi Mobile UI Builder (390x844)
 * Can be executed via Figma MCP `use_figma` or Figma Scripter plugin once quota is available.
 * Target file: https://www.figma.com/design/sxdqgjmNZvOVGtEwZLBVZ3
 */
function hexToRgb(hex) {
  const c = hex.replace('#', '');
  return {
    r: parseInt(c.slice(0, 2), 16) / 255,
    g: parseInt(c.slice(2, 4), 16) / 255,
    b: parseInt(c.slice(4, 6), 16) / 255
  };
}

await Promise.all([
  figma.loadFontAsync({ family: 'Plus Jakarta Sans', style: 'Regular' }),
  figma.loadFontAsync({ family: 'Plus Jakarta Sans', style: 'SemiBold' }),
  figma.loadFontAsync({ family: 'Plus Jakarta Sans', style: 'Bold' }),
  figma.loadFontAsync({ family: 'Noto Sans JP', style: 'Bold' }),
  figma.loadFontAsync({ family: 'Noto Sans JP', style: 'Medium' })
]);

const screens = [
  {
    name: '01 - Home / Lộ trình 13 Bài',
    title: 'Minna N5 • Lộ trình 13 Bài',
    subtitle: 'Ôn tập SRS hôm nay: 18 từ đến hạn'
  },
  {
    name: '02 - Chi tiết Bài học',
    title: 'Bài 4 • Thời gian & Giờ giấc',
    subtitle: '48 từ • 5 nhóm (10 từ) • Tổng hợp cả bài'
  },
  {
    name: '03 - Flashcard (Mặt trước)',
    title: 'Nhóm 1/5 • Tiến độ 4/10 (0 lỗi)',
    subtitle: '起きます (Toggle Kanji: BẬT) + Ô nhập tiếng Việt'
  },
  {
    name: '04 - Flashcard (Mặt sau Hiragana)',
    title: 'おきます — dậy, thức dậy',
    subtitle: 'Sai 1 từ -> Reset 0/10 học lại toàn bộ'
  },
  {
    name: '05 - Luyện Kanji (On/Kun/Hán Việt)',
    title: '起 — KHỞI • On: キ • Kun: お.きる',
    subtitle: 'Thẻ chữ Hán & Bài kiểm tra 3 âm đọc'
  },
  {
    name: '06 - Dịch 195 Câu Ngữ pháp',
    title: 'Bài 4 • Câu 3/15 • N(thời gian) に V',
    subtitle: 'Ô nhập tiếng Nhật + Romaji→Kana + Chấm bài'
  },
  {
    name: '07 - Thống kê SRS & Cài đặt PWA',
    title: 'Nhớ lâu SRS & Cài đặt PWA',
    subtitle: 'Lịch 1-3-7-14-30 ngày • Sao lưu JSON'
  }
];

const created = [];
screens.forEach((screen, idx) => {
  const frame = figma.createAutoLayout('VERTICAL', {
    name: screen.name,
    paddingTop: 24,
    paddingBottom: 24,
    paddingLeft: 20,
    paddingRight: 20,
    itemSpacing: 16
  });
  frame.resize(390, 844);
  frame.layoutSizingHorizontal = 'FIXED';
  frame.layoutSizingVertical = 'FIXED';
  frame.x = idx * 430;
  frame.y = 0;
  frame.fills = [{ type: 'SOLID', color: hexToRgb('#FAF8F5') }];
  frame.cornerRadius = 32;

  const h1 = figma.createText();
  h1.fontName = { family: 'Plus Jakarta Sans', style: 'Bold' };
  h1.fontSize = 20;
  h1.characters = screen.title;
  h1.fills = [{ type: 'SOLID', color: hexToRgb('#181A1F') }];
  frame.appendChild(h1);

  const sub = figma.createText();
  sub.fontName = { family: 'Plus Jakarta Sans', style: 'Regular' };
  sub.fontSize = 14;
  sub.characters = screen.subtitle;
  sub.fills = [{ type: 'SOLID', color: hexToRgb('#68707D') }];
  frame.appendChild(sub);

  created.push(frame.id);
});

return { createdFrameIds: created };
