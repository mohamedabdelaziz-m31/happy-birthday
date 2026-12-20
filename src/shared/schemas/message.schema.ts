import { z } from "zod";

export const createMessageSchema = z.object({
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
  rawText: z.string().trim().min(1, "Message is required").max(1000, "Message is too long"),
  author: z.string().trim().min(1).max(80).default("Guest"),
});

export const deleteMessageSchema = z.object({
  id: z.coerce.number().int().positive("Valid message ID is required"),
});
