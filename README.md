# NUNU Talk

영어유치원에 다니는 유아와 또래 친구들이 방과 후 영어 회화를 게임처럼 즐기는 반응형 웹앱입니다.

## 학습 모드

- **YEONU Mode**: 상급자용. 완전한 문장, 이유 설명, 추가 질문을 연습합니다.
- **JUNU Mode**: 초급자용. 짧은 문장 모델과 선택지를 사용해 자신 있게 말합니다.
- **Brothers Mode**: 두 명이 서로 영어로 말하고 듣는 전용 협동 게임 모드입니다.

학습자 이름과 모드는 분리되어 있습니다. 기본 이름은 `YEONU`, `JUNU`이며 첫 화면에서 다른 친구의 이름도 추가할 수 있습니다. 이름과 진행 상황은 현재 브라우저의 로컬 저장소에 저장됩니다.

## 주요 기능

- 첫 화면의 `처음이신가요? 한글 사용법 보기` 링크
- 8개 영어 이야기와 이야기마다 다른 4단계 회화 퀘스트
- 단서 수집, 순서 맞추기 등 스토리별 미니게임
- 질문하기, 설명하기, 비교하기, 계획하기, 격려하기 등의 회화 목표
- 브라우저 음성 인식과 영어 음성 재생
- AI 진행자의 영어 안내, 반응, 후속 질문
- OpenAI Responses API를 이용한 실제 NUBI 회화와 스토리 피드백
- 입력·출력 안전 검사, 보호자 확인, 요청 횟수 제한과 시나리오 폴백
- 별, 보석, Talk XP, 콤보, 배지와 아이템 보상
- 현재 장면에 맞춘 보호자 `Tutoring` 모드
- 아이별 보호자 학습 리포트와 최근 7일 활동 그래프
- AI 동의 검토·철회와 아이별 리포트 초기화
- 홈 화면에 설치할 수 있는 PWA와 기본 오프라인 캐시
- 데스크톱, 태블릿, 모바일 반응형 화면

## 2인 전용 협동 아케이드

Brothers Mode는 혼자 하는 스토리를 함께 푸는 방식이 아니라, 두 플레이어가 서로 영어를 사용해야 진행되는 별도 게임입니다.

- **Secret Picture**: 한 명이 영어로 그림을 묘사하고 다른 한 명이 맞힙니다.
- **Story Chain**: 번갈아 영어 문장을 더해 이야기를 완성합니다.
- **Mission Control**: 한 명이 영어로 길을 안내하고 다른 한 명이 경로를 선택합니다.
- **Reason Battle**: 서로 다른 의견과 이유를 영어로 말합니다.

각 턴에는 기기 넘기기 화면, 역할 교대, AI 심판 안내, 팀 점수와 English Power가 포함됩니다. 마이크를 사용할 수 없는 환경에서는 `Use model line`으로 예시 문장을 연습할 수 있습니다.

## 실행

```powershell
node server.mjs
```

브라우저에서 `http://127.0.0.1:4173`을 엽니다. 음성 인식 지원 여부와 마이크 권한은 브라우저 환경에 따라 다릅니다. 지원하지 않는 환경에서도 예시 문장과 선택지로 전체 흐름을 체험할 수 있습니다.

`index.html`을 파일로 직접 열어도 스토리 모드는 작동하지만, 실제 AI 대화는 서버 주소로 접속해야 사용할 수 있습니다.

## 보호자 센터

앱 오른쪽 위의 `▣` 버튼이나 첫 화면 한글 사용법의 `보호자 센터 열기`를 누르면 접근할 수 있습니다.

- YEONU, JUNU 및 추가된 친구별 리포트
- 영어 말하기, 완료 스토리, 미니게임, 협동 게임 집계
- 최근 7일 학습 활동 그래프
- 가장 많이 연습한 회화 기술과 다음 스토리 추천
- AI 동의 상태 확인과 즉시 철회
- 두 번 확인해야 실행되는 개별 리포트 초기화

리포트와 동의 여부는 현재 브라우저의 로컬 저장소에만 보관됩니다.

## 모바일 앱처럼 설치

`http://127.0.0.1:4173` 또는 HTTPS로 배포된 주소에서 보호자 센터를 열고 `앱 설치`를 누릅니다. 브라우저가 설치 버튼을 제공하지 않으면 브라우저 메뉴의 `홈 화면에 추가` 또는 `앱 설치`를 사용합니다.

서비스 워커는 앱 화면, 스토리 코드, 스타일과 아이콘을 캐시합니다. OpenAI API 요청은 캐시하지 않으며 오프라인에서는 시나리오형 스토리 기능을 사용합니다.

## 실제 AI 대화 활성화

