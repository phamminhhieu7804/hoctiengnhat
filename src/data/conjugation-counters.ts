import type { CounterExceptionItem } from './conjugation';

export const COUNTER_TRAP_DRILLS: readonly CounterExceptionItem[] = [
  {
    id: 'c-4h',
    category: 'time',
    prompt: '4時',
    kana: 'よじ',
    meaningVi: '4 giờ',
    trapNote: 'Không đọc よんじ'
  },
  {
    id: 'c-7h',
    category: 'time',
    prompt: '7時',
    kana: 'しちじ',
    meaningVi: '7 giờ',
    trapNote: 'Đọc là しちじ'
  },
  {
    id: 'c-9h',
    category: 'time',
    prompt: '9時',
    kana: 'くじ',
    meaningVi: '9 giờ',
    trapNote: 'Không đọc きゅうじ'
  },
  {
    id: 'c-10m',
    category: 'time',
    prompt: '10分',
    kana: 'じゅっぷん',
    meaningVi: '10 phút',
    trapNote: 'Hoặc じっぷん (1,3,4,6,8,10 dùng ぷん)'
  },
  {
    id: 'c-4d',
    category: 'day-of-month',
    prompt: '4日',
    kana: 'よっか',
    meaningVi: 'ngày mồng 4 / 4 ngày',
    trapNote: 'Phân biệt với 8日 (ようか)'
  },
  {
    id: 'c-8d',
    category: 'day-of-month',
    prompt: '8日',
    kana: 'ようか',
    meaningVi: 'ngày mồng 8 / 8 ngày',
    trapNote: 'Có trường âm う, không có っ nhỏ'
  },
  {
    id: 'c-20d',
    category: 'day-of-month',
    prompt: '20日',
    kana: 'はつか',
    meaningVi: 'ngày 20 / 20 ngày',
    trapNote: 'Ngoại lệ hoàn toàn'
  },
  {
    id: 'c-20y',
    category: 'people-things',
    prompt: '20歳',
    kana: 'はたち',
    meaningVi: '20 tuổi',
    trapNote: 'Không đọc にじゅっさい'
  },
  {
    id: 'c-4p',
    category: 'people-things',
    prompt: '4人',
    kana: 'よにん',
    meaningVi: '4 người',
    trapNote: 'Không đọc よんにん hay しにん'
  },
  {
    id: 'c-3f',
    category: 'floor',
    prompt: '3階',
    kana: 'さんがい',
    meaningVi: 'tầng 3',
    trapNote: 'Biến âm がい (cũng như 何階 なんがい)'
  },
  {
    id: 'c-300',
    category: 'hundreds-thousands',
    prompt: '300円',
    kana: 'さんびゃくえん',
    meaningVi: '300 yên',
    trapNote: 'Biến âm びゃく'
  },
  {
    id: 'c-600',
    category: 'hundreds-thousands',
    prompt: '600円',
    kana: 'ろっぴゃくえん',
    meaningVi: '600 yên',
    trapNote: 'Biến âm っぴゃく'
  },
  {
    id: 'c-800',
    category: 'hundreds-thousands',
    prompt: '800円',
    kana: 'はっぴゃくえん',
    meaningVi: '800 yên',
    trapNote: 'Biến âm っぴゃく'
  },
  {
    id: 'c-3000',
    category: 'hundreds-thousands',
    prompt: '3000円',
    kana: 'さんぜんえん',
    meaningVi: '3000 yên',
    trapNote: 'Biến âm ぜん'
  },
  {
    id: 'c-8000',
    category: 'hundreds-thousands',
    prompt: '8000円',
    kana: 'はっせんえん',
    meaningVi: '8000 yên',
    trapNote: 'Biến âm っせん'
  }
];
