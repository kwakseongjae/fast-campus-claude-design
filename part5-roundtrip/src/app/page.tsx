import Link from "next/link";
import { Feed } from "@/components/Feed";

export default function HomePage() {
  return (
    <div>
      {/* hero */}
      <section className="relative overflow-hidden border-b-2 border-[#c4ccd6] bg-gradient-to-b from-flame-100 via-flame-50 to-[#e9edf2]">
        <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <span className="inline-flex items-center gap-1 rounded-[2px] border border-flame-200 bg-flame-50 px-2.5 py-1 text-sm font-bold text-flame-700">
            ☞ 1인 기업가 · 프리랜서 전용 모임 커뮤니티
          </span>
          <h1 className="mt-5 max-w-2xl text-3xl font-extrabold leading-[1.2] text-ink sm:text-4xl">
            혼자 일하는 당신을 위한
            <br />
            오프라인 모임 커뮤니티, <span className="flame-text">라운드트립!</span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
            1인 기업가 · 사이드프로젝트 운영자 · 프리랜서를 위한 오프라인 모임
            모음입니다. 믿을 수 있는 호스트가 진행하는 소수 정예 밋업 · 워크숍 ·
            데모데이를 지금 바로 만나보세요!
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-2">
            <Link href="#feed" className="btn btn-primary">
              모임 둘러보기 »
            </Link>
            <Link href="/host/new" className="btn btn-secondary">
              + 모임 개설하기
            </Link>
          </div>

          <dl className="mt-10 grid max-w-2xl grid-cols-3 gap-4">
            <Stat emoji="🔒" value="검증된 호스트" label="인증 마크 확인" />
            <Stat emoji="👍" value="소수 정예" label="진짜 도움되는 모임" />
            <Stat emoji="★" value="후기 · 이력" label="으로 쌓는 신뢰" />
          </dl>
        </div>
      </section>

      {/* feed */}
      <section
        id="feed"
        className="mx-auto max-w-6xl scroll-mt-20 px-4 py-12 sm:px-6"
      >
        <div className="mb-6">
          <h2 className="border-l-4 border-flame-500 pl-3 text-xl font-extrabold text-ink">
            지금 모집 중인 모임
          </h2>
          <p className="mt-1.5 text-muted">
            카테고리 · 지역 · 참가비로 나에게 맞는 모임을 찾아보세요.
          </p>
        </div>
        <Feed />
      </section>
    </div>
  );
}

function Stat({
  emoji,
  value,
  label,
}: {
  emoji: string;
  value: string;
  label: string;
}) {
  return (
    <div className="flex items-start gap-2">
      <span className="text-xl leading-none">{emoji}</span>
      <div>
        <dt className="text-sm font-extrabold text-ink">{value}</dt>
        <dd className="text-xs text-muted">{label}</dd>
      </div>
    </div>
  );
}