OpenAI API 키는 브라우저 코드나 `index.html`에 넣지 않습니다. 서버를 실행하는 PowerShell에서만 환경 변수로 지정합니다.

```powershell
$env:OPENAI_API_KEY="YOUR_OPENAI_API_KEY"
$env:OPENAI_MODEL="gpt-5.6"
$env:NUNU_SAFETY_SALT="긴-무작위-문자열"
node server.mjs
```

`OPENAI_API_KEY`가 없거나 API 호출에 실패하면 앱은 기존의 안전한 시나리오형 스토리 모드로 자동 전환됩니다. `NUNU_AI_ENABLED=false`를 설정하면 키가 있어도 AI 호출을 끌 수 있습니다.

구현된 안전 장치:

- API 키를 서버에서만 사용
- 보호자가 확인하기 전에는 실제 AI 호출 차단
- `omni-moderation-latest`를 이용한 입력·출력 검사
- 최대 35단어의 짧고 연령에 맞는 영어 답변
- 이름·학교·주소·연락처 등 개인정보 질문 금지
- 브라우저별 익명 식별자를 해시한 `safety_identifier`
- 서버에 대화 내용을 저장하지 않고 API 요청에 `store: false` 적용
- IP 기준 10분당 30회 제한
- 최대 6개 대화 턴만 브라우저 메모리에 유지

## 아동용 서비스 공개 전 확인

현재 보호자 확인창은 프로토타입용 로컬 확인 절차이며 법률상 동의 체계를 대신하지 않습니다. 13세 미만 아동의 개인정보를 OpenAI API로 처리하려면 공개 운영 전에 OpenAI의 Zero Data Retention 요건과 운영 국가의 보호자 동의·아동 개인정보 법률을 반드시 검토해야 합니다.

- [OpenAI Under 18 API Guidance](https://developers.openai.com/api/docs/guides/safety-checks/under-18-api-guidance)
- [OpenAI Safety best practices](https://developers.openai.com/api/docs/guides/safety-best-practices)
- [OpenAI Moderation guide](https://developers.openai.com/api/docs/guides/moderation)

## 광고 적용 전 확인

아동 대상 서비스에 광고를 적용할 때는 실제 광고 코드를 넣기 전에 다음을 확인해야 합니다.

1. 개인정보 처리방침과 확인 가능한 보호자 동의 절차
2. Google의 아동 대상 연령 처리 설정
3. 맞춤 광고와 리마케팅 비활성화
4. 학습 버튼과 명확히 구분된 보호자 영역 중심 광고 배치
5. 운영 국가의 아동 개인정보 및 광고 관련 법률 검토

현재 공개 베타에는 광고, 분석 스크립트, 제3자 추적 픽셀이 없습니다. AdSense 게시자 ID가 정해지기 전에는 `ads.txt`를 만들지 않습니다.

## 공개 베타 빌드

현재 Sites 공개 베타는 AI 키가 없는 Story Mode Workers 빌드입니다. 기존 앱 파일은 `dist/client/`, 경량 상태 API와 정적 자산 라우터는 `dist/server/index.js`로 생성됩니다. `/api/health`와 `/api/ai/status`는 Story Mode 상태를 반환합니다. 동적 AI 라우트는 Next.js 16과 OpenNext용 소스로 함께 유지합니다.

```powershell
pnpm install
pnpm run build
pnpm run build:next
pnpm run build:worker
```

- `/` → 기존 `index.html`
- `/api/health` → 서비스 및 AI 준비 상태
- `/api/ai/status` → AI 사용 가능 여부
- `/api/ai/turn` → 동적 서버 배포에서 보호자 동의 헤더가 필요한 AI 대화
- `/parents.html` → 보호자 사용 안내
- `/privacy.html` → 공개 베타 개인정보·안전 안내

운영 환경에 API 키가 없거나 `NUNU_AI_ENABLED=false`이면 모든 학습 기능은 안전한 Story Mode로 작동합니다. 실제 AI 대화는 OpenNext 동적 런타임 검증과 아동용 운영 동의 절차를 마친 뒤 활성화합니다. 운영 비밀값은 `.env`나 Git에 저장하지 않고 호스팅 환경 변수로만 설정합니다.

## GitHub Pages

공개 테스트 주소는 `https://redpain01-dev.github.io/nunu-talk/`입니다. `main` 브랜치에 변경사항이 반영되면 `.github/workflows/pages.yml`이 `dist/client/`을 자동 배포합니다.

GitHub Pages는 정적 호스팅이므로 현재는 Story Mode로 작동합니다. 실제 AI 대화는 별도의 안전한 서버 API를 연결한 뒤 활성화합니다.
