# 🌊 해양·민물 생물 아카이브 (태블릿 공부방 전용)

초3 아드님이 집 공용 태블릿에서 **유튜브 앱·추천 영상·쇼츠로 새지 않고**
해양·민물 생물 영어 콘텐츠(영상·다큐·기사·논문·책)와 핵심 영단어만 보는 독립 웹페이지입니다.

- 주소: **https://bagni1108-maker.github.io/-/marine-bio/**
- 화면 맨 위 탭으로 **📚 아카이브**(영상·기사 목록)와 **🐟 어종 도감**(어종 이름·특징 한눈에)을 오갑니다.
- 태블릿 브라우저에서 열고 **‘홈 화면에 추가’** → 주소창 없는 앱(PWA)처럼 열립니다.
- 영상은 외부 유튜브로 나가지 않고 **페이지 안 모달 플레이어(`youtube-nocookie.com/embed`)** 에서만 재생됩니다.
- 기사·책은 카드의 **`📄 요약·단어 크게`** 를 눌러 요약과 단어를 큰 화면으로 봅니다. 원문 링크는 시트 맨 아래에 작게, ‘외부 사이트’라고 표시해 둡니다.
- 같은 목록이 피클 미니앱(`mini-apps/marine-bio/index.html`)에도 들어 있습니다.

## 파일 구성

| 파일 | 역할 |
| --- | --- |
| `index.html` | 앱 화면·스타일·동작 (아카이브 카드는 `data.json`에서 자동 생성, 어종 도감은 `index.html` 안의 `GUIDE` 배열) |
| `data.json` | **콘텐츠 데이터** — 새 회차는 배열 맨 앞에 추가 |
| `manifest.json` | 홈 화면 추가(standalone) 설정 |
| `sw.js` | 설치형(PWA) 요건용 서비스 워커 — 캐시 없이 네트워크 그대로 통과 |
| `audio/` | 영어 음성 mp3 — `words.mp3`(단어 스프라이트), `species.mp3`(도감 영문명 스프라이트), `a-<id>.mp3`(카드별 영어 본문) |
| `icon-*.png` | 앱 아이콘 (`make_icons.py`로 재생성 가능) |

## 🔊 음성 (2026-12-17 추가)

- 단어 옆 `🔊` → 원어민 발음(`en-US`). 도감의 영문명 옆 `🔊`도 같은 방식입니다.
- 카드의 `🔊 읽어주기` / `🔊 기사 읽어주기` → 영어 본문 요약(4~6문장) 시트가 열리고 바로 읽어 줍니다. `⏹ 멈춤`, `0.8x`/`1.0x` 속도(선택은 기기에 저장).
- 소리는 mp3 파일에서 나오고, 파일이 없는 카드는 브라우저 내장 음성(TTS)으로 대신 읽습니다. 그래서 `data.json`에 `enRead`만 넣고 mp3를 아직 만들지 않아도 소리는 납니다.
- mp3는 `work-marine/audio-build/gen_audio.py`로 만듭니다(단어·영문명은 80개 파일 제한 때문에 스프라이트 한 파일에 이어 붙이고, 시작·끝 시각은 페이지 안의 `MB_WORDS`/`MB_SPECIES`에 들어 있습니다). 새 항목을 넣은 뒤 그 스크립트를 실행하고 `audio/`를 커밋하세요.

## 🐟 어종 도감 (26종)

탭에서 `🐟 어종 도감`을 고르면 어종별로 **한국어명·영문명·학명·서식지(해양/심해/민물/기수)·몸길이·특징·핵심 생존 전략**을 카드로 봅니다.
위쪽 검색창(한글·영문·학명)과 서식지 칩으로 걸러 볼 수 있고, `▶ 아카이브에서 보기`를 누르면 그 어종을 다룬 영상·기사 카드로 이동합니다.

- 데이터 위치: `index.html` 안의 `const GUIDE = [ ... ]` (아카이브 `data.json`과 별개)
- 한 종 추가는 배열의 해당 서식지 묶음(`# ---- 해양 ----` 등)에 한 줄 추가하면 됩니다:

