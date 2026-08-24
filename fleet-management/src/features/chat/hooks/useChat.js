import { useState } from "react";
import { chatService } from "../services/Chat";

export const useChat = () => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setError] = useState(null);

  const handleSendMessage = async (message) => {
    const newMessage = {
      id: Date.now(),
      role: "user",
      content: message,
    };

    setMessages((prev) => [...prev, newMessage]);
    setIsLoading(true);
    setError(null);

    try {
      const response = await chatService.sendMessage(message);

      const aiMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: response.answer,
      };

      // Add AI response to conversation
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error(error);
      setError("Unable to get a response. Please try again.");
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          type: "error",
          content: "Sorry, I couldn't process your request.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return {
    messages,
    handleSendMessage,
    isLoading,
    isError,
  };
};
