import { z } from "zod";

const safeImageUrl = z
  .string()
  .trim()
  .min(1)
  .max(2000)
  .refine(
    (val) => val.startsWith("https://") || val.startsWith("http://") || val.startsWith("/"),
    "Image URL must start with http://, https://, or /"
  );

export const updateSettingsSchema = z.object({
  recipient_name: z.string().trim().min(1).max(100),
  birthday_title: z.string().trim().min(1).max(150),
  birthday_date: z.string().trim().min(1).max(100),
  profile_image: safeImageUrl,
  card1_title: z.string().trim().min(1).max(150),
  card1_text: z.string().trim().min(1).max(500),
  card1_image: safeImageUrl,
  card2_title: z.string().trim().min(1).max(150),
  card2_text: z.string().trim().min(1).max(500),
  card2_image: safeImageUrl,
  card3_title: z.string().trim().min(1).max(150),
  card3_text: z.string().trim().min(1).max(500),
  card3_image: safeImageUrl,
  small_letter_author: z.string().trim().min(1).max(100),
  small_letter_content: z.string().trim().min(1).max(5000),
});
