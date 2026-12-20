import { settingsRepository } from "./settings.repository";
import type { SiteSettings } from "@/shared/types/domain";

export const settingsService = {
  getSettings(): SiteSettings {
    return settingsRepository.findAll();
  },

  updateSettings(settings: SiteSettings): SiteSettings {
    settingsRepository.saveAll(settings);
    return settings;
  },
};
