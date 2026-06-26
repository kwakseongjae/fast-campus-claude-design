// RoundTrip — formatting helpers

export function formatFee(fee: number): string {
  if (fee <= 0) return "무료";
  return `${fee.toLocaleString("ko-KR")}원`;
}

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

export function formatDate(iso: string): string {
  const d = new Date(iso);
  const m = d.getMonth() + 1;
  const day = d.getDate();
  const w = WEEKDAYS[d.getDay()];
  return `${m}월 ${day}일 (${w})`;
}

export function formatTime(iso: string): string {
  const d = new Date(iso);
  const h = d.getHours();
  const min = d.getMinutes();
  const ampm = h < 12 ? "오전" : "오후";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${ampm} ${h12}:${String(min).padStart(2, "0")}`;
}

export function formatDateTime(iso: string): string {
  return `${formatDate(iso)} · ${formatTime(iso)}`;
}

export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h && m) return `${h}시간 ${m}분`;
  if (h) return `${h}시간`;
  return `${m}분`;
}

export function relativeDay(iso: string, now: Date = new Date()): string {
  const target = new Date(iso);
  const startOfDay = (d: Date) =>
    new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const diffDays = Math.round(
    (startOfDay(target) - startOfDay(now)) / 86400000
  );
  if (diffDays < 0) return "종료된 모임";
  if (diffDays === 0) return "오늘";
  if (diffDays === 1) return "내일";
  if (diffDays < 7) return `${diffDays}일 뒤`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)}주 뒤`;
  return `${Math.floor(diffDays / 30)}개월 뒤`;
}

export function joinedAgo(iso: string, now: Date = new Date()): string {
  const d = new Date(iso);
  const months =
    (now.getFullYear() - d.getFullYear()) * 12 +
    (now.getMonth() - d.getMonth());
  if (months < 1) return "이번 달 가입";
  if (months < 12) return `${months}개월째 활동`;
  const years = Math.floor(months / 12);
  return `${years}년째 활동`;
}

export function spotsLeft(capacity: number, attendees: number): number {
  return Math.max(0, capacity - attendees);
}

// true if the meetup is upcoming and within `withinDays` days
export function isUpcomingSoon(
  iso: string,
  withinDays = 10,
  now: Date = new Date()
): boolean {
  const diff = (new Date(iso).getTime() - now.getTime()) / 86400000;
  return diff >= 0 && diff <= withinDays;
}

// deterministic warm gradient for covers / avatars based on a string id
const GRADIENTS = [
  "linear-gradient(135deg, #FFB020 0%, #FA320F 100%)",
  "linear-gradient(135deg, #FFC24B 0%, #FA520F 100%)",
  "linear-gradient(135deg, #FF8A3D 0%, #F5340C 100%)",
  "linear-gradient(135deg, #FFD166 0%, #FA320F 100%)",
  "linear-gradient(135deg, #FFA62B 0%, #E11D2E 100%)",
  "linear-gradient(135deg, #FFB020 0%, #FF5E3A 60%, #C81E1E 100%)",
];

export function gradientFor(id: string): string {
  let sum = 0;
  for (let i = 0; i < id.length; i++) sum += id.charCodeAt(i);
  return GRADIENTS[sum % GRADIENTS.length];
}

// background-image for a cover: the photo if present, else a gradient fallback
export function coverBg(coverUrl: string | undefined, id: string): string {
  return coverUrl ? `url("${coverUrl}")` : gradientFor(id);
}

export function initials(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return "?";
  // Korean names: take last 2 chars; latin: first letters of words
  if (/[가-힣]/.test(trimmed)) return trimmed.slice(-2);
  return trimmed
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}
