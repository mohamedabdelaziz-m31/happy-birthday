import type { SiteSettings } from "@/shared/types/domain";

export const APP_CONFIG = {
  MESSAGES_POLL_INTERVAL_MS: 10_000,
  SESSION_COOKIE_NAME: "birthday_admin_session",
  SESSION_MAX_AGE_SECONDS: 60 * 60 * 24,
  LOADER_CONFETTI_DELAY_MS: 6_800,
  LOADER_CONFETTI_DURATION_MS: 2_000,
  LOADER_FADEOUT_DELAY_MS: 8_400,
  LOADER_COMPLETE_DELAY_MS: 9_000,
  DATE_TYPING_START_DELAY_MS: 3_000,
  DATE_TYPING_CHAR_INTERVAL_MS: 100,
} as const;

export const ARABIC_NAME_MAP: Readonly<Record<string, string>> = {
  mohamed: "محمد",
  muhammad: "محمد",
  mohammad: "محمد",
  ahmed: "أحمد",
  youssef: "يوسف",
};

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  recipient_name: "Birthday Star",
  birthday_title: "Happy Birthday!",
  birthday_date: "Special Day",
  profile_image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
  card1_title: "Smile & Shine",
  card1_text: "Wishing you endless joy today ✨",
  card1_image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
  card2_title: "Best Memories",
  card2_text: "Moments that stay forever 💖",
  card2_image: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
  card3_title: "Celebrate Today",
  card3_text: "May all your dreams come true 🎂",
  card3_image: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe",
  small_letter_content:
    "Wishing you a wonderful birthday filled with love, laughter, and unforgettable moments!",
  small_letter_author: "With Love",
};
