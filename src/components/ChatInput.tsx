import React, { useState, useRef, useEffect } from "react";
import { SendIcon } from "./Icons";

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
}

const suggestions = [
  "How many components are present in the database",
  "How many types of Relationships are present in the database?",
  "Provide list of components that the component with tag_number 1011-VES-301 is connected to?",
];

export const ChatInput: React.FC<ChatInputProps> = ({ onSend, isLoading }) => {
  const [inputValue, setInputValue] = useState("");
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    const trimmedInput = inputValue.trim();
    if (trimmedInput && !isLoading) {
      onSend(trimmedInput);
      setInputValue("");
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    if (!isLoading) {
      onSend(suggestion);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  useEffect(() => {
    if (textAreaRef.current) {
      textAreaRef.current.style.height = "auto";
      textAreaRef.current.style.height = `${textAreaRef.current.scrollHeight}px`;
    }
  }, [inputValue]);

  return (
    <div className="w-full max-w-3xl mx-auto px-4">
      {!isLoading && (
        <div className="flex justify-center gap-2 mb-3">
          {suggestions.map((s, i) => (
            <button
              key={i}
              onClick={() => handleSuggestionClick(s)}
              className="bg-gemini-dark-surface hover:bg-gray-700 text-gemini-dark-text text-sm font-medium py-2 px-4 rounded-full transition-colors duration-200"
              disabled={isLoading}
            >
              {s}
            </button>
          ))}
        </div>
      )}
      <div className="flex items-end bg-gemini-dark-surface rounded-2xl p-2 shadow-lg">
        <textarea
          ref={textAreaRef}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your message..."
          className="grow bg-transparent text-gemini-dark-text placeholder-gray-400 focus:outline-none resize-none max-h-48 px-2"
          rows={1}
          disabled={isLoading}
        />
        <button
          onClick={handleSend}
          disabled={isLoading || !inputValue.trim()}
          className="ml-2 shrink-0 bg-gemini-blue text-white rounded-full p-2.5 disabled:bg-gray-600 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gemini-dark-surface"
          aria-label="Send message"
        >
          <SendIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
