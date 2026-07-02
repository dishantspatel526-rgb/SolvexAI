import { useState } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("👋 Welcome to Solvex AI");

  const sendMessage = async () => {
    if (!message.trim()) return;

    try {
      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: message,
        }),
      });

      const data = await res.json();
      setReply(data.reply);
    } catch {
      setReply("❌ Backend connection failed");
    }

    setMessage("");
  };

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "50px auto",
        fontFamily: "Arial",
      }}
    >
      <h1>🚀 Solvex AI</h1>

      <div
        style={{
          minHeight: "220px",
          border: "1px solid #ddd",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "20px",
          whiteSpace: "pre-wrap",
        }}
      >
        {reply}
      </div>

      <input
        type="text"
        placeholder="Ask anything..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{
          width: "80%",
          padding: "12px",
          fontSize: "16px",
        }}
      />

      <button
        onClick={sendMessage}
        style={{
          padding: "12px 20px",
          marginLeft: "10px",
          cursor: "pointer",
        }}
      >
        Send
      </button>
    </div>
  );
}

export default App;