import type { GuestMessage } from "@/shared/types/domain";

interface FloatingMessagesProps {
  messages: GuestMessage[];
}

export function FloatingMessages({ messages }: FloatingMessagesProps) {
  return (
    <>
      {messages.map((msg) => (
        <div
          key={msg.id}
          className="placed-msg"
          style={{
            position: "absolute",
            background: "#fff",
            padding: "10px 15px",
            borderRadius: "15px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
            maxWidth: "200px",
            zIndex: 100,
            fontFamily: "'Inter', sans-serif",
            left: `${msg.x}%`,
            top: `${msg.y}%`,
          }}
        >
          <b style={{ color: "#ff4d6d" }}>{msg.author}</b>
          <br />
          {msg.rawText} 💌
        </div>
      ))}
    </>
  );
}
