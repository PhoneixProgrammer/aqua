"use client"
import { useState } from "react";
import { sampleUser } from "../../data/user";
import Link from "next/link";

export default function Chat() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: `Hey ${sampleUser.name}! I'm Aqua 💧 — your friendly life mentor. Ask me anything about money, school, career, or weekend plans.` }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMsg = { role: "user", content: input };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input, userProfile: sampleUser }),
      });
      const data = await res.json();
      const botMsg = { role: "assistant", content: data.reply };
      setMessages((m) => [...m, botMsg]);
    } catch (err) {
      setMessages((m) => [...m, { role: "assistant", content: "Something went wrong. Try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-4 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-lg mx-auto bg-white rounded-xl shadow p-4 flex flex-col h-[80vh]">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-xl font-bold">💧 Aqua Mentor</h1>
          <Link href="/" className="text-sm text-blue-500">Dashboard</Link>
        </div>

        <div className="flex-1 overflow-auto p-2 space-y-3" id="messages">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`${m.role === "user" ? "bg-blue-200 text-right" : "bg-gray-100 text-left"} p-3 rounded-lg max-w-[80%]`}>
                <div className="whitespace-pre-wrap">{m.content}</div>
              </div>
            </div>
          ))}
          {loading && <div className="text-sm text-gray-500">Aqua is typing…</div>}
        </div>

        <div className="mt-3 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Aqua anything..."
            className="flex-1 p-2 border rounded-lg focus:outline-none"
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button onClick={sendMessage} className="bg-blue-600 text-white px-4 rounded-lg">Send</button>
        </div>
      </div>
    </div>
  );
}
