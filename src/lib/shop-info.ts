/** 가게 이름과 정보. 화면 제목, 앱 이름, 공유 문구, 하단 정보가 모두 여기서 나온다. 판매를 시작하기 전에 실제 정보로 바꾼다. */
export const shopInfo = {
  name: "Mildweather",
  /** 검색 결과의 제목에 이름과 함께 나오는 짧은 한마디. */
  tagline: "흐리고 바람 없는 날의 옷",
  /** 검색 결과와 공유 미리보기에 나오는 한 문장. */
  description:
    "기온별로 제안하는 여성복 코디. 룩북에서 착용 상품의 가격과 사이즈를 확인하고 한 벌씩 또는 코디 전체를 담을 수 있습니다.",
  company: "상호",
  owner: "홍길동",
  businessNumber: "000-00-00000",
  mailOrderNumber: "0000-지역-0000",
  address: "가게 주소",
  phone: "010-0000-0000",
  email: "hello@example.com",
  /** 고객센터 시간. 비우면 나오지 않는다. */
  hours: "평일 11:00 - 17:00",
} as const;
