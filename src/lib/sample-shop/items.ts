/**
 * 견본 상점의 내용. 연결하기 전에는 이 파일을 고치면 화면이 바뀌고, `pnpm seed:catalog` 가 그대로 DB 로 옮긴다.
 * 사진은 `public/sample/` 에 두고 확장자까지 적는다. 카테고리와 상품의 `id` 는 주소로도 쓰므로 영문 소문자, 숫자, 하이픈만 쓴다.
 * 상품 사진의 바탕색은 화면의 `--sage`(globals.css)와 같다. 다른 바탕의 사진을 써도 되지만 한 가지로 맞추면 정돈돼 보인다.
 */
type Option = { name: string; values: string[] };
export type SampleItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  /** 첫 장은 옷만 나온 사진, 두 번째 장은 입은 사진(목록에서 마우스를 올리면 나온다). */
  images: string[];
  /** 옵션마다 값을 모두 곱해 SKU 를 만든다. 비우면 옵션 없는 상품 하나다. */
  options?: Option[];
  /** 품절로 보일 옵션 조합. 값을 `/` 로 잇는다. */
  soldOut?: string[];
  /** 옵션 값에 붙이는 색과 사진. */
  swatches?: { value: string; color?: string; image?: string }[];
  scenes?: { image: string; title: string; text: string }[];
  /** 모델 키와 입은 치수. */
  fit?: string;
  /** 비침·두께처럼 다섯 칸(0~4)으로 보여 주는 옷감 정보. */
  feel?: { name: string; low: string; high: string; level: number }[];
  facts?: [name: string, value: string][];
  table?: { title: string; columns: string[]; rows: string[][] };
};

/** 견본 사진의 크기. 여기 없는 파일은 4:5 상품 사진(1000×1250)으로 본다. */
export const pictureSizes: Record<string, [width: number, height: number]> = {
  "look-01.webp": [1086, 1448],
  "look-02.webp": [1024, 1536],
  "look-03.webp": [1122, 1402],
  "look-04.webp": [1122, 1402],
  "look-05.webp": [1122, 1402],
  "look-06.webp": [1086, 1448],
  "look-07.webp": [1086, 1448],
  "look-08.webp": [1122, 1402],
  "look-09.webp": [1024, 1536],
  "look-10.webp": [1122, 1402],
  "look-11.webp": [1086, 1448],
  "look-12.webp": [1200, 900],
  "banner-bench.webp": [1800, 772],
  "trench-detail.webp": [1050, 700],
  "jacket-detail.webp": [1050, 700],
  "coat-detail.webp": [1050, 700],
  "cardigan-detail.webp": [1050, 700],
  "shirt-detail.webp": [1050, 700],
  "boat-detail.webp": [1050, 700],
  "blouse-detail.webp": [1050, 700],
  "chino-detail.webp": [1050, 700],
  "denim-detail.webp": [1050, 700],
  "skirt-detail.webp": [1050, 700],
  "slacks-detail.webp": [1050, 700],
  "shirt-dress-detail.webp": [1050, 700],
  "knit-dress-detail.webp": [1050, 700],
  "scarf-detail.webp": [1050, 700],
};

export const categories = [
  { id: "outer", name: "아우터", image: "jacket.webp" },
  { id: "top", name: "상의", image: "cardigan.webp" },
  { id: "bottom", name: "하의", image: "chino.webp" },
  { id: "dress", name: "원피스", image: "shirt-dress.webp" },
  { id: "goods", name: "가방·신발", image: "bag.webp" },
];

