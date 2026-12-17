import { Bot, Plus } from "lucide-react";

function ChatHeader({ onNewChat, loading }) {
  return (
    <header className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800 sm:px-6">
      <div className="flex items-center gap-3">
        <div className="grid size-10 place-items-center rounded-xl bg-indigo-600 text-white">
          <Bot size={22} />
        </div>
        <div>
          <h1 className="font-semibold leading-tight">Ollama AI</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">Powered by Llama 3.2</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onNewChat}
        disabled={loading}
        className="flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 px-3.5 py-2 text-sm font-medium transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-indigo-500 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:hover:bg-slate-800"
      >
        <Plus size={16} />
        New chat
      </button>
    </header>
  );
}

export default ChatHeader;