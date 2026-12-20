"use client";

import { Trash2 } from "lucide-react";
import type { GuestMessage } from "@/shared/types/domain";

interface CommentsManagerProps {
  messages: GuestMessage[];
  isLoading: boolean;
  onDelete: (id: number) => Promise<void>;
}

export function CommentsManager({ messages, isLoading, onDelete }: CommentsManagerProps) {
  if (isLoading) {
    return <div className="text-center text-[#888] py-10 italic">Loading...</div>;
  }

  if (messages.length === 0) {
    return <div className="text-center text-[#888] py-10 italic">No comments available.</div>;
  }

  const ordered = [...messages].reverse();

  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-5 text-left">
      {ordered.map((msg) => (
        <div
          key={msg.id}
          className="bg-white p-5 rounded-[15px] shadow-[0_5px_15px_rgba(0,0,0,0.05)] border border-[#feecea] flex flex-col justify-between"
        >
          <div>
            <div className="font-bold text-[#FF7882] mb-1">
              {msg.author}{" "}
              <small className="text-[#aaa] font-normal">({msg.created_at})</small>
            </div>
            <div className="text-[#555] mb-4 text-[0.95rem] leading-snug break-words">
              {msg.rawText}
            </div>
          </div>

          <div className="text-right">
            <button
              type="button"
              onClick={() => {
                if (confirm("Are you sure you want to delete this comment?")) {
                  void onDelete(msg.id);
                }
              }}
              className="inline-flex items-center gap-1.5 bg-[#ff4d4d] hover:bg-[#cc0000] text-white text-sm px-4 py-2 rounded-full cursor-pointer transition-all shadow-[0_3px_10px_rgba(255,77,77,0.3)]"
              style={{ fontFamily: "'Sriracha', cursive" }}
            >
              <Trash2 size={14} />
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
