import { useState } from "react";

const ChatInput = ({onSend}) => {
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage) {
      return;
    }

    onSend(trimmedMessage);
    setMessage("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex max-w-3xl items-end gap-3"
    >
      <div className="flex flex-1 items-center rounded-xl border border-slate-300 bg-white px-4 py-2 transition focus-within:border-[#009fac] focus-within:ring-2 focus-within:ring-[#009fac]/20">
        <input
          type="text"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Ask Fleet AI..."
          className="w-full bg-transparent py-2 text-sm text-slate-700 outline-none placeholder:text-slate-400"
        />
      </div>

      <button
        type="submit"
        disabled={!message.trim()}
        className="rounded-xl bg-[#009fac] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#0077a5] disabled:cursor-not-allowed disabled:opacity-50"
      >
        Send
      </button>
    </form>
  );
};

export default ChatInput;
