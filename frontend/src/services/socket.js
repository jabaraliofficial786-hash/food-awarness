import { io } from "socket.io-client";

// One shared connection. It is created disconnected and connected only after login
// (see AuthContext), sending the JWT so the server knows who is chatting.
const socket = io(import.meta.env.VITE_SOCKET_URL || "http://localhost:5000", {
  autoConnect: false,
  auth: (cb) => cb({ token: localStorage.getItem("fa_token") }),
});

export default socket;
