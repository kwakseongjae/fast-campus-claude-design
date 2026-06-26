"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Flame, Menu, X } from "lucide-react";
import { getUser, useStore } from "@/lib/store";
import { Avatar } from "./Avatar";

const LINKS = [
  { href: "/", label: "둘러보기" },
  { href: "/hosts", label: "호스트" },
  { href: "/notifications", label: "알림" },
];

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const user = useStore(() => getUser());

  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-t-[3px] border-t-flame-500 border-b-2 border-b-[#9aa6b4] bg-gradient-to-b from-white to-[#dde2e9]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-[3px] border border-[#c2400a] flame-gradient text-white">
            <Flame size={17} fill="currentColor" strokeWidth={0} />
          </span>
          <span className="text-lg font-extrabold text-ink">
            Round<span className="flame-text">Trip</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive(l.href)
                  ? "bg-flame-50 text-flame-600"
                  : "text-muted hover:bg-stone-100 hover:text-ink"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link href="/host/new" className="btn btn-secondary">
            ＋ 모임 개설
          </Link>
          {mounted && user ? (
            <Link
              href="/my"
              className="flex items-center gap-2 rounded-full border border-line bg-surface py-1 pl-1 pr-3 transition hover:border-flame-300"
            >
              <Avatar name={user.name} size={30} />
              <span className="max-w-24 truncate text-sm font-semibold text-ink">
                {user.name}
              </span>
            </Link>
          ) : (
            <Link href="/login" className="btn btn-primary">
              로그인
            </Link>
          )}
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-lg text-ink md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="메뉴"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-canvas md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                  isActive(l.href)
                    ? "bg-flame-50 text-flame-600"
                    : "text-ink"
                }`}
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/host/new"
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-ink"
            >
              모임 개설
            </Link>
            <div className="mt-2 border-t border-line pt-3">
              {mounted && user ? (
                <Link href="/my" className="btn btn-secondary w-full">
                  {user.name}님 마이페이지
                </Link>
              ) : (
                <Link href="/login" className="btn btn-primary w-full">
                  로그인
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
