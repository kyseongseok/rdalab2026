/* ============================================================
   RDA혁신연구실 콘테스트 — 콘텐츠 목록
   ------------------------------------------------------------
   새 홍보물 올리는 법
   1) 파일을 assets/ 아래에 넣는다
   2) 아래 PROMOS 배열에 한 줄(객체)을 추가한다
      - releaseAt: 공개 일시. 이 시각 전에는 COMING SOON 칸으로 보인다
   3) 저장(배포)하면 공개일 최신순으로 피드 맨 앞에 자동 정렬된다
   ============================================================ */

window.SITE = {
  event: {
    name: "2026 RDA혁신연구실 콘테스트",
    date: "2026-12-08",
    dateLabel: "2026. 12. 8.(화)",
    place: "농촌진흥청 종합연찬관 대강당"
  },
  // 앞으로 더 올릴 티저 편수. 남은 편수만큼 COMING SOON 칸이 마지막 줄을 채운다. 영상을 하나 올릴 때마다 1씩 줄인다
  teasersLeft: 0,
  // 하트 저장소 (구글 Apps Script 웹앱 주소). 비워두면 이 브라우저에만 저장된다
  heartApi: "https://script.google.com/macros/s/AKfycbxuY0T6sF4zxMKGIt_rZ2vmS-qGdOpVIBZ6EDTnmpm37RrUuI5VQ5sGB6RgBbSvDFOU/exec"
};

