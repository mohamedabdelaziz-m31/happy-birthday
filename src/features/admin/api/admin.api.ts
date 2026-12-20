import { httpRequest } from "@/shared/api/httpClient";
import type { GuestMessage, SiteSettings } from "@/shared/types/domain";

export const adminApi = {
  async checkSession(): Promise<boolean> {
    const response = await fetch("/api/auth/session");
    const data = (await response.json()) as { logged_in: boolean };
    return Boolean(data.logged_in);
  },

  async login(password: string): Promise<void> {
    await httpRequest<{ success: boolean }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ password }),
    });
  },

  async logout(): Promise<void> {
    await httpRequest<{ success: boolean }>("/api/auth/logout", {
      method: "POST",
    });
  },

  async fetchMessages(): Promise<GuestMessage[]> {
    const data = await httpRequest<{ success: boolean; messages: GuestMessage[] }>("/api/messages");
    return data.messages;
  },

  async deleteMessage(id: number): Promise<void> {
    await httpRequest<{ success: boolean }>(`/api/messages?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
  },

  async fetchSettings(): Promise<SiteSettings> {
    const data = await httpRequest<{ success: boolean; settings: SiteSettings }>("/api/settings");
    return data.settings;
  },

  async updateSettings(settings: SiteSettings): Promise<SiteSettings> {
    const data = await httpRequest<{ success: boolean; settings: SiteSettings }>("/api/settings", {
      method: "PUT",
      body: JSON.stringify({ settings }),
    });
    return data.settings;
  },
};
