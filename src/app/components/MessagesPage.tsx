import { useState } from "react";
import { useStore } from "../../data/store";
import { markMessageRead } from "../../data/store";
import { MessageSquare, Circle } from "lucide-react";

export function MessagesPage() {
  const { messages } = useStore();
  const [activeId, setActiveId] = useState<number | null>(messages[0]?.id ?? null);

  const activeMsg = messages.find((m) => m.id === activeId);

  const handleOpen = (id: number) => {
    setActiveId(id);
    markMessageRead(id);
  };

  return (
    <div className="pt-16 min-h-screen bg-background">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 py-8">
        <h1 className="text-[1.5rem] font-bold text-foreground mb-6">Messages</h1>

        <div className="border border-border rounded-2xl overflow-hidden bg-card grid lg:grid-cols-[320px_1fr] min-h-[520px]">
          {/* Inbox list */}
          <div className="border-r border-border">
            <div className="px-4 py-3 border-b border-border text-[12px] font-semibold text-muted-foreground uppercase tracking-wider">Inbox</div>
            {messages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-40 text-muted-foreground text-sm">
                <MessageSquare size={28} className="mb-2 opacity-30" /> No messages yet
              </div>
            )}
            {messages.map((msg) => (
              <button
                key={msg.id}
                onClick={() => handleOpen(msg.id)}
                className={`w-full text-left px-4 py-4 border-b border-border last:border-0 hover:bg-accent transition-colors ${activeId === msg.id ? "bg-accent" : ""}`}
              >
                <div className="flex items-start gap-2">
                  <div className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center text-primary font-bold text-sm shrink-0">
                    {msg.from.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <span className={`font-medium text-[13px] ${msg.unread ? "text-foreground" : "text-muted-foreground"}`}>{msg.from}</span>
                      <span className="text-[11px] text-muted-foreground ml-2 shrink-0">{msg.time}</span>
                    </div>
                    <div className="text-[12px] text-muted-foreground truncate">{msg.item}</div>
                    <div className="text-[12px] text-muted-foreground truncate">{msg.message}</div>
                  </div>
                  {msg.unread && <Circle size={8} className="fill-primary text-primary shrink-0 mt-1.5" />}
                </div>
              </button>
            ))}
          </div>

          {/* Thread panel */}
          {activeMsg ? (
            <div className="flex flex-col h-full">
              <div className="px-6 py-4 border-b border-border flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/15 flex items-center justify-center text-primary font-bold">
                  {activeMsg.from.charAt(0)}
                </div>
                <div>
                  <div className="font-semibold text-foreground">{activeMsg.from}</div>
                  <div className="text-[12px] text-muted-foreground">Re: {activeMsg.item}</div>
                </div>
              </div>
              <div className="flex-1 p-6 space-y-4">
                <div className="flex justify-start">
                  <div className="max-w-[75%] bg-accent rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-foreground">
                    {activeMsg.message}
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="max-w-[75%] bg-primary text-white rounded-2xl rounded-tr-sm px-4 py-3 text-sm">
                    Thanks! I'll confirm the details shortly.
                  </div>
                </div>
              </div>
              <div className="p-4 border-t border-border flex gap-3">
                <input className="flex-1 border border-border bg-background rounded-xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary" placeholder="Type a message…" />
                <button className="px-4 py-2.5 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors">Send</button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center text-muted-foreground text-sm">
              Select a conversation
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