export const items: SampleItem[] = [
  {
    id: "trench",
    name: "워시드 트렌치",
    category: "outer",
    price: 189000,
    description:
      "한 번 씻어 힘을 뺀 면 트렌치예요. 단추를 숨겨 앞이 조용하고, 허리끈은 뒤로 묶어 두기 좋아요.",
    images: ["trench.webp", "trench-worn.webp"],
    options: [
      { name: "색", values: ["카키 세이지"] },
      { name: "치수", values: ["1", "2", "3"] },
    ],
    swatches: [
      { value: "카키 세이지", color: "#88896f", image: "trench.webp" },
    ],
    scenes: [
      {
        image: "trench-detail.webp",
        title: "씻어서 부드러운 면 트윌",
        text: "처음부터 오래 입은 것처럼 결이 풀려 있어요.",
      },
    ],
    fit: "모델 키 168cm, 1 치수를 입었어요.",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 0 },
      { name: "두께", low: "얇음", high: "도톰함", level: 2 },
      { name: "신축", low: "없음", high: "좋음", level: 0 },
    ],
    facts: [
      ["겉감", "면 100% (견본)"],
      ["안감", "몸판 없음, 소매 안감 있음"],
      ["세탁", "드라이클리닝"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["치수", "총장", "가슴 단면", "어깨", "소매"],
      rows: [
        ["1", "104", "58", "45", "60"],
        ["2", "106", "61", "46.5", "61"],
        ["3", "108", "64", "48", "62"],
      ],
    },
  },
  {
    id: "cardigan",
    name: "둥근 넥 램스울 가디건",
    category: "top",
    price: 98000,
    description:
      "단추를 다 채우면 스웨터처럼 입는 가디건이에요. 작은 자개 단추 여섯 개를 달았어요.",
    images: ["cardigan.webp", "cardigan-worn.webp", "cardigan-2.webp"],
    options: [
      { name: "색", values: ["세이지", "먹색"] },
      { name: "치수", values: ["1", "2", "3"] },
    ],
    swatches: [
      { value: "세이지", color: "#8b9883", image: "cardigan.webp" },
      { value: "먹색", color: "#414342", image: "cardigan-2.webp" },
    ],
    scenes: [
      {
        image: "cardigan-detail.webp",
        title: "보풀이 순한 램스울",
        text: "맨살에 닿아도 덜 까슬한 실이에요.",
      },
    ],
    fit: "모델 키 168cm, 1 치수를 입었어요.",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 1 },
      { name: "두께", low: "얇음", high: "도톰함", level: 3 },
      { name: "신축", low: "없음", high: "좋음", level: 3 },
    ],
    facts: [
      ["소재", "울 80%, 나일론 20% (견본)"],
      ["세탁", "찬물 손세탁, 그늘에서 말리기"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["치수", "총장", "가슴 단면", "어깨", "소매"],
      rows: [
        ["1", "58", "52", "48", "55"],
        ["2", "60", "55", "49.5", "56"],
        ["3", "62", "58", "51", "57"],
      ],
    },
  },
  {
    id: "stripe",
    name: "가는 줄 보트넥 티",
    category: "top",
    price: 48000,
    description:
      "가는 먹색 줄이 고르게 지나가는 긴팔 티예요. 목이 넓지 않아 한 장만 입기 좋아요.",
    images: ["stripe.webp", "stripe-worn.webp"],
    options: [
      { name: "색", values: ["생지 줄무늬"] },
      { name: "치수", values: ["1", "2", "3"] },
    ],
    swatches: [
      { value: "생지 줄무늬", color: "#e2dcd0", image: "stripe.webp" },
    ],
    fit: "모델 키 168cm, 1 치수를 입었어요.",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 1 },
      { name: "두께", low: "얇음", high: "도톰함", level: 2 },
      { name: "신축", low: "없음", high: "좋음", level: 2 },
    ],
    facts: [
      ["소재", "면 100% (견본)"],
      ["세탁", "세탁기 가능, 뒤집어 빨기"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["치수", "총장", "가슴 단면", "어깨", "소매"],
      rows: [
        ["1", "60", "51", "46", "54"],
        ["2", "62", "54", "47.5", "55"],
        ["3", "64", "57", "49", "56"],
      ],
    },
  },
  {
    id: "denim",
    name: "스트레이트 데님",
    category: "bottom",
    price: 94000,
    description:
      "물을 여러 번 뺀 옅은 청바지예요. 통이 곧아 로퍼에도 운동화에도 맞아요.",
    images: ["denim.webp", "denim-worn.webp"],
    options: [
      { name: "색", values: ["옅은 청색"] },
      { name: "치수", values: ["1", "2", "3"] },
    ],
    swatches: [{ value: "옅은 청색", color: "#82919d", image: "denim.webp" }],
    scenes: [
      {
        image: "denim-detail.webp",
        title: "물 빠진 코튼 데님",
        text: "늘어나지 않는 원단이라 입을수록 몸에 맞아요.",
      },
    ],
    fit: "모델 키 168cm, 1 치수를 입었어요.",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 0 },
      { name: "두께", low: "얇음", high: "도톰함", level: 3 },
      { name: "신축", low: "없음", high: "좋음", level: 0 },
    ],
    facts: [
      ["소재", "면 100% (견본)"],
      ["세탁", "뒤집어서 찬물 세탁"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["치수", "총장", "허리 단면", "허벅지 단면", "밑단 단면"],
      rows: [
        ["1", "98", "33.5", "29", "20"],
        ["2", "100", "36", "30.5", "21"],
        ["3", "102", "38.5", "32", "22"],
      ],
    },
  },
  {
    id: "jacket",
    name: "네 단추 워크 재킷",
    category: "outer",
    price: 128000,
    description:
      "엉덩이를 살짝 덮는 네모난 재킷이에요. 큰 주머니 두 개에 휴대폰과 장갑이 넉넉히 들어가요.",
    images: ["jacket.webp", "jacket-worn.webp", "jacket-2.webp"],
    options: [
      { name: "색", values: ["먹색", "생지"] },
      { name: "치수", values: ["1", "2", "3"] },
    ],
    soldOut: ["생지/3"],
    swatches: [
      { value: "먹색", color: "#3f3e3f", image: "jacket.webp" },
      { value: "생지", color: "#d5ccbb", image: "jacket-2.webp" },
    ],
    scenes: [
      {
        image: "jacket-detail.webp",
        title: "탄탄한 면 트윌",
        text: "단추를 풀면 셔츠처럼, 채우면 겉옷처럼 입어요.",
      },
    ],
    fit: "모델 키 165cm, 2 치수를 입었어요.",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 0 },
      { name: "두께", low: "얇음", high: "도톰함", level: 3 },
      { name: "신축", low: "없음", high: "좋음", level: 0 },
    ],
    facts: [
      ["겉감", "면 100% (견본)"],
      ["안감", "없음"],
      ["세탁", "찬물 손세탁, 그늘에서 말리기"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["치수", "총장", "가슴 단면", "어깨", "소매"],
      rows: [
        ["1", "64", "55", "46", "57"],
        ["2", "66", "58", "47.5", "58"],
        ["3", "68", "61", "49", "59"],
      ],
    },
  },
  {
    id: "skirt",
    name: "크링클 롱 스커트",
    category: "bottom",
    price: 92000,
    description:
      "잔주름이 끝까지 이어지는 긴 치마예요. 허리가 밴드라 앉아 있기 편해요.",
    images: ["skirt.webp", "skirt-worn.webp"],
    options: [
      { name: "색", values: ["회녹색"] },
      { name: "치수", values: ["1", "2"] },
    ],
    swatches: [{ value: "회녹색", color: "#7d8878", image: "skirt.webp" }],
    scenes: [
      {
        image: "skirt-detail.webp",
        title: "다리지 않는 잔주름",
        text: "접어 넣어도 주름이 그대로 남아요.",
      },
    ],
    fit: "모델 키 165cm, 2 치수를 입었어요.",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 1 },
      { name: "두께", low: "얇음", high: "도톰함", level: 1 },
      { name: "신축", low: "없음", high: "좋음", level: 3 },
    ],
    facts: [
      ["소재", "폴리에스터 100% (견본)"],
      ["안감", "있음"],
      ["세탁", "망에 넣어 찬물 세탁"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["치수", "총장", "허리 단면"],
      rows: [
        ["1", "84", "31"],
        ["2", "86", "34"],
      ],
    },
  },
  {
    id: "boat",
    name: "도톰한 보트넥 니트",
    category: "top",
    price: 112000,
    description:
      "어깨가 편안하게 떨어지는 스웨터예요. 밑단 시보리가 넓어 바지에 넣지 않아도 단정해요.",
    images: ["boat.webp", "boat-worn.webp", "boat-2.webp"],
    options: [
      { name: "색", values: ["오트밀", "이끼"] },
      { name: "치수", values: ["1", "2", "3"] },
    ],
    swatches: [
      { value: "오트밀", color: "#c0b29e", image: "boat.webp" },
      { value: "이끼", color: "#677457", image: "boat-2.webp" },
    ],
    scenes: [
      {
        image: "boat-detail.webp",
        title: "두 겹으로 짠 울",
        text: "가볍지만 바람 부는 날에도 든든해요.",
      },
    ],
    fit: "모델 키 168cm, 1 치수를 입었어요.",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 0 },
      { name: "두께", low: "얇음", high: "도톰함", level: 4 },
      { name: "신축", low: "없음", high: "좋음", level: 2 },
    ],
    facts: [
      ["소재", "울 70%, 아크릴 30% (견본)"],
      ["세탁", "찬물 손세탁, 그늘에서 말리기"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["치수", "총장", "가슴 단면", "어깨", "소매"],
      rows: [
        ["1", "59", "54", "50", "53"],
        ["2", "61", "57", "51.5", "54"],
        ["3", "63", "60", "53", "55"],
      ],
    },
  },
  {
    id: "loafer",
    name: "부드러운 가죽 로퍼",
    category: "goods",
    price: 134000,
    description:
      "장식을 덜어 낸 낮은 로퍼예요. 뒤축이 부드러워 양말 없이도 덜 쓸려요.",
    images: ["loafer.webp", "loafer-worn.webp"],
    options: [
      { name: "색", values: ["검정"] },
      { name: "치수", values: ["230", "235", "240", "245", "250"] },
    ],
    soldOut: ["검정/230"],
    swatches: [{ value: "검정", color: "#2c2b2a", image: "loafer.webp" }],
    fit: "반 치수는 큰 쪽을 권해요.",
    facts: [
      ["겉감", "소가죽 (견본)"],
      ["굽", "1.5cm"],
      ["손질", "마른 천으로 닦기"],
    ],
  },
  {
    id: "shirt",
    name: "크게 입는 포플린 셔츠",
    category: "top",
    price: 72000,
    description:
      "품을 넉넉하게 잡은 셔츠예요. 다림질하지 않아도 구김이 자연스러워요.",
    images: ["shirt.webp", "shirt-worn.webp", "shirt-2.webp"],
    options: [
      { name: "색", values: ["오프화이트", "하늘"] },
      { name: "치수", values: ["1", "2", "3"] },
    ],
    swatches: [
      { value: "오프화이트", color: "#eae8e3", image: "shirt.webp" },
      { value: "하늘", color: "#bfcbd3", image: "shirt-2.webp" },
    ],
    scenes: [
      {
        image: "shirt-detail.webp",
        title: "한 번 씻은 포플린",
        text: "빳빳함을 덜어 첫날부터 편하게 입어요.",
      },
    ],
    fit: "모델 키 165cm, 2 치수를 입었어요.",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 2 },
      { name: "두께", low: "얇음", high: "도톰함", level: 1 },
      { name: "신축", low: "없음", high: "좋음", level: 0 },
    ],
    facts: [
      ["소재", "면 100% (견본)"],
      ["세탁", "세탁기 가능, 망에 넣기"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["치수", "총장", "가슴 단면", "어깨", "소매"],
      rows: [
        ["1", "76", "60", "53", "56"],
        ["2", "78", "63", "54.5", "57"],
        ["3", "80", "66", "56", "58"],
      ],
    },
  },
  {
    id: "chino",
    name: "와이드 코튼 치노",
    category: "bottom",
    price: 86000,
    description:
      "허리는 높게, 통은 곧고 넓게 떨어지는 바지예요. 앞주름을 하나만 잡았어요.",
    images: ["chino.webp", "chino-worn.webp", "chino-2.webp"],
    options: [
      { name: "색", values: ["돌색", "먹색"] },
      { name: "치수", values: ["1", "2", "3"] },
    ],
    soldOut: ["돌색/1"],
    swatches: [
      { value: "돌색", color: "#bcac96", image: "chino.webp" },
      { value: "먹색", color: "#484948", image: "chino-2.webp" },
    ],
    scenes: [
      {
        image: "chino-detail.webp",
        title: "손질이 쉬운 면 트윌",
        text: "세탁기로 빨고 털어 널면 그대로 입어요.",
      },
    ],
    fit: "모델 키 168cm, 1 치수를 입었어요.",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 1 },
      { name: "두께", low: "얇음", high: "도톰함", level: 2 },
      { name: "신축", low: "없음", high: "좋음", level: 0 },
    ],
    facts: [
      ["소재", "면 100% (견본)"],
      ["세탁", "세탁기 가능"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["치수", "총장", "허리 단면", "허벅지 단면", "밑단 단면"],
      rows: [
        ["1", "101", "33", "32", "25"],
        ["2", "103", "35.5", "33.5", "26"],
        ["3", "105", "38", "35", "27"],
      ],
    },
  },
  {
    id: "coat",
    name: "하프 울 코트",
    category: "outer",
    price: 268000,
    description:
      "단추 세 개로 여미는 긴 코트예요. 어깨선을 내려 안에 도톰한 니트를 입어도 편해요.",
    images: ["coat.webp", "coat-worn.webp"],
    options: [
      { name: "색", values: ["오트밀"] },
      { name: "치수", values: ["1", "2", "3"] },
    ],
    soldOut: ["오트밀/1"],
    swatches: [{ value: "오트밀", color: "#a2978a", image: "coat.webp" }],
    scenes: [
      {
        image: "coat-detail.webp",
        title: "빗질해 결을 눕힌 울",
        text: "바람이 차가워지는 날부터 꺼내 입어요.",
      },
    ],
    fit: "모델 키 165cm, 2 치수를 입었어요.",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 0 },
      { name: "두께", low: "얇음", high: "도톰함", level: 4 },
      { name: "신축", low: "없음", high: "좋음", level: 0 },
    ],
    facts: [
      ["겉감", "울 60%, 폴리에스터 40% (견본)"],
      ["안감", "있음"],
      ["세탁", "드라이클리닝"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["치수", "총장", "가슴 단면", "어깨", "소매"],
      rows: [
        ["1", "112", "57", "47", "58"],
        ["2", "114", "60", "48.5", "59"],
        ["3", "116", "63", "50", "60"],
      ],
    },
  },
  {
    id: "knit-dress",
    name: "골지 니트 원피스",
    category: "dress",
    price: 148000,
    description:
      "허리를 조이지 않고 곧게 떨어지는 니트 원피스예요. 코트 안에 입기 좋은 두께예요.",
    images: ["knit-dress.webp", "knit-dress-worn.webp"],
    options: [
      { name: "색", values: ["오트 그레이"] },
      { name: "치수", values: ["1", "2"] },
    ],
    soldOut: ["오트 그레이/2"],
    swatches: [
      { value: "오트 그레이", color: "#b9b1a6", image: "knit-dress.webp" },
    ],
    scenes: [
      {
        image: "knit-dress-detail.webp",
        title: "촘촘한 골지",
        text: "무릎이 덜 나오게 촘촘하게 짰어요.",
      },
    ],
    fit: "모델 키 165cm, 2 치수를 입었어요.",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 1 },
      { name: "두께", low: "얇음", high: "도톰함", level: 3 },
      { name: "신축", low: "없음", high: "좋음", level: 3 },
    ],
    facts: [
      ["소재", "울 50%, 레이온 50% (견본)"],
      ["세탁", "드라이클리닝"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["치수", "총장", "가슴 단면", "어깨", "소매"],
      rows: [
        ["1", "115", "46", "40", "58"],
        ["2", "117", "50", "42", "59"],
      ],
    },
  },
  {
    id: "turtle",
    name: "얇은 메리노 터틀넥",
    category: "top",
    price: 59000,
    description:
      "재킷이나 베스트 안에 입는 얇은 터틀넥이에요. 목을 한 번 접어 입어요.",
    images: ["turtle.webp", "turtle-worn.webp", "turtle-2.webp"],
    options: [
      { name: "색", values: ["생지", "먹색"] },
      { name: "치수", values: ["1", "2", "3"] },
    ],
    swatches: [
      { value: "생지", color: "#d9cebf", image: "turtle.webp" },
      { value: "먹색", color: "#464746", image: "turtle-2.webp" },
    ],
    fit: "모델 키 165cm, 2 치수를 입었어요.",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 2 },
      { name: "두께", low: "얇음", high: "도톰함", level: 1 },
      { name: "신축", low: "없음", high: "좋음", level: 4 },
    ],
    facts: [
      ["소재", "메리노 울 100% (견본)"],
      ["세탁", "찬물 손세탁, 그늘에서 말리기"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["치수", "총장", "가슴 단면", "어깨", "소매"],
      rows: [
        ["1", "60", "43", "37", "59"],
        ["2", "61.5", "46", "38.5", "60"],
        ["3", "63", "49", "40", "61"],
      ],
    },
  },
  {
    id: "slacks",
    name: "크리즈 울 슬랙스",
    category: "bottom",
    price: 118000,
    description:
      "가운데 줄을 잡아 둔 울 바지예요. 집에서도 밖에서도 단정하게 입어요.",
    images: ["slacks.webp", "slacks-worn.webp"],
    options: [
      { name: "색", values: ["차콜"] },
      { name: "치수", values: ["1", "2", "3"] },
    ],
    swatches: [{ value: "차콜", color: "#454443", image: "slacks.webp" }],
    scenes: [
      {
        image: "slacks-detail.webp",
        title: "가볍게 떨어지는 울",
        text: "주름이 가도 걸어 두면 금방 펴져요.",
      },
    ],
    fit: "모델 키 165cm, 2 치수를 입었어요.",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 0 },
      { name: "두께", low: "얇음", high: "도톰함", level: 2 },
      { name: "신축", low: "없음", high: "좋음", level: 1 },
    ],
    facts: [
      ["소재", "울 55%, 폴리에스터 45% (견본)"],
      ["안감", "무릎까지"],
      ["세탁", "드라이클리닝"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["치수", "총장", "허리 단면", "허벅지 단면", "밑단 단면"],
      rows: [
        ["1", "102", "33", "31", "23"],
        ["2", "104", "35.5", "32.5", "24"],
        ["3", "106", "38", "34", "25"],
      ],
    },
  },
  {
    id: "bag",
    name: "캔버스 숄더백",
    category: "goods",
    price: 58000,
    description:
      "두꺼운 캔버스로 만든 둥근 가방이에요. 책 한 권과 물병, 얇은 가디건이 들어가요.",
    images: ["bag.webp", "bag-worn.webp"],
    options: [{ name: "색", values: ["생지"] }],
    swatches: [{ value: "생지", color: "#d9cbb6", image: "bag.webp" }],
    facts: [
      ["소재", "면 100% (견본)"],
      ["크기", "폭 42 × 높이 34 × 바닥 12cm"],
      ["세탁", "얼룩만 닦아 내기"],
    ],
  },
  {
    id: "blouse",
    name: "거즈 밴드칼라 블라우스",
    category: "top",
    price: 84000,
    description:
      "깃을 세운 블라우스예요. 어깨 아래에 잔주름을 넣어 품이 둥글게 떨어져요.",
    images: ["blouse.webp", "blouse-worn.webp"],
    options: [
      { name: "색", values: ["생지"] },
      { name: "치수", values: ["1", "2", "3"] },
    ],
    swatches: [{ value: "생지", color: "#dbd1be", image: "blouse.webp" }],
    scenes: [
      {
        image: "blouse-detail.webp",
        title: "두 겹 면 거즈",
        text: "몸에 붙지 않아 조금 더운 날에도 입어요.",
      },
    ],
    fit: "모델 키 165cm, 2 치수를 입었어요.",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 3 },
      { name: "두께", low: "얇음", high: "도톰함", level: 1 },
      { name: "신축", low: "없음", high: "좋음", level: 0 },
    ],
    facts: [
      ["소재", "면 100% (견본)"],
      ["세탁", "찬물 단독 손세탁"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["치수", "총장", "가슴 단면", "어깨", "소매"],
      rows: [
        ["1", "66", "56", "43", "58"],
        ["2", "68", "59", "44.5", "59"],
        ["3", "70", "62", "46", "60"],
      ],
    },
  },
  {
    id: "shirt-dress",
    name: "롱 셔츠 원피스",
    category: "dress",
    price: 138000,
    description:
      "단추를 풀면 얇은 겉옷처럼도 입는 원피스예요. 같은 천으로 만든 끈을 드려요.",
    images: ["shirt-dress.webp", "shirt-dress-worn.webp"],
    options: [
      { name: "색", values: ["먹색"] },
      { name: "치수", values: ["1", "2"] },
    ],
    swatches: [{ value: "먹색", color: "#454648", image: "shirt-dress.webp" }],
    scenes: [
      {
        image: "shirt-dress-detail.webp",
        title: "힘이 있는 워싱 면",
        text: "앉았다 일어나도 구김이 곱게 남아요.",
      },
    ],
    fit: "모델 키 168cm, 1 치수를 입었어요.",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 0 },
      { name: "두께", low: "얇음", high: "도톰함", level: 2 },
      { name: "신축", low: "없음", high: "좋음", level: 0 },
    ],
    facts: [
      ["소재", "면 100% (견본)"],
      ["세탁", "세탁기 가능, 망에 넣기"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["치수", "총장", "가슴 단면", "어깨", "소매"],
      rows: [
        ["1", "118", "56", "47", "55"],
        ["2", "121", "60", "49", "56"],
      ],
    },
  },
  {
    id: "vest",
    name: "브이넥 울 베스트",
    category: "top",
    price: 68000,
    description:
      "셔츠 위에 하나 더 입는 베스트예요. 옆선이 넉넉해 큰 셔츠도 들어가요.",
    images: ["vest.webp", "vest-worn.webp"],
    options: [
      { name: "색", values: ["회색"] },
      { name: "치수", values: ["1", "2", "3"] },
    ],
    swatches: [{ value: "회색", color: "#8d8c88", image: "vest.webp" }],
    fit: "모델 키 168cm, 1 치수를 입었어요.",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 0 },
      { name: "두께", low: "얇음", high: "도톰함", level: 3 },
      { name: "신축", low: "없음", high: "좋음", level: 2 },
    ],
    facts: [
      ["소재", "울 80%, 나일론 20% (견본)"],
      ["세탁", "찬물 손세탁, 그늘에서 말리기"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["치수", "총장", "가슴 단면", "어깨"],
      rows: [
        ["1", "57", "50", "40"],
        ["2", "59", "53", "41.5"],
        ["3", "61", "56", "43"],
      ],
    },
  },
  {
    id: "cord",
    name: "잔골 코듀로이 팬츠",
    category: "bottom",
    price: 88000,
    description:
      "허리 뒤에 밴드를 넣은 편한 코듀로이예요. 발목에서 살짝 좁아져요.",
    images: ["cord.webp", "cord-worn.webp"],
    options: [
      { name: "색", values: ["올리브 브라운"] },
      { name: "치수", values: ["1", "2", "3"] },
    ],
    swatches: [
      { value: "올리브 브라운", color: "#685c46", image: "cord.webp" },
    ],
    fit: "모델 키 168cm, 1 치수를 입었어요.",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 0 },
      { name: "두께", low: "얇음", high: "도톰함", level: 3 },
      { name: "신축", low: "없음", high: "좋음", level: 2 },
    ],
    facts: [
      ["소재", "면 98%, 스판덱스 2% (견본)"],
      ["세탁", "뒤집어서 찬물 세탁"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["치수", "총장", "허리 단면", "허벅지 단면", "밑단 단면"],
      rows: [
        ["1", "95", "32", "31", "18"],
        ["2", "97", "34.5", "32.5", "19"],
        ["3", "99", "37", "34", "20"],
      ],
    },
  },
  {
    id: "scarf",
    name: "브러시드 울 머플러",
    category: "goods",
    price: 52000,
    description: "폭이 넓은 울 머플러예요. 한 번만 둘러도 목이 다 덮여요.",
    images: ["scarf.webp", "scarf-worn.webp"],
    options: [{ name: "색", values: ["이끼"] }],
    swatches: [{ value: "이끼", color: "#738066", image: "scarf.webp" }],
    scenes: [
      {
        image: "scarf-detail.webp",
        title: "빗질한 울",
        text: "표면을 빗어 따뜻한 공기를 머금어요.",
      },
    ],
    facts: [
      ["소재", "울 100% (견본)"],
      ["크기", "폭 32 × 길이 190cm"],
      ["세탁", "드라이클리닝"],
    ],
  },
];

