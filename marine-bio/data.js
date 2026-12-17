/* ============================================================
   해양·민물 생물 아카이브 — 콘텐츠 데이터
   ------------------------------------------------------------
   새 회차 항목은 아래 배열의 **맨 앞**에 추가합니다. (최신이 위로)
   항목 형식:
     {
       id: "YYYYMMDD-짧은영문이름",     // 중복 없이
       date: "YYYY-MM-DD",
       type: "video" | "article" | "book",
       habitat: "ocean" | "fresh",
       titleEn: "영어 제목",
       titleKo: "한국어 제목",
       desc: "핵심 요약 (2~3문장, 한국어)",
       meta: "분량·출처·난이도 한 줄",
       url: "유튜브 영상이면 watch?v=... 또는 playlist?list=... / 기사면 원문 주소 / 책이면 빈 문자열",
       vocab: [ { w: "영단어", m: "뜻 풀이" }, ... 5개 ]
     }
   영상은 이 페이지 안에서 youtube-nocookie 임베드로만 재생됩니다.
   ============================================================ */

window.ITEMS = [
  {
    id: "20261217-bizarre-ultrablack",
    date: "2026-12-17",
    type: "video",
    habitat: "ocean",
    titleEn: "How Are These Beasts Blacker Than Black? (Bizarre Beasts)",
    titleKo: "빛을 99.9% 흡수하는 초흑색 심해 아귀의 비밀",
    desc: "MBARI 연구팀이 발견한 16종의 초흑색 심해어 이야기. 멜라닌 소체 배열로 빛을 가두는 생물학적 나노 구조를 논문 기반으로 풀어냅니다.",
    meta: "영상 11분 · 영어 자막 추천 · 중상급",
    url: "https://www.youtube.com/watch?v=aG06yKwabac",
    vocab: [
      { w: "anglerfish", m: "아귀 (머리 위 발광 미끼를 가진 심해어)" },
      { w: "reflectance", m: "반사율 (빛을 튕겨내는 정도)" },
      { w: "melanosome", m: "멜라닌 소체 (색소를 만드는 세포 소기관)" },
      { w: "camouflage", m: "위장, 보호색" },
      { w: "bioluminescence", m: "생물발광 (스스로 빛을 내는 현상)" }
    ]
  },
  {
    id: "20261217-deeplook-catfish",
    date: "2026-12-17",
    type: "video",
    habitat: "fresh",
    titleEn: "Upside-Down Catfish Doesn't Care What You Think (Deep Look)",
    titleKo: "배를 위로 하고 거꾸로 헤엄치는 아프리카 메기",
    desc: "수면 바로 아래 용존 산소와 먹이를 가장 효율적으로 먹기 위해 3,500만 년 동안 거꾸로 진화한 민물 메기의 역발상 생존 전략.",
    meta: "영상 4분 · 4K 매크로 · 중급",
    url: "https://www.youtube.com/watch?v=eurCBOJMrsE",
    vocab: [
      { w: "swim bladder", m: "부레 (물고기가 뜨고 가라앉는 공기 주머니)" },
      { w: "buoyancy", m: "부력 (물속에서 뜨는 힘)" },
      { w: "gill", m: "아가미" },
      { w: "oxygen", m: "산소" },
      { w: "countershading", m: "명암역전 (등은 어둡고 배는 밝은 위장 무늬)" }
    ]
  },
  {
    id: "20261217-bizarre-gar",
    date: "2026-12-17",
    type: "video",
    habitat: "fresh",
    titleEn: "Meet the Air-Breathing Fish with Poisonous Eggs (Bizarre Beasts)",
    titleKo: "공기로 숨 쉬고 알에는 독을 품은 민물고기 '가아(Gar)'",
    desc: "산소가 부족한 늪과 강에서도 부레로 공기를 마시며 살아남고, 포식자를 막기 위해 독성 알을 낳는 고대 민물고기 계통 이야기.",
    meta: "영상 7분 · 영어 자막 추천 · 중상급",
    url: "https://www.youtube.com/watch?v=Bcz67-n4GZg",
    vocab: [
      { w: "freshwater", m: "민물, 담수" },
      { w: "brackish water", m: "기수 (민물과 바닷물이 섞이는 곳)" },
      { w: "adaptation", m: "적응 (환경에 맞게 변하는 것)" },
      { w: "spawn", m: "알을 낳다, 산란하다" },
      { w: "roe", m: "물고기의 알" }
    ]
  },
  {
    id: "20261217-mbari-intothedeep",
    date: "2026-12-17",
    type: "video",
    habitat: "ocean",
    titleEn: "Into the Deep — MBARI Deep-Sea Exploration Playlist",
    titleKo: "실제 해양연구소(MBARI) 심해 로봇 탐사 영상 모음",
    desc: "머리가 투명한 배럴아이 피쉬, 스스로 빛을 내는 심해 생물 등 진짜 해양생물학자들이 촬영한 4K 심해 탐사 9편.",
    meta: "영상 9편(각 5~10분) · 실제 연구소",
    url: "https://www.youtube.com/playlist?list=PL8y7x0SoYxpdk26lvOp8D5TxfhrR78Pmz",
    vocab: [
      { w: "midnight zone", m: "수심 1,000m 이하 빛이 없는 심해층" },
      { w: "twilight zone", m: "약한 빛만 닿는 수심 200~1,000m 구간" },
      { w: "hydrothermal vent", m: "심해 열수구 (뜨거운 물이 솟는 해저 틈)" },
      { w: "expedition", m: "탐사, 원정" },
      { w: "transparent", m: "투명한 (배럴아이 물고기 머리처럼)" }
    ]
  },
  {
    id: "20261217-deeplook-mudskipper",
    date: "2026-12-17",
    type: "video",
    habitat: "fresh",
    titleEn: "These Mudskipper Fins Were Made For Walking (Deep Look)",
    titleKo: "지느러미로 걷고 피부로 숨 쉬는 말뚝망둥어",
    desc: "물 밖 갯벌에서 생활하며 눈을 깜빡여 촉촉하게 유지하는 모습에서 육상 동물의 진화 단서를 찾는 초근접 관찰 영상.",
    meta: "영상 4분 · 4K 매크로 · 중급",
    url: "https://www.youtube.com/watch?v=CJl_relCddQ",
    vocab: [
      { w: "mudskipper", m: "말뚝망둥어 (갯벌을 기어 다니는 물고기)" },
      { w: "amphibious", m: "양서류의, 물과 땅 양쪽에서 사는" },
      { w: "fin", m: "지느러미" },
      { w: "mudflat", m: "갯벌" },
      { w: "predator", m: "포식자 (다른 동물을 잡아먹는 동물)" }
    ]
  },
  {
    id: "20261217-natgeo-shark-tuna",
    date: "2026-12-17",
    type: "video",
    habitat: "ocean",
    titleEn: "Shark vs. Tuna (National Geographic Full Episode)",
    titleKo: "대서양 어센션섬, 거대한 황다랑어와 상어 떼의 추격전",
    desc: "바다에서 가장 빠른 물고기 중 하나인 황다랑어가 수천 마리 상어 사이에서 어떻게 살아남는지 보여주는 박진감 넘치는 정통 다큐.",
    meta: "다큐 44분 · 풀 에피소드 · 영어",
    url: "https://www.youtube.com/watch?v=qAG2SkTPltw",
    vocab: [
      { w: "yellowfin tuna", m: "황다랑어 (참치의 한 종류)" },
      { w: "food chain", m: "먹이 사슬" },
      { w: "migrate", m: "계절이나 먹이를 따라 이동(회유)하다" },
      { w: "school of fish", m: "물고기 떼" },
      { w: "prey", m: "먹잇감" }
    ]
  },
  {
    id: "20261217-article-snexplores-freshwater",
    date: "2026-12-17",
    type: "article",
    habitat: "fresh",
    titleEn: "Freshwater fish are in trouble: Here's how we can help them",
    titleKo: "민물고기가 사라지고 있다 — 연구 논문으로 본 댐과 강의 생태계",
    desc: "메콩강 톤레삽 호수 민물고기가 2003년 대비 12% 수준으로 줄어든 논문(Science of the Total Environment)을 쉽게 풀어쓴 과학 기사.",
    meta: "기사 · Science News Explores · 논문 소개",
    url: "https://www.snexplores.org/article/freshwater-fish-threats-solutions",
    vocab: [
      { w: "ecosystem", m: "생태계" },
      { w: "habitat", m: "서식지" },
      { w: "decline", m: "감소하다, 줄어들다" },
      { w: "conservation", m: "자연 보전, 보호" },
      { w: "watershed", m: "유역 (강물이 모여 흐르는 전체 지역)" }
    ]
  },
  {
    id: "20261217-article-mongabay-climate",
    date: "2026-12-17",
    type: "article",
    habitat: "fresh",
    titleEn: "Earth's freshwater fish face harsh new climate challenges, researchers warn",
    titleKo: "기후 변화로 바뀌는 강과 호수 물고기들의 서식지 (Nature 논문 기반)",
    desc: "미국 3,000여 하천 30년 데이터를 분석한 Nature 논문을 바탕으로, 수온 상승이 냉수성 어종과 열대 호수에 미치는 영향을 다룬 심층 기사.",
    meta: "기사 · Mongabay · 최신 연구(Nature)",
    url: "https://news.mongabay.com/2025/12/earths-freshwater-fish-face-harsh-new-climate-challenges-researchers-warn/",
    vocab: [
      { w: "species richness", m: "종 풍부도 (한 곳에 사는 생물 종의 다양성)" },
      { w: "cold-water fish", m: "냉수성 어종 (찬물에 사는 물고기)" },
      { w: "stratification", m: "성층화 (호수의 따뜻한 위층과 찬 아래층이 나뉘는 현상)" },
      { w: "nutrient", m: "영양분" },
      { w: "biodiversity", m: "생물 다양성" }
    ]
  },
  {
    id: "20261217-article-natgeo-megafish",
    date: "2026-12-17",
    type: "article",
    habitat: "fresh",
    titleEn: "The 24-hour hotline helping save the world's biggest freshwater fish",
    titleKo: "메콩강 거대 메기를 구하는 24시간 생물학자 핫라인",
    desc: "어류학자 젭 호건 팀과 캄보디아 어부들이 앱과 핫라인으로 멸종위기 대형 민물고기 92마리를 구조·방류한 생생한 현장 르포.",
    meta: "기사 · National Geographic · 현장 르포",
    url: "https://www.nationalgeographic.com/animals/article/rescue-hotline-saving-mekong-river-megafish",
    vocab: [
      { w: "critically endangered", m: "멸종 위기 등급 '위급'" },
      { w: "bycatch", m: "혼획 (다른 고기를 잡다가 우연히 함께 잡히는 것)" },
      { w: "tag and release", m: "표식(태그)을 달아 다시 방류하기" },
      { w: "giant catfish", m: "자이언트 메기 (대형 메기)" },
      { w: "inland fishery", m: "내수면(강·호수) 어업" }
    ]
  },
  {
    id: "20261217-book-whyfish",
    date: "2026-12-17",
    type: "book",
    habitat: "ocean",
    titleEn: "Why Fish Don't Exist — Lulu Miller (물고기는 존재하지 않는다)",
    titleKo: "어류 분류학자 데이비드 스타 조던 평전 · 과학 에세이",
    desc: "19세기 물고기 2,500여 종을 분류한 어류학자의 빛과 그림자, 그리고 '어류라는 하나의 범주는 없다'는 분기학 이야기를 담은 명저. (원서/번역서 모두 출간)",
    meta: "책 · 영어 원서 / 한국어판(곰출판)",
    url: "",
    vocab: [
      { w: "taxonomy", m: "분류학 (생물을 체계적으로 나누는 학문)" },
      { w: "specimen", m: "표본 (연구용으로 보존한 생물)" },
      { w: "evolution", m: "진화" },
      { w: "cladistics", m: "분기학 (공통 조상을 기준으로 생물을 분류)" },
      { w: "category", m: "범주, 분류" }
    ]
  },
  {
    id: "20261217-book-sharklady",
    date: "2026-12-17",
    type: "book",
    habitat: "ocean",
    titleEn: "Shark Lady — Jess Keating (샤크 레이디)",
    titleKo: "상어를 사랑한 최초의 여성 어류학자 유지니 클라크 실화",
    desc: "상어가 흉측한 괴물이 아니라 기억력과 지능을 가진 생명체임을 증명한 연구자의 전기. 영어 원서로 가볍게 읽기 좋습니다.",
    meta: "책 · 영어 원서(AR 3~4) / 한국어판",
    url: "",
    vocab: [
      { w: "ichthyologist", m: "어류학자 (물고기를 전문으로 연구하는 과학자)" },
      { w: "marine biologist", m: "해양생물학자" },
      { w: "scuba diving", m: "스쿠버 다이빙" },
      { w: "aquarium", m: "수족관" },
      { w: "fearless", m: "두려움이 없는, 용감한" }
    ]
  },
  {
    id: "20261217-wildkratts-ocean",
    date: "2026-12-17",
    type: "video",
    habitat: "ocean",
    titleEn: "You Won't Believe What Seahorse Dads Can Do! (Wild Kratts)",
    titleKo: "아기 해마를 낳는 건 아빠? — 크랫 형제의 해마 탐험",
    desc: "실제 동물학자 크랫 형제의 모험 애니메이션. 수컷 해마가 알을 품어 새끼를 낳는 신기한 생태를 짧고 쉬운 영어로 보여 줍니다.",
    meta: "만화 영상 1분 45초 · 초등 영어 듣기 · 쉬움",
    url: "https://www.youtube.com/watch?v=7HPpllFSqTA",
    vocab: [
      { w: "creature", m: "생물, 생명체" },
      { w: "rescue", m: "구출하다" },
      { w: "activate", m: "작동시키다, 활성화하다" },
      { w: "seahorse", m: "해마" },
      { w: "transform", m: "변신하다, 변형하다" }
    ]
  }
];
