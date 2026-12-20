"use client";

import { useCallback, useEffect, useState } from "react";
import { adminApi } from "@/features/admin/api/admin.api";
import type { GuestMessage, SiteSettings } from "@/shared/types/domain";

export function useAdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [messages, setMessages] = useState<GuestMessage[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [isLoadingData, setIsLoadingData] = useState(false);

  const loadData = useCallback(async () => {
    setIsLoadingData(true);
    try {
      const [loadedMessages, loadedSettings] = await Promise.all([
        adminApi.fetchMessages(),
        adminApi.fetchSettings(),
      ]);
      setMessages(loadedMessages);
      setSettings(loadedSettings);
    } catch (error) {
      console.error("Failed to load admin data:", error);
    } finally {
      setIsLoadingData(false);
    }
  }, []);

  useEffect(() => {
    adminApi
      .checkSession()
      .then((loggedIn) => {
        setIsAuthenticated(loggedIn);
        if (loggedIn) {
          void loadData();
        }
      })
      .catch(() => setIsAuthenticated(false));
  }, [loadData]);

  const login = useCallback(
    async (password: string) => {
      await adminApi.login(password);
      setIsAuthenticated(true);
      await loadData();
    },
    [loadData]
  );

  const logout = useCallback(async () => {
    await adminApi.logout();
    setIsAuthenticated(false);
  }, []);

  const deleteMessage = useCallback(async (id: number) => {
    await adminApi.deleteMessage(id);
    setMessages((prev) => prev.filter((msg) => msg.id !== id));
  }, []);

  const saveSettings = useCallback(async (updated: SiteSettings) => {
    const saved = await adminApi.updateSettings(updated);
    setSettings(saved);
  }, []);

  return {
    isAuthenticated,
    messages,
    settings,
    isLoadingData,
    login,
    logout,
    deleteMessage,
    saveSettings,
  };
}
