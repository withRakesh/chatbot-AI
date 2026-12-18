import { useState } from "react";
import axios from "axios";
import ChatHeader from "./components/ChatHeader";
import ChatMessages from "./components/ChatMessages";
import ChatInput from "./components/ChatInput";

// Backend URL comes from frontend/.env (VITE_API_URL), no trailing slash
const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/+$/, "");

function App() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (userMessage) => {
    const updatedMessages = [...messages, { role: "user", content: userMessage }];
    setMessages(updatedMessages);
    setLoading(true);

    try {
      const response = await axios.post(
        `${API_URL}/api/chat`,
        { messages: updatedMessages },
        { timeout: 130000 }
      );

      setMessages([...updatedMessages, { role: "assistant", content: response.data.reply }]);
    } catch (error) {
      console.error("Chat Error:", error);

      // Show the real reason instead of a generic message
      const reason = error.response?.data?.error
        || (error.code === "ERR_NETWORK"
          ? `Can't reach the server at ${API_URL}. Check that it is running and that CORS allows this site.`
          : "Something went wrong. Please try again.");

      setMessages([...updatedMessages, { role: "assistant", content: reason }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-dvh justify-center bg-slate-100 text-slate-800 dark:bg-slate-950 dark:text-slate-100 sm:p-6">
      <div className="flex w-full max-w-3xl flex-col overflow-hidden bg-white dark:bg-slate-900 sm:rounded-3xl sm:border sm:border-slate-200 sm:shadow-xl dark:sm:border-slate-800">
        <ChatHeader onNewChat={() => setMessages([])} loading={loading} />
        <ChatMessages messages={messages} loading={loading} onSend={handleSend} />
        <ChatInput onSend={handleSend} loading={loading} />
      </div>
    </div>
  );
}

export default App;