"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Flame } from "lucide-react";
import { categories, signup } from "@/lib/store";
import type { CategoryId } from "@/lib/types";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [interests, setInterests] = useState<CategoryId[]>([]);

  const toggle = (id: CategoryId) =>
    setInterests((cur) =>
      cur.includes(id) ? cur.filter((c) => c !== id) : [...cur, id]
    );

  const valid = name.trim() && email.trim();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    signup(name.trim(), email.trim(), interests);
    router.push("/my");
  };

  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-16 sm:px-6">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl flame-gradient text-white shadow-[0_10px_24px_-8px_rgba(250,50,15,0.7)]">
        <Flame size={24} fill="currentColor" strokeWidth={0} />
      </span>
      <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-ink">
        RoundTrip 시작하기
      </h1>
      <p className="mt-1 text-center text-muted">
        관심사를 알려주시면 딱 맞는 모임을 추천해드려요.
      </p>

      <form onSubmit={submit} className="card mt-8 w-full space-y-5 p-6">
        <label className="block">
          <span className="label">이름</span>
          <input
            className="field"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="홍길동"
            autoFocus
          />
        </label>
        <label className="block">
          <span className="label">이메일</span>
          <input
            type="email"
            className="field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </label>

        <div>
          <span className="label">관심 카테고리</span>
          <div className="grid grid-cols-2 gap-2">
            {categories.map((c) => {
              const on = interests.includes(c.id);
              return (
                <button
                  type="button"
                  key={c.id}
                  onClick={() => toggle(c.id)}
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-sm font-medium transition ${
                    on
                      ? "border-flame-400 bg-flame-50 text-flame-700"
                      : "border-line bg-surface text-muted hover:border-flame-300"
                  }`}
                >
                  <span className="text-lg">{c.emoji}</span>
                  <span className="flex-1">{c.name}</span>
                  {on && <span className="font-bold text-flame-500">✔</span>}
                </button>
              );
            })}
          </div>
        </div>

        <button type="submit" className="btn btn-primary w-full" disabled={!valid}>
          가입하고 시작하기
        </button>
      </form>

      <p className="mt-6 text-sm text-muted">
        이미 계정이 있나요?{" "}
        <Link href="/login" className="font-semibold text-flame-600 hover:underline">
          로그인
        </Link>
      </p>
    </div>
  );
}
