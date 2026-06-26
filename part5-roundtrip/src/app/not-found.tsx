import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center sm:px-6">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-flame-50 text-flame-500">
        <Compass size={30} />
      </div>
      <p className="mt-6 text-5xl font-extrabold flame-text">404</p>
      <h1 className="mt-2 text-xl font-bold text-ink">
        길을 잃으셨네요
      </h1>
      <p className="mt-2 leading-relaxed text-muted">
        찾으시는 페이지가 없거나 옮겨졌어요. 다시 모임을 둘러보러 갈까요?
      </p>
      <div className="mt-7 flex gap-3">
        <Link href="/" className="btn btn-primary">
          모임 피드로
        </Link>
        <Link href="/hosts" className="btn btn-secondary">
          호스트 보기
        </Link>
      </div>
    </div>
  );
}
