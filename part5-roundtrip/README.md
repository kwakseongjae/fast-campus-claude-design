# RoundTrip

솔로 빌더(1인 기업가·사이드프로젝트 운영자·프리랜서)를 위한 **오프라인 모임 큐레이션 플랫폼**.
검증된 호스트와, 진짜 도움 되는 소수 정예 밋업·워크숍·데모데이를 연결합니다.

Next.js(App Router) · TypeScript · Tailwind CSS v4 로 만든 프론트엔드 퍼블리싱.
백엔드/실결제는 없으며, 데이터는 **JSON 시드 + localStorage**로 동작합니다.

## 실행

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 프로덕션 빌드
```

## 디자인 토큰

- 컬러: **Mistral 오렌지 → Raycast 불꽃 그라데이션** (`#FFB020 → #FA320F`, point `#FA520F`)
- 톤: "신뢰감 있는 친근함"
- 타이포: Pretendard
- 토큰/유틸리티는 `src/app/globals.css`의 `@theme` 블록에 정의 (`flame-*`, `ink`, `muted`, `canvas` 등)

## 라우트

| 라우트 | 설명 |
|---|---|
| `/` (`/meetups`) | 메인 홈 · 모임 피드 + 검색/필터(카테고리·지역·참가비·일정) |
| `/meetups/[id]` | 모임 상세 · 호스트·정보·후기·참가 CTA |
| `/meetups/[id]/apply` | 참가 신청 폼 |
| `/hosts` | 호스트 목록 · 정렬/검색/인증 필터 |
| `/hosts/[id]` | 호스트 프로필 · 개최 이력·평점·후기 |
| `/notifications` | 알림 설정 · 카테고리/채널 토글 |
| `/login`, `/signup` | 데모 로그인 / 회원가입(관심사 선택) |
| `/host/new` | 모임 개설 폼 (라이브 커버 미리보기) |
| `/my` | 마이페이지 · 신청 내역 / 북마크 / 내 정보 |
| `/not-found` | 404 |

## 구조

```
src/
  app/            # 라우트 (App Router)
  components/     # 재사용 컴포넌트 (카드·뱃지·아바타·폼·토글 등)
  data/           # JSON 시드 (categories · hosts · meetups · reviews)
  lib/
    types.ts      # 도메인 타입
    format.ts     # 포맷 유틸 (날짜·요금·그라데이션 등)
    store.ts      # JSON 시드 + localStorage CRUD + react 훅
```

### 컴포넌트 경계 (Convert 대비)

카드/뱃지/아바타/폼/토글 단위로 컴포넌트를 분리해 두었습니다.

- `MeetupCard`, `HostCard`, `ReviewCard` — 카드
- `CategoryBadge`, `VerifiedBadge`, `Pill` — 뱃지
- `Avatar`, `AvatarStack` — 아바타
- `RatingStars`, `Toggle`, `BookmarkButton`, `EmptyState` — 인터랙션
- `Nav`, `Footer` — 공통 레이아웃

> 데이터 모델·라우트는 그대로 두고 디자인만 교체하기 쉽도록 구조를 잡아두었습니다.
