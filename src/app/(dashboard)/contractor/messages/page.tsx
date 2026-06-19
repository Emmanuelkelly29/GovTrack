"use client";
import { useRef, useState } from "react";
import { Send, MessageSquare, Paperclip } from "lucide-react";

type Message = { id: number; from: string; role: string; text: string; time: string; isMe: boolean };

const INITIAL_THREADS = [
  {
    id: 1, contact: "Engr. Adeniyi Bello", role: "Commissioner", project: "Ijebu-Ode Ring Road",
    avatar: "AB", unread: 2,
    messages: [
      { id: 1, from: "Engr. Adeniyi Bello", role: "Commissioner", text: "Please provide the updated completion timeline for Phase 2.", time: "09:14 AM", isMe: false },
      { id: 2, from: "Me", role: "Contractor", text: "Phase 2 is on track for completion by August 15th. Materials have been delivered.", time: "09:32 AM", isMe: true },
      { id: 3, from: "Engr. Adeniyi Bello", role: "Commissioner", text: "What about the drainage concern raised last week?", time: "10:05 AM", isMe: false },
    ]
  },
  {
    id: 2, contact: "GovTrack Admin", role: "Admin", project: "System",
    avatar: "GA", unread: 1,
    messages: [
      { id: 1, from: "GovTrack Admin", role: "Admin", text: "Your Q3 performance report has been reviewed. Score: 78/100.", time: "Yesterday", isMe: false },
    ]
  },
];

export default function ContractorMessagesPage() {
  const [activeThread, setActiveThread] = useState(0);
  const [newMsg, setNewMsg] = useState("");
  const [threads, setThreads] = useState(INITIAL_THREADS);
  const [attachmentName, setAttachmentName] = useState("");
  const attachmentInputRef = useRef<HTMLInputElement>(null);

  const thread = threads[activeThread];

  const send = () => {
    if (!newMsg.trim()) return;
    const updated = [...threads];
    updated[activeThread].messages.push({
      id: Date.now(), from: "Me", role: "Contractor",
      text: newMsg, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), isMe: true
    });
    setThreads(updated);
    setNewMsg("");
    setAttachmentName("");
  };

  return (
    <div className="h-[calc(100vh-200px)] flex gap-0 rounded-2xl overflow-hidden border border-white/10">
      {/* Thread list */}
      <div className="w-72 flex-shrink-0 bg-[#0A1628] border-r border-white/10 flex flex-col">
        <div className="p-4 border-b border-white/10">
          <h2 className="font-semibold text-white flex items-center gap-2"><MessageSquare className="w-4 h-4 text-green-400" /> Messages</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {threads.map((t, i) => (
            <button key={t.id} onClick={() => setActiveThread(i)}
              className={`w-full p-4 text-left border-b border-white/5 hover:bg-white/5 transition-colors ${activeThread === i ? "bg-white/8" : ""}`}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {t.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-white truncate">{t.contact}</span>
                    {t.unread > 0 && <span className="w-5 h-5 rounded-full bg-green-500 text-white text-xs flex items-center justify-center flex-shrink-0">{t.unread}</span>}
                  </div>
                  <div className="text-xs text-[#4A6580] truncate">{t.project}</div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Message area */}
      <div className="flex-1 flex flex-col bg-[#050D1B]">
        <div className="p-4 border-b border-white/10 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold">
            {thread.avatar}
          </div>
          <div>
            <div className="font-semibold text-white text-sm">{thread.contact}</div>
            <div className="text-xs text-[#4A6580]">{thread.role} · {thread.project}</div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {thread.messages.map((m) => (
            <div key={m.id} className={`flex ${m.isMe ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[70%] rounded-2xl px-4 py-2.5 text-sm ${
                m.isMe ? "bg-green-600 text-white rounded-br-sm" : "bg-white/10 text-white rounded-bl-sm"}`}>
                <p>{m.text}</p>
                <p className="text-xs mt-1 opacity-60 text-right">{m.time}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-white/10 flex items-center gap-3">
          <input
            ref={attachmentInputRef}
            type="file"
            className="hidden"
            onChange={(event) => setAttachmentName(event.target.files?.[0]?.name ?? "")}
          />
          <button onClick={() => attachmentInputRef.current?.click()} className="text-[#4A6580] hover:text-white transition-colors"><Paperclip className="w-5 h-5" /></button>
          <input value={newMsg} onChange={(e) => setNewMsg(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Type a message..." className="input-field flex-1" />
          {attachmentName && <span className="max-w-40 truncate text-xs text-cyan-300">{attachmentName}</span>}
          <button onClick={send} className="btn-primary px-4 py-2">
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
