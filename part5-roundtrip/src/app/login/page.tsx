"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Flame } from "lucide-react";
import { loginWithEmail } from "@/lib/store";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    loginWithEmail(email.trim());
    router.push("/my");
  };

  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-16 sm:px-6">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl flame-gradient text-white shadow-[0_10px_24px_-8px_rgba(250,50,15,0.7)]">
        <Flame size={24} fill="currentColor" strokeWidth={0} />
      </span>
      <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-ink">
        다시 만나서 반가워요
      </h1>
      <p className="mt-1 text-center text-muted">
        RoundTrip에 로그인하고 나에게 맞는 모임을 찾아보세요.
      </p>

      <form onSubmit={submit} className="card mt-8 w-full space-y-4 p-6">
        <label className="block">
          <span className="label">이메일</span>
          <input
            type="email"
            className="field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoFocus
          />
        </label>
        <button type="submit" className="btn btn-primary w-full" disabled={!email.trim()}>
          이메일로 로그인
        </button>
        <p className="rounded-lg bg-flame-50 px-3 py-2 text-center text-xs text-flame-700">
          데모 서비스입니다. 비밀번호 없이 이메일만으로 로그인돼요.
        </p>
      </form>

      <p className="mt-6 text-sm text-muted">
        아직 계정이 없나요?{" "}
        <Link href="/signup" className="font-semibold text-flame-600 hover:underline">
          회원가입
        </Link>
      </p>
    </div>
  );
}
