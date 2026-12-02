import { GRAMMAR_BY_LESSON } from '../grammar';
import { buildStandardSteps, defineGuide } from './guides-helper';

export const GUIDES_22_23 = [
  defineGuide(22, 'stage-2', {
    title: 'Bài 22: Mệnh đề định ngữ bổ nghĩa cho Danh từ',
    topic: 'これは わたしが とった しゃしんです',
    themeFocus:
      'Biến cả câu (Thể thông thường) đứng TRƯỚC Danh từ, trợ từ が trong mệnh đề định ngữ, Vる時間',
    estimatedHoursLabel: '5.5 giờ',
    recommendedSessions: '4–5 buổi (~75 phút) hoặc tùy chỉnh',
    estimatedMinutes: 330,
    stepGuides: buildStandardSteps(
      'Học động từ mặc/đeo phụ kiện (着ます, はきます, かぶります, かけます) và nhà ở.',
      'Chủ ngữ bên trong mệnh đề bổ ngữ chuyển は -> が; N/な trước danh từ giữ の/な thay vì だ.',
      'Luyện tìm thuê căn hộ có các điều kiện mong muốn và nhận diện người qua trang phục.',
      'Làm Đề 22.1 & 22.2, luyện dịch xuôi từ Danh từ trung tâm rồi lùi về mệnh đề đứng trước.'
    ),
    grammarPoints: GRAMMAR_BY_LESSON[22],
    trapNotes: [
      {
        id: 'trap-22-wear',
        lessonId: 22,
        category: 'exception',
        title: '5 động từ "mặc / đội / đi / đeo" dễ nhầm + Bẫy trợ từ が',
        detailVi:
          '1) Thân trên: 着ます(áo); 2) Thân dưới: はきます(quần, giày); 3) Đầu: かぶります(mũ); 4) Kính: かけます(めがね); 5) Phụ kiện: します(cà vạt). Trong mệnh đề bổ ngữ phải thay は bằng が!',
        wrongExample: 'わたしは 買った 本 / めがねを 着ます',
        rightExample: 'わたしが 買った 本 / めがねを かけます'
      }
    ],
    dialogue: {
      titleVi: 'Tìm thuê căn hộ (どんな アパートが いいですか)',
      contextVi: 'Anh Miller đến văn phòng bất động sản tìm nhà gần ga.',
      lines: [
        {
          speaker: '不動産屋',
          ja: 'どんなお部屋をお探しですか。',
          vi: 'Anh đang tìm phòng như thế nào ạ?'
        },
        {
          speaker: 'ミラー',
          ja: '家賃が高すぎなくて、駅から近い部屋がいいです。',
          vi: 'Phòng có tiền thuê không quá đắt và gần ga là tốt ạ.'
        }
      ]
    },
    cultureTopicTitle: 'Phân biệt trang phục 着ます / はきます / かぶります / かけます',
    cultureItems: [
      {
        termJa: '和室（わしつ）・押入れ（おしいれ）・布団',
        reading: 'わしつ・おしいれ',
        meaningVi: 'Phòng kiểu Nhật trải chiếu Tatami, tủ âm tường và đệm Futon'
      }
    ],
    coreKanjiChars: ['眼', '鏡', '帽', '弁', '当', '都', '探', '賃', '和', '布', '団']
  }),
  defineGuide(23, 'stage-2', {
    title: 'Bài 23: Mệnh đề thời gian とき & Điều kiện tự nhiên と',
    topic: 'こまった とき、どう しますか',
    themeFocus:
      'Mệnh đề nối とき (khi...), phân biệt Vる とき vs Vた とき, điều kiện tất yếu Vると',
    estimatedHoursLabel: '5.0 giờ',
    recommendedSessions: '4 buổi (~75 phút) hoặc tùy chỉnh',
    estimatedMinutes: 300,
    stepGuides: buildStandardSteps(
      'Học động từ vận hành máy móc (chỉnh nút, vặn núm, hỏng hóc) và chỉ đường giao thông.',
      'Phân biệt cặp kinh điển Vる とき (trước khi) vs Vた とき (sau khi), và dùng と cho kết quả tất yếu.',
      'Luyện chỉ đường đến thư viện hoặc hiệu sách từ ngã tư, cây cầu.',
      'Làm Đề 23.1 & 23.2, chú ý Vế sau của と KHÔNG bao giờ dùng mệnh lệnh/ý chí.'
    ),
    grammarPoints: GRAMMAR_BY_LESSON[23],
    trapNotes: [
      {
        id: 'trap-23-to',
        lessonId: 23,
        category: 'particle',
        title: 'Bẫy dùng câu rủ rê/yêu cầu ở vế sau của ～と',
        detailVi:
          'Mệnh đề sau ～と luôn là sự việc khách quan/tất yếu. Không dùng ください, ましょう, たい ở vế sau của と (phải dùng たら ở Bài 25 nếu muốn yêu cầu).',
        wrongExample: '駅へ 着くと、電話して ください。',
        rightExample: 'まっすぐ 行くと、右に 駅が あります。'
      }
    ],
    dialogue: {
      titleVi: 'Thư viện ở đâu vậy ạ? (図書館は どこですか)',
      contextVi: 'Người đi đường hỏi thăm bác bảo vệ đường đến thư viện thành phố.',
      lines: [
        {
          speaker: '女の人',
          ja: 'すみません、図書館へ行きたいんですが、どう行きますか。',
          vi: 'Xin lỗi, tôi muốn đến thư viện thì đi thế nào ạ?'
        },
        {
          speaker: '係の人',
          ja: 'あの交差点を左へ曲がって、橋を渡ると、右にあります。',
          vi: 'Rẽ trái ở ngã tư kia, qua cầu là thấy ở bên phải.'
        }
      ]
    },
    cultureTopicTitle: 'Biển báo & Từ vựng chỉ đường đô thị Nhật',
    cultureItems: [
      {
        termJa: '交差点・橋・角・駐車場・お釣り',
        reading: 'こうさてん・はし・かど',
        meaningVi: 'Ngã tư, cây cầu, góc đường, bãi đỗ xe, tiền thừa'
      }
    ],
    coreKanjiChars: ['触', '渡', '橋', '寂', '湯', '故', '障', '道', '差', '点', '角', '駐', '建']
  })
];
