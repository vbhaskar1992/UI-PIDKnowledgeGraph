import React, { useRef, useEffect } from "react";

interface ConsoleSidebarProps {
  responses: any[];
}

export const ConsoleSidebar: React.FC<ConsoleSidebarProps> = ({
  responses,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [responses]);

  return (
    <aside className="hidden lg:flex flex-col w-full max-w-sm bg-gray-900/80 backdrop-blur-sm border-l border-gray-700 shadow-2xl">
      <div className="p-4 border-b border-gray-700">
        <h2 className="text-lg font-semibold text-gemini-dark-text">
          API Console Log
        </h2>
        <p className="text-xs text-gray-400">
          Showing raw Gemini API responses.
        </p>
      </div>
      <div ref={scrollRef} className="grow p-4 overflow-y-auto">
        {responses.length === 0 ? (
          <div className="text-center text-gray-500 mt-8">
            No responses yet.
          </div>
        ) : (
          responses.map((res, index) => (
            <div key={index} className="mb-4">
              <span className="text-xs font-mono text-green-400">
                [Response #{index + 1}]
              </span>
              <pre className="bg-black/50 p-3 rounded-lg text-xs text-gray-300 overflow-x-auto">
                <code>{JSON.stringify(res, null, 2)}</code>
              </pre>
            </div>
          ))
        )}
      </div>
    </aside>
  );
};
