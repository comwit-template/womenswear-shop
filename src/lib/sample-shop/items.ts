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
      "한 번 세탁해 부드러운 면 트렌치코트입니다. 겉에서 앞단추가 보이지 않고 허리끈은 뒤로 묶을 수 있습니다.",
    images: ["trench.webp", "trench-worn.webp"],
    options: [
      { name: "색상", values: ["카키 세이지"] },
      { name: "사이즈", values: ["1", "2", "3"] },
    ],
    swatches: [
      { value: "카키 세이지", color: "#88896f", image: "trench.webp" },
    ],
    scenes: [
      {
        image: "trench-detail.webp",
        title: "면 트윌과 소매 안감",
        text: "몸판에는 안감이 없고 소매에만 안감을 덧댔습니다.",
      },
    ],
    fit: "모델 168cm · 착용 사이즈 1",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 0 },
      { name: "두께", low: "얇음", high: "도톰함", level: 2 },
      { name: "신축성", low: "없음", high: "좋음", level: 0 },
    ],
    facts: [
      ["겉감", "면 100%"],
      ["안감", "몸판 없음, 소매 안감 있음"],
      ["세탁", "드라이클리닝"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["사이즈", "총장", "가슴 단면", "어깨", "소매"],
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
      "작은 자개 단추 여섯 개를 모두 채우면 라운드넥 스웨터처럼 입을 수 있습니다.",
    images: ["cardigan.webp", "cardigan-worn.webp", "cardigan-2.webp"],
    options: [
      { name: "색상", values: ["세이지", "먹색"] },
      { name: "사이즈", values: ["1", "2", "3"] },
    ],
    swatches: [
      { value: "세이지", color: "#8b9883", image: "cardigan.webp" },
      { value: "먹색", color: "#414342", image: "cardigan-2.webp" },
    ],
    scenes: [
      {
        image: "cardigan-detail.webp",
        title: "램스울 혼방",
        text: "램스울에 나일론을 20% 섞어 짠 도톰한 니트입니다.",
      },
    ],
    fit: "모델 168cm · 착용 사이즈 1",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 1 },
      { name: "두께", low: "얇음", high: "도톰함", level: 3 },
      { name: "신축성", low: "없음", high: "좋음", level: 3 },
    ],
    facts: [
      ["소재", "울 80%, 나일론 20%"],
      ["세탁", "찬물 손세탁, 그늘에서 말리기"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["사이즈", "총장", "가슴 단면", "어깨", "소매"],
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
      "가는 먹색 줄무늬가 있는 긴팔 티셔츠입니다. 보트넥의 폭이 좁아 단독으로 입기 좋습니다.",
    images: ["stripe.webp", "stripe-worn.webp"],
    options: [
      { name: "색상", values: ["생지 줄무늬"] },
      { name: "사이즈", values: ["1", "2", "3"] },
    ],
    swatches: [
      { value: "생지 줄무늬", color: "#e2dcd0", image: "stripe.webp" },
    ],
    fit: "모델 168cm · 착용 사이즈 1",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 1 },
      { name: "두께", low: "얇음", high: "도톰함", level: 2 },
      { name: "신축성", low: "없음", high: "좋음", level: 2 },
    ],
    facts: [
      ["소재", "면 100%"],
      ["세탁", "세탁기 가능, 뒤집어 빨기"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["사이즈", "총장", "가슴 단면", "어깨", "소매"],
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
      "여러 번 워싱한 연청 데님입니다. 허벅지부터 밑단까지 일자로 떨어져 로퍼와 운동화에 모두 잘 어울립니다.",
    images: ["denim.webp", "denim-worn.webp"],
    options: [
      { name: "색상", values: ["옅은 청색"] },
      { name: "사이즈", values: ["1", "2", "3"] },
    ],
    swatches: [{ value: "옅은 청색", color: "#82919d", image: "denim.webp" }],
    scenes: [
      {
        image: "denim-detail.webp",
        title: "면 100% 데님",
        text: "신축성이 없는 원단입니다. 평소 입는 청바지와 허리 단면을 비교해 보세요.",
      },
    ],
    fit: "모델 168cm · 착용 사이즈 1",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 0 },
      { name: "두께", low: "얇음", high: "도톰함", level: 3 },
      { name: "신축성", low: "없음", high: "좋음", level: 0 },
    ],
    facts: [
      ["소재", "면 100%"],
      ["세탁", "뒤집어서 찬물 세탁"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["사이즈", "총장", "허리 단면", "허벅지 단면", "밑단 단면"],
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
      "엉덩이를 살짝 덮는 박시한 재킷입니다. 휴대폰과 장갑을 넣을 수 있는 큰 주머니가 두 개 있습니다.",
    images: ["jacket.webp", "jacket-worn.webp", "jacket-2.webp"],
    options: [
      { name: "색상", values: ["먹색", "생지"] },
      { name: "사이즈", values: ["1", "2", "3"] },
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
        text: "신축성이 없는 도톰한 면 소재입니다.",
      },
    ],
    fit: "모델 165cm · 착용 사이즈 2",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 0 },
      { name: "두께", low: "얇음", high: "도톰함", level: 3 },
      { name: "신축성", low: "없음", high: "좋음", level: 0 },
    ],
    facts: [
      ["겉감", "면 100%"],
      ["안감", "없음"],
      ["세탁", "찬물 손세탁, 그늘에서 말리기"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["사이즈", "총장", "가슴 단면", "어깨", "소매"],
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
      "허리부터 밑단까지 잔주름을 넣은 롱 스커트입니다. 허리 밴드가 늘어나 앉을 때도 편합니다.",
    images: ["skirt.webp", "skirt-worn.webp"],
    options: [
      { name: "색상", values: ["회녹색"] },
      { name: "사이즈", values: ["1", "2"] },
    ],
    swatches: [{ value: "회녹색", color: "#7d8878", image: "skirt.webp" }],
    scenes: [
      {
        image: "skirt-detail.webp",
        title: "크링클 원단",
        text: "접어서 보관해도 잔주름이 남습니다.",
      },
    ],
    fit: "모델 165cm · 착용 사이즈 2",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 1 },
      { name: "두께", low: "얇음", high: "도톰함", level: 1 },
      { name: "신축성", low: "없음", high: "좋음", level: 3 },
    ],
    facts: [
      ["소재", "폴리에스터 100%"],
      ["안감", "있음"],
      ["세탁", "망에 넣어 찬물 세탁"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["사이즈", "총장", "허리 단면"],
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
      "어깨선을 낮추고 밑단에 넓은 시보리를 넣었습니다. 바지 밖으로 꺼내 입어도 밑단이 허리를 잡아 줍니다.",
    images: ["boat.webp", "boat-worn.webp", "boat-2.webp"],
    options: [
      { name: "색상", values: ["오트밀", "이끼"] },
      { name: "사이즈", values: ["1", "2", "3"] },
    ],
    swatches: [
      { value: "오트밀", color: "#c0b29e", image: "boat.webp" },
      { value: "이끼", color: "#677457", image: "boat-2.webp" },
    ],
    scenes: [
      {
        image: "boat-detail.webp",
        title: "두 겹으로 짠 울 혼방 니트",
        text: "울 70%에 아크릴 30%를 섞어 도톰하게 짰습니다.",
      },
    ],
    fit: "모델 168cm · 착용 사이즈 1",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 0 },
      { name: "두께", low: "얇음", high: "도톰함", level: 4 },
      { name: "신축성", low: "없음", high: "좋음", level: 2 },
    ],
    facts: [
      ["소재", "울 70%, 아크릴 30%"],
      ["세탁", "찬물 손세탁, 그늘에서 말리기"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["사이즈", "총장", "가슴 단면", "어깨", "소매"],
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
      "굽 높이가 1.5cm인 소가죽 로퍼입니다. 맨발에 닿는 뒤축은 부드럽게 마감했습니다.",
    images: ["loafer.webp", "loafer-worn.webp"],
    options: [
      { name: "색상", values: ["검정"] },
      { name: "사이즈", values: ["230", "235", "240", "245", "250"] },
    ],
    soldOut: ["검정/230"],
    swatches: [{ value: "검정", color: "#2c2b2a", image: "loafer.webp" }],
    fit: "두 사이즈 사이에서 고민한다면 큰 쪽을 권합니다.",
    facts: [
      ["겉감", "소가죽"],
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
      "품이 넉넉한 면 셔츠입니다. 다림질 없이 자연스러운 구김을 살려 입기 좋습니다.",
    images: ["shirt.webp", "shirt-worn.webp", "shirt-2.webp"],
    options: [
      { name: "색상", values: ["오프화이트", "하늘"] },
      { name: "사이즈", values: ["1", "2", "3"] },
    ],
    swatches: [
      { value: "오프화이트", color: "#eae8e3", image: "shirt.webp" },
      { value: "하늘", color: "#bfcbd3", image: "shirt-2.webp" },
    ],
    scenes: [
      {
        image: "shirt-detail.webp",
        title: "워싱 포플린",
        text: "얇은 면 포플린을 한 번 세탁해 빳빳함을 줄였습니다.",
      },
    ],
    fit: "모델 165cm · 착용 사이즈 2",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 2 },
      { name: "두께", low: "얇음", high: "도톰함", level: 1 },
      { name: "신축성", low: "없음", high: "좋음", level: 0 },
    ],
    facts: [
      ["소재", "면 100%"],
      ["세탁", "세탁기 가능, 망에 넣기"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["사이즈", "총장", "가슴 단면", "어깨", "소매"],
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
      "앞주름을 하나 잡은 하이웨이스트 치노 팬츠입니다. 통이 넓고 밑단까지 일자로 떨어집니다.",
    images: ["chino.webp", "chino-worn.webp", "chino-2.webp"],
    options: [
      { name: "색상", values: ["돌색", "먹색"] },
      { name: "사이즈", values: ["1", "2", "3"] },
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
        text: "세탁기로 세탁한 뒤 가볍게 털어 널어 주세요.",
      },
    ],
    fit: "모델 168cm · 착용 사이즈 1",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 1 },
      { name: "두께", low: "얇음", high: "도톰함", level: 2 },
      { name: "신축성", low: "없음", high: "좋음", level: 0 },
    ],
    facts: [
      ["소재", "면 100%"],
      ["세탁", "세탁기 가능"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["사이즈", "총장", "허리 단면", "허벅지 단면", "밑단 단면"],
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
      "단추 세 개로 여미는 울 혼방 코트입니다. 어깨선을 낮춰 도톰한 니트 위에 입어도 여유가 있습니다.",
    images: ["coat.webp", "coat-worn.webp"],
    options: [
      { name: "색상", values: ["오트밀"] },
      { name: "사이즈", values: ["1", "2", "3"] },
    ],
    soldOut: ["오트밀/1"],
    swatches: [{ value: "오트밀", color: "#a2978a", image: "coat.webp" }],
    scenes: [
      {
        image: "coat-detail.webp",
        title: "브러시드 울 혼방",
        text: "겉감의 결을 한 방향으로 빗어 정리하고 안감을 덧댔습니다.",
      },
    ],
    fit: "모델 165cm · 착용 사이즈 2",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 0 },
      { name: "두께", low: "얇음", high: "도톰함", level: 4 },
      { name: "신축성", low: "없음", high: "좋음", level: 0 },
    ],
    facts: [
      ["겉감", "울 60%, 폴리에스터 40%"],
      ["안감", "있음"],
      ["세탁", "드라이클리닝"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["사이즈", "총장", "가슴 단면", "어깨", "소매"],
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
      "허리를 조이지 않고 일자로 떨어지는 니트 원피스입니다. 도톰하고 신축성이 있어 코트 안에 입기 좋습니다.",
    images: ["knit-dress.webp", "knit-dress-worn.webp"],
    options: [
      { name: "색상", values: ["오트 그레이"] },
      { name: "사이즈", values: ["1", "2"] },
    ],
    soldOut: ["오트 그레이/2"],
    swatches: [
      { value: "오트 그레이", color: "#b9b1a6", image: "knit-dress.webp" },
    ],
    scenes: [
      {
        image: "knit-dress-detail.webp",
        title: "촘촘한 골지",
        text: "무릎 부분이 덜 늘어나도록 촘촘히 짰습니다.",
      },
    ],
    fit: "모델 165cm · 착용 사이즈 2",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 1 },
      { name: "두께", low: "얇음", high: "도톰함", level: 3 },
      { name: "신축성", low: "없음", high: "좋음", level: 3 },
    ],
    facts: [
      ["소재", "울 50%, 레이온 50%"],
      ["세탁", "드라이클리닝"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["사이즈", "총장", "가슴 단면", "어깨", "소매"],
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
      "재킷이나 베스트 안에 받쳐 입기 좋은 얇은 메리노 울 니트입니다. 목은 한 번 접어 입는 길이입니다.",
    images: ["turtle.webp", "turtle-worn.webp", "turtle-2.webp"],
    options: [
      { name: "색상", values: ["생지", "먹색"] },
      { name: "사이즈", values: ["1", "2", "3"] },
    ],
    swatches: [
      { value: "생지", color: "#d9cebf", image: "turtle.webp" },
      { value: "먹색", color: "#464746", image: "turtle-2.webp" },
    ],
    fit: "모델 165cm · 착용 사이즈 2",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 2 },
      { name: "두께", low: "얇음", high: "도톰함", level: 1 },
      { name: "신축성", low: "없음", high: "좋음", level: 4 },
    ],
    facts: [
      ["소재", "메리노 울 100%"],
      ["세탁", "찬물 손세탁, 그늘에서 말리기"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["사이즈", "총장", "가슴 단면", "어깨", "소매"],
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
    description: "바지 앞면 중앙에 세로 주름을 잡은 울 혼방 슬랙스입니다.",
    images: ["slacks.webp", "slacks-worn.webp"],
    options: [
      { name: "색상", values: ["차콜"] },
      { name: "사이즈", values: ["1", "2", "3"] },
    ],
    swatches: [{ value: "차콜", color: "#454443", image: "slacks.webp" }],
    scenes: [
      {
        image: "slacks-detail.webp",
        title: "울 혼방 원단",
        text: "입고 난 뒤 옷걸이에 걸어 두면 잔주름이 자연스럽게 펴집니다.",
      },
    ],
    fit: "모델 165cm · 착용 사이즈 2",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 0 },
      { name: "두께", low: "얇음", high: "도톰함", level: 2 },
      { name: "신축성", low: "없음", high: "좋음", level: 1 },
    ],
    facts: [
      ["소재", "울 55%, 폴리에스터 45%"],
      ["안감", "무릎까지"],
      ["세탁", "드라이클리닝"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["사이즈", "총장", "허리 단면", "허벅지 단면", "밑단 단면"],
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
      "책 한 권과 물병, 얇은 가디건을 함께 넣을 수 있는 숄더백입니다. 두꺼운 면 캔버스로 둥글게 만들었습니다.",
    images: ["bag.webp", "bag-worn.webp"],
    options: [{ name: "색상", values: ["생지"] }],
    swatches: [{ value: "생지", color: "#d9cbb6", image: "bag.webp" }],
    facts: [
      ["소재", "면 100%"],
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
      "깃을 세우고 어깨 아래에 잔주름을 잡아 품에 여유를 준 블라우스입니다.",
    images: ["blouse.webp", "blouse-worn.webp"],
    options: [
      { name: "색상", values: ["생지"] },
      { name: "사이즈", values: ["1", "2", "3"] },
    ],
    swatches: [{ value: "생지", color: "#dbd1be", image: "blouse.webp" }],
    scenes: [
      {
        image: "blouse-detail.webp",
        title: "두 겹 면 거즈",
        text: "얇고 몸에 달라붙지 않는 원단입니다. 비침이 있어 이너와 함께 입기 좋습니다.",
      },
    ],
    fit: "모델 165cm · 착용 사이즈 2",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 3 },
      { name: "두께", low: "얇음", high: "도톰함", level: 1 },
      { name: "신축성", low: "없음", high: "좋음", level: 0 },
    ],
    facts: [
      ["소재", "면 100%"],
      ["세탁", "찬물 단독 손세탁"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["사이즈", "총장", "가슴 단면", "어깨", "소매"],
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
      "단추를 열면 가벼운 겉옷으로도 입을 수 있습니다. 원피스와 같은 원단으로 만든 허리끈이 포함됩니다.",
    images: ["shirt-dress.webp", "shirt-dress-worn.webp"],
    options: [
      { name: "색상", values: ["먹색"] },
      { name: "사이즈", values: ["1", "2"] },
    ],
    swatches: [{ value: "먹색", color: "#454648", image: "shirt-dress.webp" }],
    scenes: [
      {
        image: "shirt-dress-detail.webp",
        title: "탄탄한 워싱 면",
        text: "자연스러운 구김이 남는 면 100% 원단입니다.",
      },
    ],
    fit: "모델 168cm · 착용 사이즈 1",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 0 },
      { name: "두께", low: "얇음", high: "도톰함", level: 2 },
      { name: "신축성", low: "없음", high: "좋음", level: 0 },
    ],
    facts: [
      ["소재", "면 100%"],
      ["세탁", "세탁기 가능, 망에 넣기"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["사이즈", "총장", "가슴 단면", "어깨", "소매"],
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
      "옆선에 여유가 있어 품이 넓은 셔츠 위에도 편하게 입을 수 있는 울 혼방 베스트입니다.",
    images: ["vest.webp", "vest-worn.webp"],
    options: [
      { name: "색상", values: ["회색"] },
      { name: "사이즈", values: ["1", "2", "3"] },
    ],
    swatches: [{ value: "회색", color: "#8d8c88", image: "vest.webp" }],
    fit: "모델 168cm · 착용 사이즈 1",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 0 },
      { name: "두께", low: "얇음", high: "도톰함", level: 3 },
      { name: "신축성", low: "없음", high: "좋음", level: 2 },
    ],
    facts: [
      ["소재", "울 80%, 나일론 20%"],
      ["세탁", "찬물 손세탁, 그늘에서 말리기"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["사이즈", "총장", "가슴 단면", "어깨"],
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
      "허리 뒤에 밴드를 넣은 코듀로이 팬츠입니다. 발목 쪽으로 갈수록 바지통이 조금씩 좁아집니다.",
    images: ["cord.webp", "cord-worn.webp"],
    options: [
      { name: "색상", values: ["올리브 브라운"] },
      { name: "사이즈", values: ["1", "2", "3"] },
    ],
    swatches: [
      { value: "올리브 브라운", color: "#685c46", image: "cord.webp" },
    ],
    fit: "모델 168cm · 착용 사이즈 1",
    feel: [
      { name: "비침", low: "없음", high: "있음", level: 0 },
      { name: "두께", low: "얇음", high: "도톰함", level: 3 },
      { name: "신축성", low: "없음", high: "좋음", level: 2 },
    ],
    facts: [
      ["소재", "면 98%, 스판덱스 2%"],
      ["세탁", "뒤집어서 찬물 세탁"],
    ],
    table: {
      title: "실측 (cm)",
      columns: ["사이즈", "총장", "허리 단면", "허벅지 단면", "밑단 단면"],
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
    description: "폭이 32cm로 넓어 한 번만 둘러도 목을 감싸는 울 머플러입니다.",
    images: ["scarf.webp", "scarf-worn.webp"],
    options: [{ name: "색상", values: ["이끼"] }],
    swatches: [{ value: "이끼", color: "#738066", image: "scarf.webp" }],
    scenes: [
      {
        image: "scarf-detail.webp",
        title: "브러시드 울",
        text: "울 100% 원단의 표면을 빗어 보송한 결을 살렸습니다.",
      },
    ],
    facts: [
      ["소재", "울 100%"],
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

export const detailNotice = "";
