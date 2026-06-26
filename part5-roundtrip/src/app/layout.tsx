import type { Metadata } from "next";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "RoundTrip — 솔로 빌더를 위한 모임 큐레이션",
  description:
    "1인 기업가·사이드프로젝트 운영자·프리랜서를 위한 오프라인 모임 큐레이션 플랫폼. 검증된 호스트와 소수 정예 밋업·워크숍·데모데이를 연결합니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="flex min-h-screen flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
