import { useState } from "react";
import { ArrowUp } from "lucide-react";

function ChatInput({ onSend, loading }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    onSend(input.trim());
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) handleSubmit(e);
  };

  return (
    <form onSubmit={handleSubmit} className="px-4 pb-3 sm:px-6">
      <div className="flex items-end gap-2 rounded-3xl border border-slate-300 bg-slate-50 p-2 focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/15 dark:border-slate-700 dark:bg-slate-800">
        <textarea
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message Ollama AI"
          aria-label="Message"
          className="field-sizing-content max-h-40 flex-1 resize-none bg-transparent px-3 py-2 outline-none placeholder:text-slate-400"
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          aria-label="Send message"
          className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-indigo-600 text-white transition hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:cursor-not-allowed disabled:bg-slate-300 dark:disabled:bg-slate-700"
        >
          <ArrowUp size={20} />
        </button>
      </div>
      <p className="mt-2 text-center text-xs text-slate-400">Enter to send, Shift + Enter for a new line</p>
    </form>
  );
}

export default ChatInput;