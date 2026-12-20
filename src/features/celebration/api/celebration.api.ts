import { httpRequest } from "@/shared/api/httpClient";
import type { CreateMessageInput, GuestMessage } from "@/shared/types/domain";

export const celebrationApi = {
  async fetchMessages(): Promise<GuestMessage[]> {
    const data = await httpRequest<{ success: boolean; messages: GuestMessage[] }>("/api/messages");
    return data.messages;
  },

  async postMessage(input: CreateMessageInput): Promise<GuestMessage> {
    const data = await httpRequest<{ success: boolean; message: GuestMessage }>("/api/messages", {
      method: "POST",
      body: JSON.stringify(input),
    });
    return data.message;
  },
};
