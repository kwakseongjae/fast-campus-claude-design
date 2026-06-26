import { BadgeCheck } from "lucide-react";
import type { Category } from "@/lib/types";

export function CategoryBadge({
  category,
  size = "md",
}: {
  category: Category;
  size?: "sm" | "md";
}) {
  const pad = size === "sm" ? "px-1.5 py-0.5 text-xs" : "px-2 py-0.5 text-[0.8rem]";
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-[2px] border border-flame-200 bg-flame-50 font-semibold text-flame-700 ${pad}`}
    >
      <span aria-hidden>{category.emoji}</span>
      {category.name}
    </span>
  );
}

export function VerifiedBadge({ label = true }: { label?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-[2px] border border-flame-200 bg-flame-50 px-1.5 py-0.5 text-xs font-semibold text-flame-600">
      <BadgeCheck size={13} strokeWidth={2.5} />
      {label && "인증 호스트"}
    </span>
  );
}

export function Pill({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "flame";
}) {
  const cls =
    tone === "flame"
      ? "border-flame-200 bg-flame-50 text-flame-700"
      : "border-[#c4ccd6] bg-[#eef1f5] text-[#555]";
  return (
    <span
      className={`inline-flex items-center rounded-[2px] border px-2 py-0.5 text-xs font-medium ${cls}`}
    >
      {children}
    </span>
  );
}
