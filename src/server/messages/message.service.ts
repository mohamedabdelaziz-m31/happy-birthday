import { messageRepository } from "./message.repository";
import type { CreateMessageInput, GuestMessage } from "@/shared/types/domain";
import { escapeHtml } from "@/shared/utils/sanitize";

export const messageService = {
  listMessages(): GuestMessage[] {
    return messageRepository.findAll();
  },

  addMessage(input: CreateMessageInput): GuestMessage {
    const safeAuthor = escapeHtml(input.author);
    const safeText = escapeHtml(input.rawText);
    const html = `<b style='color:#ff4d6d;'>${safeAuthor}</b><br>${safeText} 💌`;

    return messageRepository.insert({
      x: input.x,
      y: input.y,
      html,
      rawText: input.rawText,
      author: input.author,
    });
  },

  removeMessage(id: number): boolean {
    return messageRepository.deleteById(id);
  },
};
