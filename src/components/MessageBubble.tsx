import React from "react";
import { Role } from "../types";
import type { Message } from "../types";
import { UserIcon, BotIcon } from "./Icons";

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === Role.USER;
  const isError = message.role === Role.ERROR;

  const bubbleClasses = isUser
    ? "bg-gemini-blue text-white self-end"
    : isError
    ? "bg-red-500/20 text-red-200 self-start"
    : "bg-gemini-dark-surface text-gemini-dark-text self-start";

  const containerClasses = isUser ? "flex-row-reverse" : "flex-row";

  return (
    <div
      className={`flex items-start gap-3 w-full max-w-2xl mx-auto ${containerClasses}`}
    >
      <div
        className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
          isUser ? "bg-gemini-blue" : "bg-gemini-dark-surface"
        }`}
      >
        {isUser ? (
          <UserIcon className="w-5 h-5 text-white" />
        ) : (
          <BotIcon className="w-5 h-5 text-gemini-dark-text" />
        )}
      </div>
      <div
        className={`rounded-xl px-4 py-3 text-sm md:text-base whitespace-pre-wrap ${bubbleClasses}`}
      >
        {message.content}
        {message.cypher && (
          <pre className="bg-gray-900 text-green-400 rounded p-2 mb-2">
            {message.cypher}
          </pre>
        )}
        {message.results && (
          <pre className="bg-gray-800 text-gray-200 rounded p-2">
            {JSON.stringify(message.results, null, 2)}
          </pre>
        )}
      </div>
    </div>
  );
};
