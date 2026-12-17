# 🌊 해양·민물 생물 아카이브 (태블릿 공부방 전용)

초3 아드님이 집 공용 태블릿에서 **유튜브 앱·추천 영상·쇼츠로 새지 않고**
해양·민물 생물 영어 콘텐츠(영상·다큐·기사·논문·책)와 핵심 영단어만 보는 독립 웹페이지입니다.

- 주소: **https://bagni1108-maker.github.io/-/marine-bio/**
- 태블릿 브라우저에서 열고 **‘홈 화면에 추가’** → 주소창 없는 앱(PWA)처럼 열립니다.
- 영상은 외부 유튜브로 나가지 않고 **페이지 안 모달 플레이어(`youtube-nocookie.com/embed`)** 에서만 재생됩니다.
- 기사·책은 카드의 **`📄 요약·단어 크게`** 를 눌러 요약과 단어를 큰 화면으로 봅니다. 원문 링크는 시트 맨 아래에 작게, ‘외부 사이트’라고 표시해 둡니다.

## 파일 구성

| 파일 | 역할 |
| --- | --- |
| `index.html` | 앱 화면·스타일·동작 (카드는 `data.js`에서 자동 생성) |
| `data.js` | **콘텐츠 데이터** — 새 회차는 여기 배열 맨 앞에 추가 |
| `manifest.json` | 홈 화면 추가(standalone) 설정 |
| `icon-*.png` | 앱 아이콘 (`make_icons.py`로 재생성 가능) |

## 새 항목 추가 방법 (매주 토요일 오전 9:30 실행분)

1. `data.js`의 `window.ITEMS = [ ... ]` **맨 앞**에 새 항목을 추가합니다.
2. 항목 형식(반드시 5개 키 모두):

```js
{
  id: "20261220-deeplook-oarfish",        // 날짜-짧은영문이름, 중복 금지
  date: "2026-12-20",
  type: "video",                           // "video" | "article" | "book"
  habitat: "ocean",                        // "ocean" | "fresh"
  titleEn: "The Giant Oarfish...",
  titleKo: "산갈치 — 심해의 긴 리본 물고기",
  desc: "핵심 요약 2~3문장 (한국어).",
  meta: "영상 6분 · 영어 자막 추천 · 중급",
  url: "https://www.youtube.com/watch?v=XXXXXXXXXXX",  // 책이면 ""
  vocab: [
    { w: "oarfish", m: "산갈치 (긴 리본 모양의 심해어)" },
    { w: "……", m: "……" }
  ]
}
```

3. 커밋 후 푸시하면 GitHub Pages가 1분 안에 자동 반영합니다.

```bash
cd <repo>            # bagni1108-maker/- 저장소
git add marine-bio/data.js
git commit -m "해양생물 아카이브: 2026-12-20 회차 추가"
git push origin main
```

### 지켜야 할 규칙

- **`url`은 `watch?v=…`, `playlist?list=…`, 기사 원문 주소만.** 채널 주소(`/@채널명`)는
  임베드가 안 되므로 반드시 단일 영상 주소로 바꿔 넣습니다.
- 카드 버튼은 JS가 만들어 내므로 HTML을 손댈 필요가 없습니다. `target="_blank"`는
  기사 원문 링크 한 곳에만 씁니다(유튜브 링크에는 절대 쓰지 않음).
- 영상 주소는 넣기 전에 실제 재생 가능한지 확인: `https://www.youtube.com/oembed?url=<주소>&format=json` → 200.
- 항목 수가 계속 늘어나므로, 오래된 항목은 지우지 않아도 되지만 화면이 길어지면
  ‘봤어요’를 눌러 정리하도록 안내합니다.
