import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useAuth } from "./AuthContext";
import socket from "../services/socket";
import { getUnread } from "../services/messageService";

const ChatContext = createContext(null);
const EMPTY = { total: 0, byConsultation: {} };

// Keeps the unread-message counts (navbar badge, dashboard cards, "Open Chat" badges) up to date.
export const ChatProvider = ({ children }) => {
  const { user } = useAuth();
  const [unread, setUnread] = useState(EMPTY);
  const activeRef = useRef(null); // consultation whose chat window is open right now

  const refreshUnread = useCallback(async () => {
    if (!user) return;
    try {
      setUnread(await getUnread());
    } catch {
      /* ignore - badge just stays as it was */
    }
  }, [user?.id]);

  useEffect(() => {
    if (!user) {
      setUnread(EMPTY);
      return;
    }
    refreshUnread();

    const onNotify = (n) => {
      // if that chat is open, ChatWindow marks it read itself
      if (n.consultationId === activeRef.current) return;
      refreshUnread();
    };
    socket.on("newMessageNotification", onNotify);
    return () => socket.off("newMessageNotification", onNotify);
  }, [user?.id, refreshUnread]);

  const setActiveConsultation = useCallback((id) => {
    activeRef.current = id;
  }, []);

  return (
    <ChatContext.Provider value={{ unread, refreshUnread, setActiveConsultation }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => useContext(ChatContext);