/* 2026 홍보물 — 공개일(releaseAt) 최신순으로 자동 정렬 */
window.PROMOS = [
  {
    id: "recap",
    hero: true, // 메인(폰 목업) 고정
    kind: "video",
    orient: "portrait",
    tag: "HIGHLIGHTS",
    title: "2026 RDA혁신연구실 콘테스트 몰아보기",
    desc: "12월 8일 종합연찬관 대강당, 9개 전문연구실과 함께한 2026 RDA혁신연구실 콘테스트 현장을 한 번에 몰아보세요.",
    src: "assets/video/recap.mp4",
    thumb: "assets/img/recap-poster.webp",
    duration: "3:24",
    releaseAt: "2026-12-10T17:00:00+09:00"
  },
  {
    id: "promo-invite",
    kind: "video",
    orient: "portrait",
    tag: "INVITATION",
    title: "2026 RDA혁신연구실 콘테스트, 꼭 오실 거죠?",
    desc: "전문연구실에서 시작하는 농촌진흥청의 혁신, 함께 응원해 주세요. 12월 8일(화) 오후 1시 본청 대강당에서 전문연구실별 톡톡 튀는 아이디어와 경품 추첨 행운도 함께 얻어 가세요!",
    src: "assets/video/promo-invite.mp4",
    thumb: "assets/img/promo-invite-poster.webp",
    duration: "0:37",
    releaseAt: "2026-12-04T09:55:00+09:00"
  },
  {
    id: "nas-agmet",
    kind: "video",
    orient: "portrait",
    tag: "국립농업과학원 · 농업기상연구실",
    title: "융복합 인력양성 & 전략목표서가 궁금하다면",
    desc: "기후변화대응과 농업기상연구실 심교문 연구관 출연. #융복합인력양성 #전략목표서가 궁금하다면 12월 8일 대강당으로 오세요",
    src: "assets/video/nas-agmet.mp4",
    thumb: "assets/img/nas-agmet-poster.webp",
    thumbPos: "50% 12%", // 썸네일 자르는 위치(가로% 세로%). 세로% 를 낮출수록 위쪽(머리)이 보인다
    duration: "0:41",
    releaseAt: "2026-11-26T17:05:00+09:00"
  },
  {
    id: "nas-omics-satellite",
    kind: "video",
    orient: "portrait",
    tag: "국립농업과학원 · 오믹스융합기술연구실 × 위성분석활용연구실",
    title: "1인1장치 전문가 & 100일 발표가 궁금하다면",
    desc: "디지털육종지원과 오믹스융합기술연구실 백정호 연구관, 농업위성센터 위성분석활용연구실 이경도 연구관 출연. 오믹스융합기술연구실의 #1인1장치전문가 #연구시설운영전문가, 위성분석활용연구실의 #100일발표 #업무일지가 궁금하다면 12월 8일 대강당으로 오세요",
    src: "assets/video/nas-omics-satellite.mp4",
    thumb: "assets/img/nas-omics-satellite-poster.webp",
    duration: "0:42",
    releaseAt: "2026-11-26T17:00:00+09:00"
  },
  {
    id: "ani-smartbarn",
    kind: "video",
    orient: "portrait",
    tag: "국립축산과학원 · 스마트축사연구실",
    title: "도제식 역량강화 & AI워킹그룹이 궁금하다면",
    desc: "스마트축산환경과 스마트축사연구실 김종복 연구관 출연. #도제식역량강화 #AI워킹그룹이 궁금하다면 12월 8일 대강당으로 오세요",
    src: "assets/video/ani-smartbarn.mp4",
    thumb: "assets/img/ani-smartbarn-poster.webp",
    thumbPos: "50% 8%",
    duration: "0:30",
    releaseAt: "2026-11-25T21:10:00+09:00"
  },
  {
    id: "ani-feed",
    kind: "video",
    orient: "portrait",
    tag: "국립축산과학원 · 사료자원화연구실",
    title: "오픈포럼 & 과제별 협업팀 운영이 궁금하다면",
    desc: "가축정밀영양과 사료자원화연구실 강환구 연구관 출연. #오픈포럼 #과제별협업팀운영이 궁금하다면 12월 8일 대강당으로 오세요",
    src: "assets/video/ani-feed.mp4",
    thumb: "assets/img/ani-feed-poster.webp",
    duration: "0:27",
    releaseAt: "2026-11-25T21:05:00+09:00"
  },
  {
    id: "hort-vegetable",
    kind: "video",
    orient: "portrait",
    tag: "국립원예특작과학원 · 채소생리기작연구실",
    title: "상위1% 연구실 & ONE-TEAM 만들기 프로젝트가 궁금하다면",
    desc: "채소기초기반과 채소생리기작연구실 박미희 연구관 출연. 상위1% 연구실 & ONE-TEAM 만들기 프로젝트가 궁금하다면 12월 8일 대강당으로 오세요",
    src: "assets/video/hort-vegetable.mp4",
    thumb: "assets/img/hort-vegetable-poster.webp",
    duration: "0:25",
    releaseAt: "2026-11-24T18:55:00+09:00"
  },
  {
    id: "hort-medicinal",
    kind: "video",
    orient: "portrait",
    tag: "국립원예특작과학원 · 약용작물육종연구실",
    title: "1품종-1산업화 협업체계가 궁금하다면",
    desc: "특용작물육종과 약용작물육종연구실. 작목별 담당자 지정 운영방식과 1품종-1산업화 협업체계가 궁금하다면 12월 8일 대강당으로 오세요",
    src: "assets/video/hort-medicinal.mp4",
    thumb: "assets/img/hort-medicinal-poster.webp",
    duration: "0:23",
    releaseAt: "2026-11-24T18:50:00+09:00"
  },
  {
    id: "food-cabbage",
    kind: "video",
    orient: "portrait",
    tag: "국립식량과학원 · 고랭지배추연구실",
    title: "진짜 현장직무교육이 궁금하다면",
    desc: "고령지농업연구소 고랭지배추연구실 이영규 연구관 출연. 나와 함께 현장 전문가가 되는 무술, 12월 8일 대강당에서 공개합니다.",
    src: "assets/video/food-cabbage.mp4",
    thumb: "assets/img/food-cabbage-poster.webp",
    duration: "0:43",
    releaseAt: "2026-11-23T20:00:00+09:00"
  },
  {
    id: "food-carbon",
    kind: "video",
    orient: "portrait",
    tag: "국립식량과학원 · 탄소중립작물재배연구실",
    title: "ACT리더십과 쌍두레 연구가 궁금하다면",
    desc: "재배생리과 탄소중립작물재배연구실. ACT리더십과 쌍두레 운영제도를 알고 싶다면 12월 8일 대강당으로 오세요",
    src: "assets/video/food-carbon.mp4",
    thumb: "assets/img/food-carbon-poster.webp",
    duration: "0:35",
    releaseAt: "2026-11-23T19:55:00+09:00"
  },
  {
    id: "teaser-04",
    kind: "video",
    orient: "portrait",
    tag: "TEASER 04",
    title: "협업이 뭔지 보여줄게",
    desc: "특별출연: 지역연구협력팀장님 · 연구제도팀장님",
    src: "assets/video/teaser4.mp4",
    thumb: "assets/img/teaser4-poster.webp",
    duration: "0:27",
    releaseAt: "2026-11-08T17:00:00+09:00"
  },
  {
    id: "teaser-03",
    kind: "video",
    orient: "portrait",
    tag: "TEASER 03",
    title: "협업 좀 하랬더니",
    desc: "국장님·과장님의 초상권을 고려해, 제도팀 직원의 강아지가 대신 출연했습니다.",
    src: "assets/video/teaser3.mp4",
    thumb: "assets/img/teaser3-poster.webp",
    duration: "1:19",
    releaseAt: "2026-11-08T15:00:00+09:00"
  },
  {
    id: "teaser-02",
    kind: "video",
    orient: "portrait",
    tag: "TEASER 02",
    title: "연정국 lite — HOT DEBUT",
    desc: "연구정책국 연구제도팀이 준비한 두 번째 티저.",
    src: "assets/video/teaser2.mp4",
    thumb: "assets/img/teaser2-thumb.webp",
    duration: "0:25",
    releaseAt: "2026-11-02T09:00:00+09:00"
  },
  {
    id: "teaser-01",
    kind: "video",
    orient: "portrait",
    tag: "TEASER 01",
    title: "엄청난 놈이 온다",
    desc: "RDA LAB 첫 번째 티저. 2026 RDA혁신연구실 콘테스트의 역대급 포상을 예고합니다.",
    src: "assets/video/teaser1.mp4?v=11",
    thumb: "assets/img/teaser1-poster.webp?v=11",
    duration: "0:52",
    releaseAt: "2026-11-02T08:00:00+09:00"
  }
  // 새 티저: 아무 위치에 한 덩어리 추가하고 releaseAt(공개 일시)을 적는다. 격자에는 최신순(가장 최근 것이 맨 앞)으로 들어가고,
  // 메인(폰 목업)은 hero: true 가 붙은 영상(티저 01)으로 고정. 공개일을 미래로 적으면 그때까지 COMING SOON 으로 보인다.
  // 올릴 때마다 SITE.teasersLeft 를 1씩 줄인다.
];

