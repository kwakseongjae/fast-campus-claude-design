"use client";

// RoundTrip — local store (JSON seed + localStorage CRUD)
// Seed data is read-only; user-created data lives in localStorage and is
// merged on top of the seed at read time.

import { useMemo, useSyncExternalStore } from "react";
import categoriesSeed from "@/data/categories.json";
import hostsSeed from "@/data/hosts.json";
import meetupsSeed from "@/data/meetups.json";
import reviewsSeed from "@/data/reviews.json";
import type {
  Application,
  Category,
  CategoryId,
  Host,
  Meetup,
  NotificationPrefs,
  Review,
  User,
} from "./types";

export const categories = categoriesSeed as Category[];
const hosts = hostsSeed as Host[];
const seedMeetups = meetupsSeed as Meetup[];
const seedReviews = reviewsSeed as Review[];

const KEYS = {
  meetups: "rt_user_meetups",
  reviews: "rt_user_reviews",
  applications: "rt_applications",
  bookmarks: "rt_bookmarks",
  user: "rt_user",
  prefs: "rt_prefs",
} as const;

// ---------- reactive layer ----------
let version = 0;
const listeners = new Set<() => void>();
function emit() {
  version++;
  listeners.forEach((l) => l());
}
function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
  emit();
}

// ---------- categories / hosts ----------
export function getCategories(): Category[] {
  return categories;
}
export function getCategory(id: CategoryId): Category | undefined {
  return categories.find((c) => c.id === id);
}
export function getHosts(): Host[] {
  return hosts;
}
export function getHost(id: string): Host | undefined {
  return hosts.find((h) => h.id === id);
}

// ---------- meetups ----------
export function getMeetups(): Meetup[] {
  const userMeetups = read<Meetup[]>(KEYS.meetups, []);
  return [...userMeetups, ...seedMeetups];
}
export function getMeetup(id: string): Meetup | undefined {
  return getMeetups().find((m) => m.id === id);
}
export function getMeetupsByHost(hostId: string): Meetup[] {
  return getMeetups().filter((m) => m.hostId === hostId);
}
export function getMeetupsByCategory(category: CategoryId): Meetup[] {
  return getMeetups().filter((m) => m.category === category);
}
export function addMeetup(input: Omit<Meetup, "id" | "attendees">): Meetup {
  const userMeetups = read<Meetup[]>(KEYS.meetups, []);
  const meetup: Meetup = {
    ...input,
    id: `m_user_${Date.now()}`,
    attendees: [],
  };
  write(KEYS.meetups, [meetup, ...userMeetups]);
  return meetup;
}

// ---------- reviews ----------
export function getReviews(meetupId: string): Review[] {
  const userReviews = read<Review[]>(KEYS.reviews, []);
  return [...userReviews, ...seedReviews]
    .filter((r) => r.meetupId === meetupId)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}
export function reviewStats(meetupId: string): { avg: number; count: number } {
  const rs = getReviews(meetupId);
  if (!rs.length) return { avg: 0, count: 0 };
  const avg = rs.reduce((s, r) => s + r.rating, 0) / rs.length;
  return { avg: Math.round(avg * 10) / 10, count: rs.length };
}
export function addReview(input: Omit<Review, "id" | "createdAt">): Review {
  const userReviews = read<Review[]>(KEYS.reviews, []);
  const review: Review = {
    ...input,
    id: `r_user_${Date.now()}`,
    createdAt: new Date().toISOString().slice(0, 10),
  };
  write(KEYS.reviews, [review, ...userReviews]);
  return review;
}

// ---------- applications ----------
export function getApplications(): Application[] {
  return read<Application[]>(KEYS.applications, []).sort((a, b) =>
    a.createdAt < b.createdAt ? 1 : -1
  );
}
export function addApplication(
  input: Omit<Application, "id" | "createdAt">
): Application {
  const apps = read<Application[]>(KEYS.applications, []);
  const application: Application = {
    ...input,
    id: `a_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  write(KEYS.applications, [application, ...apps]);
  return application;
}
export function hasApplied(meetupId: string): boolean {
  return read<Application[]>(KEYS.applications, []).some(
    (a) => a.meetupId === meetupId
  );
}

// ---------- bookmarks ----------
export function getBookmarks(): string[] {
  return read<string[]>(KEYS.bookmarks, []);
}
export function isBookmarked(meetupId: string): boolean {
  return getBookmarks().includes(meetupId);
}
export function toggleBookmark(meetupId: string): boolean {
  const current = getBookmarks();
  const next = current.includes(meetupId)
    ? current.filter((id) => id !== meetupId)
    : [meetupId, ...current];
  write(KEYS.bookmarks, next);
  return next.includes(meetupId);
}

// ---------- user / session ----------
export function getUser(): User | null {
  return read<User | null>(KEYS.user, null);
}
export function setUser(user: User | null) {
  write(KEYS.user, user);
}
export function signup(
  name: string,
  email: string,
  interests: CategoryId[]
): User {
  const user: User = { id: `u_${Date.now()}`, name, email, interests };
  setUser(user);
  return user;
}
export function loginWithEmail(email: string): User {
  const existing = getUser();
  if (existing && existing.email === email) return existing;
  const name = email.split("@")[0] || "게스트";
  const user: User = { id: `u_${Date.now()}`, name, email, interests: [] };
  setUser(user);
  return user;
}
export function logout() {
  setUser(null);
}

// ---------- notification prefs ----------
export function defaultPrefs(userId: string): NotificationPrefs {
  return {
    userId,
    categories: { founder: true, side: true, freelance: true, demoday: true },
    channels: { email: true, push: false, sms: false },
  };
}
export function getPrefs(userId: string): NotificationPrefs {
  return read<NotificationPrefs | null>(KEYS.prefs, null) ?? defaultPrefs(userId);
}
export function setPrefs(prefs: NotificationPrefs) {
  write(KEYS.prefs, prefs);
}

// ---------- react hooks ----------
function useVersion() {
  return useSyncExternalStore(
    subscribe,
    () => version,
    () => 0
  );
}

export function useStore<T>(selector: () => T): T {
  const v = useVersion();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => selector(), [v]);
}
