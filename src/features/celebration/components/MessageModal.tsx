"use client";

import { useState, type FormEvent } from "react";
import { ARABIC_NAME_MAP } from "@/config/constants";

interface MessageModalProps {
  isOpen: boolean;
  recipientName: string;
  onClose: () => void;
  onSubmit: (author: string, rawText: string) => Promise<void>;
}

export function MessageModal({ isOpen, recipientName, onClose, onSubmit }: MessageModalProps) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [nameError, setNameError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const englishWish = `Happy birthday to ${recipientName} 🎂`;
  const arabicName = ARABIC_NAME_MAP[recipientName.toLowerCase()] || recipientName;
  const arabicWish = `كل سنة وأنت طيب ${arabicName} 🎂`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMsg = message.trim();

    if (!isAnonymous && !trimmedName) {
      setNameError(true);
      return;
    }
    if (!trimmedMsg || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const author = isAnonymous ? "Anonymous" : trimmedName || "Guest";
      await onSubmit(author, trimmedMsg);
      setName("");
      setMessage("");
      setIsAnonymous(false);
      setNameError(false);
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="popupForm"
      style={{
        display: "flex",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 9999,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <form className="form-card" onSubmit={handleSubmit}>
        <h3>Leave a Message</h3>
        <input
          className="form-input"
          id="name"
          placeholder="Your Name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setNameError(false);
          }}
        />
        {nameError && (
          <p
            id="nameError"
            style={{
              color: "#e53935",
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.88rem",
              margin: "-10px 0 10px 4px",
            }}
          >
            ⚠️ Please enter your name!
          </p>
        )}

        <textarea
          className="form-textarea"
          id="msg"
          placeholder="Write your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <div className="quick-msgs">
          <span className="quick-msg-tag" onClick={() => setMessage(englishWish)}>
            Birthday Wish 🎂🥳
          </span>
          <span className="quick-msg-tag" onClick={() => setMessage(arabicWish)}>
            كل سنة وأنت طيب 🎂🎉
          </span>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={{ cursor: "pointer", fontFamily: "'Inter', sans-serif", color: "#666", fontSize: "0.9rem" }}>
            <input
              id="anon"
              type="checkbox"
              checked={isAnonymous}
              onChange={(e) => {
                setIsAnonymous(e.target.checked);
                if (e.target.checked) setNameError(false);
              }}
            />{" "}
            Post as Anonymous
          </label>
        </div>

        <div style={{ textAlign: "right" }}>
          <button type="button" className="form-btn btn-cancel" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="form-btn btn-send" disabled={isSubmitting}>
            {isSubmitting ? "Sending..." : "Send Message 💌"}
          </button>
        </div>
      </form>
    </div>
  );
}
