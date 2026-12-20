"use client";

import { useCallback, useEffect, useState } from "react";
import { APP_CONFIG } from "@/config/constants";
import { celebrationApi } from "@/features/celebration/api/celebration.api";
import type { CreateMessageInput, GuestMessage } from "@/shared/types/domain";

export function useMessagesPolling(initialMessages: GuestMessage[]) {
  const [messages, setMessages] = useState<GuestMessage[]>(initialMessages);

  useEffect(() => {
    const intervalId = setInterval(async () => {
      try {
        const latest = await celebrationApi.fetchMessages();
        setMessages(latest);
      } catch (error) {
        console.error("Failed to refresh guestbook messages:", error);
      }
    }, APP_CONFIG.MESSAGES_POLL_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, []);

  const addMessage = useCallback(async (input: CreateMessageInput): Promise<GuestMessage> => {
    const created = await celebrationApi.postMessage(input);
    setMessages((prev) => [...prev, created]);
    return created;
  }, []);

  return { messages, addMessage };
}