```json
{ "ko": "산갈치", "en": "Giant oarfish", "latin": "Regalecus glesne", "hab": "ocean",
  "size": "최대 8m", "feat": "리본처럼 긴 몸과 은색 반사면", "strat": "반사광으로 몸을 숨기고 위협을 받으면 꼬리를 자름",
  "link": "" }
```

- `hab`은 `ocean` | `deep` | `fresh` | `brackish`, `link`는 이어 줄 아카이브 항목의 `id`(없으면 `""`)
- 위쪽 칩의 개수 표시(전체·해양·심해·민물·기수)는 고정 글자라, 종을 늘리면 `#guideHabRow`의 숫자도 같이 고쳐 주세요.
- 같은 목록이 피클 미니앱(`mini-apps/marine-bio/index.html`)의 `GUIDE`에도 들어 있으니 두 곳을 같이 맞춥니다.

## 새 항목 추가 방법

`data.json`은 **JSON 배열**입니다. 맨 앞 항목의 `{` 바로 뒤에 새 항목을 넣습니다.

```json
{
  "id": "20261220-deeplook-oarfish",
  "date": "2026-12-20",
  "type": "video",
  "habitat": "ocean",
  "titleEn": "The Giant Oarfish, the Longest Bony Fish",
  "titleKo": "산갈치 — 심해의 긴 리본 물고기",
  "desc": "핵심 요약 2~3문장 (한국어).",
  "meta": "영상 6분 · 영어 자막 추천 · 중급",
  "url": "https://www.youtube.com/watch?v=XXXXXXXXXXX",
  "vocab": [
    { "w": "oarfish", "m": "산갈치 (긴 리본 모양의 심해어)" },
    { "w": "……", "m": "……" },
    { "w": "……", "m": "……" },
    { "w": "……", "m": "……" },
    { "w": "……", "m": "……" }
  ]
}
```

- `type`: `video` | `article` | `book`, `habitat`: `ocean` | `fresh`
- `vocab`은 반드시 5개, 각 `{ "w", "m" }`
- 책이면 `url`은 `""` (빈 문자열)
- 넣은 뒤 반드시 문법 확인: `python3 -m json.tool data.json > /dev/null`

### 배포

```bash
git add marine-bio/data.json
git commit -m "해양생물 아카이브: 2026-12-20 회차 추가"
git pull --rebase origin main   # 같은 저장소에 다른 작업이 올라와 있으면 먼저
git push origin main
```

푸시 후 1~2분이면 https://bagni1108-maker.github.io/-/marine-bio/ 에 반영됩니다.

### 지켜야 할 규칙

- **`url`은 `watch?v=…`, `playlist?list=…`, 기사 원문 주소만.** 채널 주소(`/@채널명`)는
  임베드가 안 되므로 반드시 단일 영상 주소로 바꿔 넣습니다.
- 아카이브 카드와 버튼은 페이지가 자동으로 만들므로 새 회차만 넣을 때는 `index.html`을 손대지 않습니다(어종 도감을 고칠 때만 `GUIDE` 배열을 수정).
  `target="_blank"`는 기사 원문 링크 한 곳에만 씁니다(유튜브 링크에는 절대 쓰지 않음).
- 영상 주소는 넣기 전에 실제 영상인지 확인: `https://www.youtube.com/oembed?url=<주소>&format=json` → 200.
- 화면이 길어지면 아드님이 ‘봤어요’로 정리하므로, 오래된 항목을 꼭 지울 필요는 없습니다.

## 이 저장소의 다른 앱

`bagni1108-maker/-` 저장소에는 이 앱 말고도 `plate-ten`(번호판 10), `bingo.html`, `eng.html` 등
어머님의 학습용 페이지가 함께 들어 있습니다. 이 폴더(`marine-bio/`)만 고치면 다른 앱은 그대로입니다.
