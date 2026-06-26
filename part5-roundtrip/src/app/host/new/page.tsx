"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { addMeetup, categories, getHosts } from "@/lib/store";
import type { CategoryId } from "@/lib/types";
import { gradientFor } from "@/lib/format";

export default function NewMeetupPage() {
  const router = useRouter();
  const hosts = getHosts();

  const [form, setForm] = useState({
    title: "",
    category: "founder" as CategoryId,
    hostId: hosts[0]?.id ?? "",
    date: "",
    duration: "120",
    region: "",
    venue: "",
    capacity: "10",
    fee: "0",
    summary: "",
    description: "",
  });
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");

  const set = (k: keyof typeof form, v: string) =>
    setForm((f) => ({ ...f, [k]: v }));

  const addTag = () => {
    const t = tagInput.trim().replace(/^#/, "");
    if (t && !tags.includes(t) && tags.length < 6) setTags([...tags, t]);
    setTagInput("");
  };

  const valid =
    form.title.trim() &&
    form.date &&
    form.region.trim() &&
    form.venue.trim() &&
    form.summary.trim();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!valid) return;
    const meetup = addMeetup({
      title: form.title.trim(),
      category: form.category,
      hostId: form.hostId,
      date: new Date(form.date).toISOString(),
      duration: Number(form.duration) || 120,
      region: form.region.trim(),
      venue: form.venue.trim(),
      fee: Number(form.fee) || 0,
      capacity: Number(form.capacity) || 10,
      summary: form.summary.trim(),
      description: form.description.trim() || form.summary.trim(),
      tags,
      coverUrl: "",
    });
    router.push(`/meetups/${meetup.id}`);
  };

  const previewCat = categories.find((c) => c.id === form.category)!;

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <div className="mb-2 flex items-center gap-2">
        <span className="text-2xl" aria-hidden>
          📝
        </span>
        <h1 className="text-2xl font-extrabold text-ink sm:text-3xl">
          모임 개설
        </h1>
      </div>
      <p className="text-muted">
        솔로 빌더들이 모일 작은 자리를 만들어보세요. 소수 정예일수록 좋아요.
      </p>

      {/* live cover preview */}
      <div
        className="relative mt-6 flex h-32 items-end overflow-hidden rounded-2xl p-5"
        style={{ backgroundImage: gradientFor(form.title || "preview") }}
      >
        <span className="absolute right-6 text-4xl">{previewCat.emoji}</span>
        <p className="text-lg font-extrabold text-white drop-shadow">
          {form.title || "모임 제목 미리보기"}
        </p>
      </div>

      <form onSubmit={submit} className="card mt-6 space-y-5 p-5 sm:p-6">
        <Field label="제목" required>
          <input
            className="field"
            value={form.title}
            onChange={(e) => set("title", e.target.value)}
            placeholder="예: 1인 SaaS 그로스 클리닉"
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="카테고리" required>
            <select
              className="field cursor-pointer"
              value={form.category}
              onChange={(e) => set("category", e.target.value)}
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.emoji} {c.name}
                </option>
              ))}
            </select>
          </Field>
          <Field label="진행 호스트" required>
            <select
              className="field cursor-pointer"
              value={form.hostId}
              onChange={(e) => set("hostId", e.target.value)}
            >
              {hosts.map((h) => (
                <option key={h.id} value={h.id}>
                  {h.name} · {h.title}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="일정" required>
            <input
              type="datetime-local"
              className="field"
              value={form.date}
              onChange={(e) => set("date", e.target.value)}
            />
          </Field>
          <Field label="진행 시간 (분)">
            <input
              type="number"
              min={30}
              step={30}
              className="field"
              value={form.duration}
              onChange={(e) => set("duration", e.target.value)}
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="지역" required>
            <input
              className="field"
              value={form.region}
              onChange={(e) => set("region", e.target.value)}
              placeholder="서울 · 성수 / 온라인 · Zoom"
            />
          </Field>
          <Field label="장소" required>
            <input
              className="field"
              value={form.venue}
              onChange={(e) => set("venue", e.target.value)}
              placeholder="구체적인 모임 장소"
            />
          </Field>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="정원">
            <input
              type="number"
              min={2}
              className="field"
              value={form.capacity}
              onChange={(e) => set("capacity", e.target.value)}
            />
          </Field>
          <Field label="참가비 (원, 0 = 무료)">
            <input
              type="number"
              min={0}
              step={1000}
              className="field"
              value={form.fee}
              onChange={(e) => set("fee", e.target.value)}
            />
          </Field>
        </div>

        <Field label="한 줄 소개" required>
          <input
            className="field"
            value={form.summary}
            onChange={(e) => set("summary", e.target.value)}
            placeholder="이 모임을 한 문장으로 표현한다면?"
          />
        </Field>

        <Field label="상세 설명">
          <textarea
            rows={5}
            className="field resize-none"
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
            placeholder="누구를 위한 모임인지, 무엇을 하고 무엇을 준비해야 하는지 적어주세요."
          />
        </Field>

        <Field label="태그" hint="엔터로 추가 · 최대 6개">
          <div className="flex flex-wrap gap-2 rounded-xl border border-line bg-surface p-2">
            {tags.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1 rounded-full bg-flame-50 px-2.5 py-1 text-sm font-medium text-flame-700"
              >
                #{t}
                <button
                  type="button"
                  onClick={() => setTags(tags.filter((x) => x !== t))}
                  aria-label={`${t} 삭제`}
                  className="font-bold"
                >
                  ✕
                </button>
              </span>
            ))}
            <input
              className="min-w-32 flex-1 bg-transparent px-1 text-sm outline-none"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addTag();
                }
              }}
              placeholder={tags.length ? "" : "예: SaaS, 그로스"}
            />
          </div>
        </Field>

        <button
          type="submit"
          disabled={!valid}
          className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50"
        >
          모임 개설하기 »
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
