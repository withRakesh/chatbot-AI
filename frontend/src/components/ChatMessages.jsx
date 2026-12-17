import { useEffect, useRef } from "react";
import { Bot } from "lucide-react";

const suggestions = [
  "Explain React hooks with a simple example",
  "Ask me 5 Java interview questions",
  "Write a SQL query to find the second highest salary",
  "How does JWT authentication work?",
];

function Avatar() {
  return (
    <div className="grid size-8 shrink-0 place-items-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-300">
      <Bot size={18} />
    </div>
  );
}

function ChatMessages({ messages, loading, onSend }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  return (
    <main className="min-h-0 flex-1 overflow-y-auto px-4 py-6 sm:px-6">
      {messages.length === 0 ? (
        <div className="flex min-h-full flex-col justify-center gap-6">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">How can I help you today?</h2>
            <p className="mt-2 text-slate-500 dark:text-slate-400">Pick a question or type your own.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {suggestions.map((text) => (
              <button
                key={text}
                type="button"
                onClick={() => onSend(text)}
                className="cursor-pointer rounded-2xl border border-slate-200 p-4 text-left text-sm transition hover:border-indigo-400 hover:bg-indigo-50 focus-visible:outline-2 focus-visible:outline-indigo-500 dark:border-slate-700 dark:hover:bg-indigo-500/10"
              >
                {text}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {messages.map((message, index) =>
            message.role === "user" ? (
              <div key={index} className="flex justify-end">
                <p className="max-w-[80%] whitespace-pre-wrap break-words rounded-2xl rounded-br-md bg-indigo-600 px-4 py-2.5 leading-relaxed text-white">
                  {message.content}
                </p>
              </div>
            ) : (
              <div key={index} className="flex gap-3">
                <Avatar />
                <p className="min-w-0 whitespace-pre-wrap break-words pt-1 leading-relaxed">{message.content}</p>
              </div>
            )
          )}

          {loading && (
            <div className="flex items-center gap-3" role="status" aria-label="Ollama AI is thinking">
              <Avatar />
              <div className="flex gap-1">
                {["", "[animation-delay:150ms]", "[animation-delay:300ms]"].map((delay, i) => (
                  <span key={i} className={`size-2 rounded-full bg-indigo-400 motion-safe:animate-bounce ${delay}`} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      <div ref={bottomRef} />
    </main>
  );
}

export default ChatMessages;