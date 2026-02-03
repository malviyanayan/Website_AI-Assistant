import React, { useState, useRef, useEffect } from "react";

function ChatBot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = {
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8080/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          prompt: userMessage.content,
        }),
      });

      if (!response.ok) {
        throw new Error("Server error");
      }

      const aiText = await response.text();

      const aiMessage = {
        role: "ai",
        content: aiText || "No response from AI.",
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "ai",
          content: "Sorry, something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="offcanvas offcanvas-end text-bg-dark"
      tabIndex="-1"
      id="aiChatCanvas"
      style={{ width: "380px" }}
    >
      {/* Header */}
      <div className="offcanvas-header border-bottom border-secondary">
        <h5 className="offcanvas-title d-flex align-items-center gap-2">
          <i className="fa-solid fa-robot text-primary"></i>
          Nova AI Assistant
        </h5>
        <button
          type="button"
          className="btn-close btn-close-white"
          data-bs-dismiss="offcanvas"
        ></button>
      </div>

      {/* Body */}
      <div className="offcanvas-body d-flex flex-column p-3">
        {/* Chat Area */}
        <div className="flex-grow-1 mb-3 chat-area" style={{ overflowY: "auto" }}>
          {messages.length === 0 ? (
            <div className="d-flex justify-content-center align-items-center h-100">
              <div className="text-secondary small border border-secondary rounded px-3 py-2">
                Say hi to start the conversation...
              </div>
            </div>
          ) : (
            messages.map((msg, index) => (
              <div
                key={index}
                className={`d-flex mb-3 ${
                  msg.role === "user"
                    ? "justify-content-end"
                    : "justify-content-start"
                }`}
              >
                <div
                  className={`p-2 rounded-3 ${
                    msg.role === "user"
                      ? "bg-primary text-white"
                      : "bg-secondary bg-opacity-25 text-light"
                  }`}
                  style={{ maxWidth: "80%" }}
                >
                  {msg.content}
                </div>
              </div>
            ))
          )}

          {loading && (
            <div className="text-secondary small">typing...</div>
          )}

          <div ref={chatEndRef}></div>
        </div>

        {/* Input */}
        <div className="border-top border-secondary pt-2">
          <div className="input-group">
            <input
              type="text"
              className="form-control bg-dark text-light border-secondary"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              disabled={loading}
            />
            <button
              className="btn btn-primary"
              onClick={sendMessage}
              disabled={loading}
            >
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatBot;
