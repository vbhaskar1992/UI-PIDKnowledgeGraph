import React, { useState, useRef, useEffect } from "react";
import { Role } from "./types";
import type { Message } from "./types";
import { ChatInput } from "./components/ChatInput";
import { MessageBubble } from "./components/MessageBubble";
import { ConsoleSidebar } from "./components/ConsoleSidebar";
import { BotIcon } from "./components/Icons";
import { UploadTab } from "./components/UploadTab";

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: Role.MODEL,
      content:
        "Hello! After extracting data from a file, you can ask me questions about it here.",
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [apiResponses, setApiResponses] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<"upload" | "chat">("upload");

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, isLoading]);

  const handleSend = async (prompt: string) => {
    setMessages((prev) => [...prev, { role: Role.USER, content: prompt }]);
    setIsLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:5002/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: prompt }),
      });

      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(
          `HTTP error! status: ${res.status}, message: ${errorText}`
        );
      }

      const data = await res.json();
      setApiResponses((prev) => [...prev, data]);

      setMessages((prev) => [
        ...prev,
        {
          role: Role.MODEL,
          content: typeof data.response === "string" ? data.response : "",
          cypher: data.cypher,
          results: data.results,
        },
      ]);
    } catch (error) {
      console.error("Error sending message:", error);
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred.";
      setMessages((prev) => [
        ...prev,
        { role: Role.ERROR, content: `Error: ${errorMessage}` },
      ]);
      setApiResponses((prev) => [...prev, { error: errorMessage }]);
    } finally {
      setIsLoading(false);
    }
  };

  const TabButton: React.FC<{
    label: string;
    isActive: boolean;
    onClick: () => void;
  }> = ({ label, isActive, onClick }) => (
    <button
      onClick={onClick}
      className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 focus:outline-none ${
        isActive
          ? "bg-gemini-blue text-white shadow-md"
          : "text-gray-400 hover:bg-gemini-dark-surface hover:text-gemini-dark-text"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="flex h-screen w-screen font-sans bg-gemini-dark-bg text-gemini-dark-text">
      <main className="flex flex-col grow h-screen">
        <header className="shrink-0 flex items-center justify-between p-4 border-b border-gray-700 bg-gemini-dark-bg">
          <h1 className="text-xl font-semibold">Knowledge Graph Chat </h1>
          <div className="flex items-center space-x-2 bg-gemini-dark-surface p-1 rounded-lg">
            <TabButton
              label="Upload and Extract"
              isActive={activeTab === "upload"}
              onClick={() => setActiveTab("upload")}
            />
            <TabButton
              label="Chat with Data"
              isActive={activeTab === "chat"}
              onClick={() => setActiveTab("chat")}
            />
          </div>
        </header>

        <div className="grow overflow-y-auto">
          {activeTab === "upload" && <UploadTab />}
          {activeTab === "chat" && (
            <div className="p-4 md:p-6">
              <div className="space-y-6">
                {messages.map((msg, index) => (
                  <MessageBubble key={index} message={msg} />
                ))}
                {isLoading && (
                  <div className="flex items-start gap-3 w-full max-w-2xl mx-auto flex-row">
                    <div className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-gemini-dark-surface">
                      <BotIcon className="w-5 h-5 text-gemini-dark-text" />
                    </div>
                    <div className="flex items-center space-x-1 bg-gemini-dark-surface rounded-xl px-4 py-3">
                      <span
                        className="w-2 h-2 bg-gemini-blue rounded-full animate-pulse"
                        style={{ animationDelay: "75ms" }}
                      ></span>
                      <span
                        className="w-2 h-2 bg-gemini-blue rounded-full animate-pulse"
                        style={{ animationDelay: "150ms" }}
                      ></span>
                      <span
                        className="w-2 h-2 bg-gemini-blue rounded-full animate-pulse"
                        style={{ animationDelay: "300ms" }}
                      ></span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>
          )}
        </div>
        {activeTab === "chat" && (
          <div className="py-4 bg-gemini-dark-bg/80 backdrop-blur-sm border-t border-gray-800">
            <ChatInput onSend={handleSend} isLoading={isLoading} />
          </div>
        )}
      </main>
      <ConsoleSidebar responses={apiResponses} />
    </div>
  );
};

export default App;
