import { useEffect, useRef, useState } from "react";
import socket from "../services/socket";
import { getMessages, markConsultationRead } from "../services/messageService";
import { useChat } from "../context/ChatContext";
import { FaPaperPlane } from "react-icons/fa";

// merge by _id so a message that arrives live AND via history never shows twice
const merge = (prev, incoming) => {
  const map = new Map(prev.map((m) => [m._id, m]));
  incoming.forEach((m) => map.set(m._id, m));
  return [...map.values()].sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
};

// Real-time chat for ONE consultation (user <-> assigned adviser).
// Sender/receiver are decided by the server from the login token, not by this component.
const ChatWindow = ({ consultationId, currentUserId, title }) => {
  const { setActiveConsultation, refreshUnread } = useChat();
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    if (!consultationId) return;
    let cancelled = false;

    setMessages([]);
    setError("");
    setLoading(true);
    setActiveConsultation(consultationId);

    const join = () => socket.emit("joinRoom", consultationId);
    join();
    socket.on("connect", join); // rejoin the room if the connection drops and comes back

    const markRead = () => markConsultationRead(consultationId).then(refreshUnread).catch(() => {});

    getMessages(consultationId)
      .then((data) => {
        if (!cancelled) setMessages((prev) => merge(prev, data));
        return markRead();
      })
      .catch(() => !cancelled && setError("Unable to load messages"))
      .finally(() => !cancelled && setLoading(false));

    const handleReceive = (msg) => {
      if (String(msg.consultationId) !== String(consultationId)) return;
      setMessages((prev) => merge(prev, [msg]));
      if (String(msg.senderId) !== String(currentUserId)) markRead();
    };
    socket.on("receiveMessage", handleReceive);

    return () => {
      cancelled = true;
      socket.off("receiveMessage", handleReceive);
      socket.off("connect", join);
      setActiveConsultation(null);
    };
  }, [consultationId, currentUserId]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    const message = text.trim();
    if (!message || sending) return;
    setSending(true);
    setError("");
    socket.timeout(5000).emit("sendMessage", { consultationId, message }, (err, res) => {
      setSending(false);
      if (err) return setError("Message not sent. Check your connection and try again.");
      if (!res?.ok) return setError(res?.error || "Message could not be sent");
      setText("");
    });
  };

  if (!consultationId) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center text-gray-400">
        Select a conversation to start chatting.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col h-[480px]">
      <div className="px-4 py-3 border-b border-gray-100 font-semibold text-gray-800">{title || "Chat"}</div>

      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2 bg-gray-50">
        {loading ? (
          <p className="text-sm text-gray-400 text-center mt-6">Loading messages...</p>
        ) : messages.length === 0 ? (
          <p className="text-sm text-gray-400 text-center mt-6">No messages yet.</p>
        ) : (
          messages.map((m) => {
            const mine = String(m.senderId) === String(currentUserId);
            return (
              <div key={m._id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[75%] px-3 py-2 rounded-2xl text-sm whitespace-pre-wrap break-words ${
                    mine ? "bg-primary-600 text-white rounded-br-sm" : "bg-white border border-gray-200 rounded-bl-sm"
                  }`}
                >
                  {m.message}
                </div>
              </div>
            );
          })
        )}
        <div ref={bottomRef} />
      </div>

      {error && <div className="px-4 py-2 text-xs text-red-600 bg-red-50">{error}</div>}

      <form onSubmit={handleSend} className="border-t border-gray-100 p-3 flex gap-2">
        <input
          value={text}
          maxLength={1000}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type message..."
          className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
        <button
          type="submit"
          disabled={sending}
          className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-60"
          aria-label="Send"
        >
          <FaPaperPlane />
        </button>
      </form>
    </div>
  );
};

export default ChatWindow;