/* 2025 아카이브 — 적힌 순서대로 고정 */
window.ARCHIVE = [
  {
    id: "award-microbe",
    group: "award",
    kind: "video",
    orient: "portrait",
    medal: "gold",
    lab: "미생물자원연구실",
    org: "국립농업과학원",
    prize: "국외출장",
    title: "RDA 최우수연구실상, 일본에서 배움으로 이어지다",
    desc: "2025 최우수 연구실 포상으로 다녀온 국외출장. 일본 NBRC(산업성미생물은행) 등 해외 미생물은행을 찾아 보존 기술과 연구 네트워크를 넓혔습니다.",
    src: "assets/video/microbe.mp4",
    thumb: "assets/img/microbe-photo.webp",
    thumbStyle: "floor",
    duration: "0:51"
  },
  {
    id: "award-livestock",
    group: "award",
    kind: "video",
    orient: "landscape",
    medal: "silver",
    lab: "가축개량연구실",
    org: "국립축산과학원",
    prize: "제주 워케이션",
    title: "가축개량연구실, 제주 워케이션",
    desc: "2025 우수 연구실 포상으로 다녀온 제주 워케이션. 제주 현장 연구기관을 방문하고 함께 시간을 보냈습니다.",
    src: "assets/video/livestock.mp4",
    thumb: "assets/img/livestock-poster.webp",
    duration: "0:40"
  },
  {
    id: "award-goguma",
    group: "award",
    kind: "cards",
    medal: "silver",
    lab: "고구마연구실",
    org: "국립식량과학원",
    prize: "제주 워케이션",
    title: "상 받은 연구실, 제주에서 협업을 찾다",
    desc: "2026. 2. 9.~11. 연구실원 8명이 제주 5곳을 방문해 현장 협업과 후속 과제를 논의했습니다.",
    pages: Array.from({ length: 8 }, (_, i) => `assets/cards/goguma-${String(i + 1).padStart(2, "0")}.webp`),
    ratio: "1 / 1"
  },
  {
    id: "award-fruit",
    group: "award",
    kind: "poster",
    medal: "silver",
    lab: "과수생산기반연구실",
    org: "국립원예특작과학원",
    prize: "장비구매비 지원",
    title: "부상으로 받은 대형 LiDAR, 지금 배송중",
    desc: "2025 우수 연구실 부상으로 대형 LiDAR 장비를 구매했습니다. 과수 수체 분석 등 연구에 쓰일 예정입니다.",
    pages: ["assets/cards/fruit-poster.webp"],
    ratio: "2 / 3"
  },
  {
    id: "case-leadership",
    group: "case",
    kind: "cards",
    lab: "우수사례 모음",
    org: "키워드로 보는 RDA혁신연구실",
    title: "실운영리더십",
    desc: "RDA혁신연구실 콘테스트에 진출한 전문연구실별 주요 콘텐츠 — 역할 정립, 업무분장, 품질관리, 조직문화, 공동비전.",
    pages: Array.from({ length: 7 }, (_, i) => `assets/cards/leadership-${String(i + 1).padStart(2, "0")}.webp`),
    ratio: "1 / 1",
    links: {
      4: [{ label: "홍승범 실장님 콘테스트 후기 보기", href: "https://brunch.co.kr/@seungbeomhong/71" }],
      7: [{ label: "이 페이지에서 발표자료 보기", action: "goto:slides" }]
    }
  },
  {
    id: "case-capacity",
    group: "case",
    kind: "cards",
    lab: "우수사례 모음",
    org: "키워드로 보는 RDA혁신연구실",
    title: "역량강화",
    desc: "현장직무교육, 인공지능 역량강화, 토크콘서트, 인적네트워크 전수, 멘토-멘티, 스터디 모임까지.",
    pages: Array.from({ length: 10 }, (_, i) => `assets/cards/capacity-${String(i + 1).padStart(2, "0")}.webp`),
    ratio: "1 / 1",
    links: {
      9: [{ label: "이 페이지에서 발표자료 보기", action: "goto:slides" }]
    }
  },
  ...[
    ["microbe", "gold", "미생물자원연구실", "국립농업과학원", "농업미생물은행(KACC) FOREVER", 25],
    ["livestock", "silver", "가축개량연구실", "국립축산과학원", "국가단위 가축 개량을 선도하는 가축개량연구실", 38],
    ["goguma", "silver", "고구마연구실", "국립식량과학원", "우리, 너무 열심히 일해버렸지 뭐야", 33],
    ["fruit", "silver", "과수생산기반연구실", "국립원예특작과학원", "10년을 앞서가는 RDA 혁신 연구실", 16]
  ].map(([k, medal, lab, org, title, n]) => ({
    id: `slides-${k}`,
    group: "slides",
    kind: "slides",
    medal,
    lab,
    org,
    title,
    desc: `2025 RDA혁신연구실 콘테스트 본선 발표자료 (${n}쪽).`,
    pages: Array.from({ length: n }, (_, i) => `assets/slides/${k}/p-${String(i + 1).padStart(2, "0")}.webp`),
    ratio: "16 / 9",
    pdf: `assets/pdf/${k}.pdf`
  }))
];
