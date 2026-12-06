/* ============================================================
   이 파일만 수정하면 실제 예식 정보를 교체할 수 있습니다.
   계좌정보는 예시 번호를 넣지 않았습니다. 실제 정보 입력 후 공개하세요.
   ============================================================ */

const WEDDING = {
  groom: '대영',
  bride: '시연',
  date: '2027-04-03',  // YYYY-MM-DD
  time: '17:00',       // 24시간 표기 HH:MM
  timeLabel: '오후 5시',
  venue: '로얄파크컨밴션',
  hall: '3층 로얄홀',
  address: '서울 용산구 이태원로 29 로얄파크',
  greeting: '저희 두 사람이\n서로의 가장 좋은 친구가 되어\n새로운 이야기를 시작합니다.\n\n소중한 분들을 모시고\n그 첫 장을 함께 열고 싶습니다.',
  transit: `[지하철 이용 시]
            6호선 : 삼각지역 12번 출구 (도보 3분)
            4호선 : 삼각지역 1번 출구 (도보 5분)
            1호선 : 남영역 1번 출구 (도보 7분)
            
            [버스 이용 시]
            마을버스 · 전쟁기념관 하차 : 용산03
            
            간선버스 · 전쟁기념관 하차 : 110A, 110B, 421, 740, N72, N75
            
            간선버스 · 삼각지역 하차 : 421, N75, 100, 150, 151, 152, 500, 501, 502, 504, 506, 507, 605, 742, 750A, 750B, 752, N15`,
  parking: '전쟁기념관 내 지상, 지하 주차 가능',
  mapUrl: 'https://naver.me/IFgdRRqM',          // 네이버 지도 또는 카카오맵 URL. 비워두면 버튼 숨김
  contactGroom: '010-3877-5394',    // 선택: 전화번호 또는 sms 링크 구현 시 사용
  contactBride: '010-9533-3988'
};

const IMAGE_BASE = './images/';
const PHOTOS = [
  
  { src: `${IMAGE_BASE}add_4.jpeg`, alt: '웨딩 사진 26' },
  { src: `${IMAGE_BASE}AAC_0213.jpg`, alt: '웨딩 사진 02' },
  { src: `${IMAGE_BASE}AAC_0258.jpg`, alt: '웨딩 사진 03' },
  { src: `${IMAGE_BASE}AAC_0304.jpg`, alt: '웨딩 사진 04' },

  { src: `${IMAGE_BASE}HSY_1803.jpg`, alt: '웨딩 사진 06' },
  { src: `${IMAGE_BASE}HSY_1830.jpg`, alt: '웨딩 사진 07' },
  { src: `${IMAGE_BASE}HSY_1864.jpg`, alt: '웨딩 사진 08' },
  { src: `${IMAGE_BASE}HSY_1939.jpg`, alt: '웨딩 사진 09' },

  { src: `${IMAGE_BASE}HSY_2013.jpg`, alt: '웨딩 사진 10' },
  { src: `${IMAGE_BASE}HSY_2067.jpg`, alt: '웨딩 사진 11' },
  { src: `${IMAGE_BASE}HSY_2163.jpg`, alt: '웨딩 사진 13' },
  { src: `${IMAGE_BASE}add_2.jpeg`, alt: '웨딩 사진 24' },

  { src: `${IMAGE_BASE}HSY_2260.jpg`, alt: '웨딩 사진 14' },
  { src: `${IMAGE_BASE}HSY_2269.jpg`, alt: '웨딩 사진 15' },
  { src: `${IMAGE_BASE}HSY_2306.jpg`, alt: '웨딩 사진 16' },
  { src: `${IMAGE_BASE}HSY_2328.jpg`, alt: '웨딩 사진 17' },

  { src: `${IMAGE_BASE}add_5.jpeg`, alt: '웨딩 사진 27' },
  { src: `${IMAGE_BASE}HSY_2354.jpg`, alt: '웨딩 사진 18' },
  { src: `${IMAGE_BASE}HSY_2405.jpg`, alt: '웨딩 사진 19' },
  { src: `${IMAGE_BASE}HSY_2440.jpg`, alt: '웨딩 사진 20' },

  { src: `${IMAGE_BASE}add_1.jpeg`, alt: '웨딩 사진 12' },
  { src: `${IMAGE_BASE}HSY_2622.jpg`, alt: '웨딩 사진 21' },
  { src: `${IMAGE_BASE}HSY_2589.jpg`, alt: '웨딩 사진 23' },
  { src: `${IMAGE_BASE}add_3.jpeg`, alt: '웨딩 사진 25' },

  { src: `${IMAGE_BASE}HSY_2861.jpg`, alt: '웨딩 사진 22' },
  { src: `${IMAGE_BASE}AAC_0166.jpg`, alt: '웨딩 사진 01' },
  { src: `${IMAGE_BASE}AAC_0416.jpg`, alt: '웨딩 사진 05' },
  { src: `${IMAGE_BASE}add_6.jpeg`, alt: '웨딩 사진 28' },
];

// 양가 각 3개(총 6개)의 계좌정보 자리. 원하는 구분 이름으로 바꿔도 됩니다.
const ACCOUNTS = {
  bride: [
    { label: '신부', bank: '국민은행', number: '384902-04-073478', holder: '박시연' },
    { label: '신부 아버지', bank: '신한은행', number: '110-574-562984', holder: '박경정' },
    { label: '신부 어머니', bank: '농협은행', number: '301-0335-5229-91', holder: '김소영' }
  ],
  groom: [
    { label: '신랑', bank: '국민은행', number: '073002-04-199063', holder: '고대영' },
    { label: '신랑 아버지', bank: '국민은행', number: '073-24-0416-601', holder: '고형석' },
    { label: '신랑 어머니', bank: '국민은행', number: '759702-04-111794', holder: '이정희' }
  ]
};


const BOOK_IMAGES = {
  cover: `${IMAGE_BASE}AAC_0383.jpg`,
  chapter: {
    story: `${IMAGE_BASE}AAC_0098.jpg`,
    love: `${IMAGE_BASE}HSY_2152.jpg`
  }
};