/** `category` 나 `product` 하나를 고르면 그 화면으로 이어진다. `mobileImage` 는 휴대폰에서 쓰는 세로 사진이다. */
export const banners: {
  image: string;
  mobileImage?: string;
  color: string;
  title: string;
  text: string;
  category?: string;
  product?: string;
}[] = [
  {
    image: "banner-bench.webp",
    mobileImage: "banner-bench-m.webp",
    color: "#d8ded3",
    title: "약속은 없지만 나가 볼까",
    text: "가볍게 걸치는 상의 보기",
    category: "top",
  },
];

export const sections: { title: string; image?: string; items: string[] }[] = [
  {
    title: "하나 더 겹쳐 입기",
    items: ["vest", "turtle", "cardigan", "jacket"],
  },
  {
    title: "늘 입는 바지와 치마",
    items: ["chino", "denim", "slacks", "skirt"],
  },
];

/**
 * 룩북. 앞의 여섯 장이 홈 첫 화면에 선다. `items` 의 x, y 는 사진 안에서 옷을 누르는 자리(%)이고,
 * `option` 은 사진에서 입은 색이다. 사진의 가로세로 비율은 저마다 달라도 된다.
 */
export const looks: {
  title: string;
  note?: string;
  image: string;
  items: { product: string; x: number; y: number; option?: string }[];
}[] = [
  {
    title: "흐린 골목",
    note: "18°",
    image: "look-01.webp",
    items: [
      { product: "trench", x: 36, y: 45, option: "카키 세이지" },
      { product: "stripe", x: 51, y: 38, option: "생지 줄무늬" },
      { product: "denim", x: 47, y: 68, option: "옅은 청색" },
      { product: "loafer", x: 47, y: 95, option: "검정" },
    ],
  },
  {
    title: "창가",
    note: "17°",
    image: "look-02.webp",
    items: [
      { product: "shirt", x: 56, y: 37, option: "오프화이트" },
      { product: "slacks", x: 33, y: 72, option: "차콜" },
      { product: "loafer", x: 43, y: 94, option: "검정" },
    ],
  },
  {
    title: "담장 앞",
    note: "16°",
    image: "look-03.webp",
    items: [
      { product: "cardigan", x: 47, y: 34, option: "세이지" },
      { product: "chino", x: 47, y: 71, option: "돌색" },
      { product: "bag", x: 63, y: 41, option: "생지" },
      { product: "loafer", x: 54, y: 95, option: "검정" },
    ],
  },
  {
    title: "초록 대문",
    note: "15°",
    image: "look-04.webp",
    items: [
      { product: "jacket", x: 34, y: 42, option: "먹색" },
      { product: "turtle", x: 50, y: 31, option: "생지" },
      { product: "skirt", x: 45, y: 68, option: "회녹색" },
      { product: "loafer", x: 54, y: 96, option: "검정" },
    ],
  },
  {
    title: "소파",
    note: "14°",
    image: "look-05.webp",
    items: [
      { product: "boat", x: 50, y: 46, option: "오트밀" },
      { product: "cord", x: 21, y: 75, option: "올리브 브라운" },
    ],
  },
  {
    title: "돌계단",
    note: "11°",
    image: "look-06.webp",
    items: [
      { product: "coat", x: 31, y: 49, option: "오트밀" },
      { product: "scarf", x: 49, y: 23, option: "이끼" },
      { product: "knit-dress", x: 52, y: 60, option: "오트 그레이" },
      { product: "loafer", x: 51, y: 95, option: "검정" },
    ],
  },
  {
    title: "느티나무 아래",
    note: "20°",
    image: "look-07.webp",
    items: [
      { product: "shirt", x: 49, y: 33, option: "하늘" },
      { product: "chino", x: 45, y: 70, option: "먹색" },
      { product: "loafer", x: 54, y: 96, option: "검정" },
    ],
  },
  {
    title: "나가기 전",
    note: "19°",
    image: "look-08.webp",
    items: [
      { product: "blouse", x: 46, y: 38, option: "생지" },
      { product: "denim", x: 52, y: 60, option: "옅은 청색" },
      { product: "bag", x: 36, y: 80, option: "생지" },
    ],
  },
  {
    title: "담쟁이 길",
    note: "17°",
    image: "look-09.webp",
    items: [
      { product: "shirt-dress", x: 47, y: 48, option: "먹색" },
      { product: "loafer", x: 23, y: 95, option: "검정" },
    ],
  },
  {
    title: "긴 의자",
    note: "16°",
    image: "look-12.webp",
    items: [
      { product: "vest", x: 33, y: 42, option: "회색" },
      { product: "shirt", x: 22, y: 38, option: "오프화이트" },
      { product: "skirt", x: 30, y: 78, option: "회녹색" },
      { product: "cardigan", x: 69, y: 44, option: "먹색" },
      { product: "chino", x: 68, y: 78, option: "돌색" },
    ],
  },
  {
    title: "낮잠 뒤",
    note: "13°",
    image: "look-10.webp",
    items: [
      { product: "boat", x: 50, y: 39, option: "이끼" },
      { product: "slacks", x: 41, y: 66, option: "차콜" },
    ],
  },
  {
    title: "버스 기다리며",
    note: "10°",
    image: "look-11.webp",
    items: [
      { product: "coat", x: 33, y: 44, option: "오트밀" },
      { product: "turtle", x: 50, y: 24, option: "먹색" },
      { product: "denim", x: 47, y: 66, option: "옅은 청색" },
      { product: "loafer", x: 41, y: 96, option: "검정" },
    ],
  },
];

export const detailNotice =
  "견본 상품이에요. 사진, 가격, 실측, 혼용률, 재고를 실제 상품으로 바꿔주세요. 교환과 반품 기준은 판매자가 정해 적어요.";
