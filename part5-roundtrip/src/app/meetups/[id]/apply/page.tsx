"use client";

import Link from "next/link";
import { notFound, useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  addApplication,
  getCategory,
  getMeetup,
  getUser,
  useStore,
} from "@/lib/store";
import { formatDateTime, formatFee, gradientFor } from "@/lib/format";
import { CategoryBadge } from "@/components/Badge";

export default function ApplyPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params.id;
  const meetup = useStore(() => getMeetup(id));

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    motivation: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const u = getUser();
    if (u) setForm((f) => ({ ...f, name: u.name, email: u.email }));
  }, []);

  if (!meetup) return notFound();
  const category = getCategory(meetup.category)!;

  const valid =
    form.name.trim() && form.email.trim() && form.motivation.trim().length >= 5;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    addApplication({
      meetupId: meetup.id,
      userName: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      motivation: form.motivation.trim(),
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center sm:px-6">
        <div className="animate-fade-up mx-auto flex h-16 w-16 items-center justify-center rounded-[6px] border border-[#c2400a] flame-gradient text-3xl text-white">
          ✔
        </div>
        <h1 className="mt-6 text-2xl font-extrabold text-ink">
          신청이 접수됐어요!
        </h1>
        <p className="mt-3 leading-relaxed text-muted">
          <span className="font-semibold text-ink">{meetup.title}</span>
          <br />
          호스트 확인 후 확정 알림을 보내드릴게요. 신청 내역은 마이페이지에서
          확인할 수 있어요.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/my" className="btn btn-primary">
            신청 내역 보기
          </Link>
          <Link href="/" className="btn btn-secondary">
            다른 모임 보기
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6">
      <button
        onClick={() => router.back()}
        className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-flame-600"
      >
« 모임 상세로
      </button>

      <h1 className="text-2xl font-extrabold tracking-tight text-ink">
        참가 신청
      </h1>
      <p className="mt-1 text-muted">
        간단한 정보를 남겨주시면 호스트가 확인 후 확정해드려요.
      </p>

      {/* meetup summary */}
      <div className="card mt-5 flex items-center gap-4 overflow-hidden p-3">
        <div
          className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl text-2xl"
          style={{ backgroundImage: gradientFor(meetup.id) }}
        >
          {category.emoji}
        </div>
        <div className="min-w-0 flex-1">
          <CategoryBadge category={category} size="sm" />
          <h2 className="mt-1 truncate font-bold text-ink">{meetup.title}</h2>
          <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-muted">
            <span className="flex items-center gap-1">
              📅 {formatDateTime(meetup.date)}
            </span>
            <span className="flex items-center gap-1">📍 {meetup.region}</span>
          </div>
        </div>
        <span className="shrink-0 pr-1 font-bold text-flame-600">
          {formatFee(meetup.fee)}
        </span>
      </div>

      {/* form */}
      <form onSubmit={submit} className="card mt-5 space-y-5 p-5 sm:p-6">
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="이름" required>
            <input
              className="field"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="홍길동"
            />
          </Field>
          <Field label="연락처">
            <input
              className="field"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="010-0000-0000"
            />
          </Field>
        </div>
        <Field label="이메일" required>
          <input
            type="email"
            className="field"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
          />
        </Field>
        <Field label="참가 동기" required hint="최소 5자 이상 적어주세요.">
          <textarea
            rows={4}
            className="field resize-none"
            value={form.motivation}
            onChange={(e) => setForm({ ...form, motivation: e.target.value })}
            placeholder="어떤 점이 끌렸는지, 무엇을 얻어가고 싶은지 들려주세요. 호스트가 참가자를 확정하는 데 참고합니다."
          />
        </Field>

        <button
          type="submit"
          disabled={!valid}
          className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50"
        >
          신청서 제출하기
        </button>
      </form>
    </div>
  );
}

function Field({
  label,
  required,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="label">
        {label}
        {required && <span className="ml-0.5 text-flame-500">*</span>}
      </span>
      {children}
      {hint && <span className="mt-1 block text-xs text-faint">{hint}</span>}
    </label>
  );
}
