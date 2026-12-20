"use client";

import { useEffect, useState, type FormEvent } from "react";
import type { SiteSettings } from "@/shared/types/domain";

interface SettingsFormProps {
  initialSettings: SiteSettings | null;
  onSave: (settings: SiteSettings) => Promise<void>;
}

interface FieldConfig {
  key: keyof SiteSettings;
  label: string;
  fullWidth?: boolean;
  multiline?: boolean;
}

const SETTINGS_FIELDS: ReadonlyArray<FieldConfig> = [
  { key: "recipient_name", label: "Recipient Name" },
  { key: "birthday_title", label: "Birthday Title" },
  { key: "birthday_date", label: "Birthday Date (e.g. 29th of May)" },
  { key: "profile_image", label: "Profile Image URL" },
  { key: "card1_title", label: "Card 1 Title" },
  { key: "card1_image", label: "Card 1 Image URL" },
  { key: "card1_text", label: "Card 1 Message", fullWidth: true },
  { key: "card2_title", label: "Card 2 Title" },
  { key: "card2_image", label: "Card 2 Image URL" },
  { key: "card2_text", label: "Card 2 Message", fullWidth: true },
  { key: "card3_title", label: "Card 3 Title" },
  { key: "card3_image", label: "Card 3 Image URL" },
  { key: "card3_text", label: "Card 3 Message", fullWidth: true },
  { key: "small_letter_author", label: "Small Letter Author" },
  {
    key: "small_letter_content",
    label: "Small Letter Text (Use new lines for paragraphs)",
    fullWidth: true,
    multiline: true,
  },
];

export function SettingsForm({ initialSettings, onSave }: SettingsFormProps) {
  const [formState, setFormState] = useState<SiteSettings | null>(initialSettings);
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    setFormState(initialSettings);
  }, [initialSettings]);

  if (!formState) {
    return <div className="text-center text-[#888] py-10 italic">Loading settings...</div>;
  }

  const handleChange = (key: keyof SiteSettings, value: string) => {
    setFormState((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!formState || isSaving) return;

    setIsSaving(true);
    setFeedback(null);
    try {
      await onSave(formState);
      setFeedback({ type: "success", text: "Settings saved successfully!" });
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to save settings.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-left">
        {SETTINGS_FIELDS.map((field) => (
          <div
            key={field.key}
            className={`flex flex-col gap-1.5 ${field.fullWidth ? "sm:col-span-2" : ""}`}
          >
            <label className="font-bold text-[#FF7882] text-sm">{field.label}</label>
            {field.multiline ? (
              <textarea
                required
                value={formState[field.key]}
                onChange={(e) => handleChange(field.key, e.target.value)}
                className="p-2.5 border border-[#feecea] focus:border-[#FF7882] rounded-[10px] outline-none h-28 resize-y"
              />
            ) : (
              <input
                type="text"
                required
                value={formState[field.key]}
                onChange={(e) => handleChange(field.key, e.target.value)}
                className="p-2.5 border border-[#feecea] focus:border-[#FF7882] rounded-[10px] outline-none"
              />
            )}
          </div>
        ))}
      </div>

      {feedback && (
        <p
          className={`mt-4 text-sm font-medium text-right ${
            feedback.type === "success" ? "text-emerald-600" : "text-[#ff4d4d]"
          }`}
        >
          {feedback.text}
        </p>
      )}

      <div className="mt-7 text-right">
        <button
          type="submit"
          disabled={isSaving}
          className="bg-[#FF7882] hover:bg-[#ff4d6d] text-white px-8 py-3 rounded-full text-lg cursor-pointer transition-all hover:-translate-y-0.5 shadow-[0_5px_15px_rgba(255,120,130,0.4)] disabled:opacity-60"
          style={{ fontFamily: "'Sriracha', cursive" }}
        >
          {isSaving ? "Saving..." : "Save All Settings"}
        </button>
      </div>
    </form>
  );
}
