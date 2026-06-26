// RoundTrip — domain types (shared across app)

export type CategoryId = "founder" | "side" | "freelance" | "demoday";

export interface Category {
  id: CategoryId;
  name: string;
  emoji: string;
}

export interface Host {
  id: string;
  name: string;
  title: string;
  bio: string;
  rating: number;
  hostedCount: number;
  joinedAt: string; // ISO date
  verified: boolean;
  avatarUrl?: string;
}

export interface Meetup {
  id: string;
  title: string;
  category: CategoryId;
  hostId: string;
  date: string; // ISO datetime
  duration: number; // minutes
  region: string;
  venue: string;
  fee: number; // KRW, 0 = 무료
  capacity: number;
  attendees: string[]; // user names
  summary: string;
  description: string;
  tags: string[];
  coverUrl?: string;
}

export interface Review {
  id: string;
  meetupId: string;
  userName: string;
  rating: number;
  createdAt: string;
  body: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  interests: CategoryId[];
}

export interface Application {
  id: string;
  meetupId: string;
  userName: string;
  email: string;
  phone: string;
  motivation: string;
  createdAt: string;
}

export interface NotificationPrefs {
  userId: string;
  categories: Record<CategoryId, boolean>;
  channels: {
    email: boolean;
    push: boolean;
    sms: boolean;
  };
}
