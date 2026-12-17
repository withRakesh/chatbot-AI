import { useState } from "react";
import axios from "axios";
import ChatHeader from "./components/ChatHeader";
import ChatMessages from "./components/ChatMessages";
import ChatInput from "./components/ChatInput";

function App() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async (userMessage) => {
    const updatedMessages = [...messages, { role: "user", content: userMessage }];
    setMessages(updatedMessages);
    setLoading(true);

    try {
      const response = await axios.post("http://localhost:5000/api/chat", {
        messages: updatedMessages,
      });
      setMessages([...updatedMessages, { role: "assistant", content: response.data.reply }]);
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages([
        ...updatedMessages,
        { role: "assistant", content: "I couldn’t get a reply. Check that your server and Ollama are running, then send your message again." },
      ]);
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