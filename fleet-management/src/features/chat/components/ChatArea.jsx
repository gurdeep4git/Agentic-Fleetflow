const ChatArea = ({ messages, isLoading  }) => {
  return (
    <div className="h-full overflow-y-auto bg-slate-50 px-6 py-6">
      <div className="mx-auto flex max-w-3xl flex-col gap-5">
        {messages.map((message) => {
          const isUser = message.role === "user";

          return (
            <div
              key={message.id}
              className={`flex ${isUser ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                  isUser
                    ? "rounded-br-md bg-[#034f84] text-white"
                    : "rounded-bl-md border border-slate-200 bg-white text-slate-700 shadow-sm"
                }`}
              >
                {message.content}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ChatArea;
