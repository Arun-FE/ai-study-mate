import React, { useState } from "react";
import "./ChatAssistant.css"; // optional styling file

const ChatAssistant = () => {
  const [messages, setMessages] = useState([]);
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  const sendPrompt = async () => {
    if (!prompt.trim()) return;
    setMessages((m) => [...m, { role: "user", text: prompt }]);
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();

      if (data.response) {
        setMessages((m) => [...m, { role: "assistant", text: data.response }]);
      } else if (data.error) {
        setMessages((m) => [
          ...m,
          { role: "assistant", text: "Error: " + data.error },
        ]);
      }
    } catch (error) {
      setMessages((m) => [
        ...m,
        { role: "assistant", text: "Network error. Please try again." },
      ]);
    } finally {
      setLoading(false);
      setPrompt("");
    }
  };

  return (
    <section className="panel">
      <h2>Chat Assistant</h2>

      <div className="chat-window">
        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.role}`}>
            <strong>{m.role === "user" ? "You" : "AI"}:</strong>
            <div>{m.text}</div>
          </div>
        ))}
      </div>

      <div className="input-row">
        <input
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask your study question..."
          onKeyDown={(e) => e.key === "Enter" && sendPrompt()}
        />
        <button onClick={sendPrompt} disabled={loading}>
          {loading ? "Thinking..." : "Send"}
        </button>
      </div>
    </section>
  );
};

export default ChatAssistant;
