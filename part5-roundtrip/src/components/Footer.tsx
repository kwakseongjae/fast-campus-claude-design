import Link from "next/link";
import { Flame } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg flame-gradient text-white">
              <Flame size={16} fill="currentColor" strokeWidth={0} />
            </span>
            <span className="text-base font-extrabold text-ink">
              Round<span className="flame-text">Trip</span>
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            솔로 빌더를 위한 오프라인 모임 큐레이션. 검증된 호스트와, 진짜 도움
            되는 소수 정예 모임을 연결합니다.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold text-ink">둘러보기</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <Link href="/" className="hover:text-flame-600">
                모임 피드
              </Link>
            </li>
            <li>
              <Link href="/hosts" className="hover:text-flame-600">
                호스트 목록
              </Link>
            </li>
            <li>
              <Link href="/host/new" className="hover:text-flame-600">
                모임 개설하기
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-ink">내 계정</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <Link href="/my" className="hover:text-flame-600">
                마이페이지
              </Link>
            </li>
            <li>
              <Link href="/notifications" className="hover:text-flame-600">
                알림 설정
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-flame-600">
                로그인
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-5 text-xs text-faint sm:px-6">
          © 2026 RoundTrip · 강의용 데모 서비스
        </div>
      </div>
    </footer>
  );
}
