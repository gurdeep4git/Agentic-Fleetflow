import ChatArea from "./ChatArea";
import ChatInput from "./ChatInput";
import { useChat } from "../hooks/useChat";

const ChatWindow = () => {
  const { messages, handleSendMessage, isLoading, isError } = useChat();

  return (
    <div className="flex h-[calc(100vh-64px)] w-full justify-center bg-slate-50 p-6">
      <div className="flex h-full w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
        {/* Header */}
        <div className="flex items-center gap-3 bg-[#034f84] px-6 py-4 text-white">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#009fac] font-semibold">
            AI
          </div>

          <div>
            <h1 className="text-lg font-semibold">Fleet AI Assistant</h1>
            <p className="text-sm text-blue-100">
              Ask anything about your fleet
            </p>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#8de280]" />
            <span className="text-sm text-blue-100">Online</span>
          </div>
        </div>

        {/* Chat */}
        <div className="min-h-0 flex-1">
          <ChatArea messages={messages} isLoading={isLoading} />
        </div>

        {/* Input */}
        <div className="border-t border-slate-200 bg-white p-4">
          <ChatInput onSend={handleSendMessage} />
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
