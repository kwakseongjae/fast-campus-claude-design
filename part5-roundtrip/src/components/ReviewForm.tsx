"use client";

import { useState } from "react";
import { addReview, getUser } from "@/lib/store";

export function ReviewForm({ meetupId }: { meetupId: string }) {
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [body, setBody] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim()) return;
    const user = getUser();
    addReview({
      meetupId,
      userName: user?.name ?? "익명",
      rating,
      body: body.trim(),
    });
    setBody("");
    setRating(5);
    setDone(true);
    setTimeout(() => setDone(false), 2500);
  };

  return (
    <form onSubmit={submit} className="card p-5">
      <p className="label">후기 남기기</p>
      <div className="mb-3 flex items-center gap-0.5 text-2xl leading-none">
        {Array.from({ length: 5 }).map((_, i) => {
          const v = i + 1;
          const active = (hover || rating) >= v;
          return (
            <button
              key={v}
              type="button"
              onClick={() => setRating(v)}
              onMouseEnter={() => setHover(v)}
              onMouseLeave={() => setHover(0)}
              aria-label={`${v}점`}
              className={active ? "text-flame-500" : "text-[#c4ccd6]"}
            >
              ★
            </button>
          );
        })}
      </div>
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={3}
        placeholder="이 모임은 어땠나요? 다른 솔로 빌더에게 도움이 되도록 솔직하게 적어주세요."
        className="field resize-none"
      />
      <div className="mt-3 flex items-center justify-between">
        {done ? (
          <span className="text-sm font-medium text-flame-600">
            후기가 등록됐어요. 고마워요! 🎉
          </span>
        ) : (
          <span className="text-xs text-faint">
            로그인하면 내 이름으로 등록됩니다.
          </span>
        )}
        <button type="submit" className="btn btn-primary" disabled={!body.trim()}>
          후기 등록
        </button>
      </div>
    </form>
  );
}
