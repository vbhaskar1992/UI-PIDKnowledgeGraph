import React, { useState, useCallback, useRef } from "react";
import { UploadIcon } from "./Icons";

export const UploadTab: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [extractSuccess, setExtractSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setExtractSuccess(false);
    }
  };

  const onDropzoneClick = () => {
    fileInputRef.current?.click();
  };

  const handleDragEnter = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      setExtractSuccess(false);
    }
  }, []);

  const handleExtract = () => {
    if (!file) return;
    setIsExtracting(true);
    console.log("Extracting data from:", file.name);

    // Simulate API call
    setTimeout(() => {
      setIsExtracting(false);
      setExtractSuccess(true);
    }, 2000);
  };

  const removeFile = () => {
    setFile(null);
    setExtractSuccess(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-full p-4 md:p-8 text-gemini-dark-text">
      <div className="w-full max-w-2xl">
        <div
          onClick={onDropzoneClick}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          className={`flex flex-col items-center justify-center p-10 border-2 border-dashed rounded-lg cursor-pointer transition-colors duration-200 ${
            isDragging
              ? "border-gemini-blue bg-gemini-dark-surface/50"
              : "border-gray-600 hover:border-gray-500"
          }`}
        >
          <UploadIcon className="w-12 h-12 text-gray-500 mb-4" />
          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx,.txt"
          />
          <p className="text-gray-400">
            <span className="font-semibold text-gemini-blue">
              Click to upload
            </span>{" "}
            or drag and drop
          </p>
          <p className="text-xs text-gray-500 mt-1">
            PDF, DOCX, TXT (max. 10MB)
          </p>
        </div>

        {file && (
          <div className="mt-6 p-4 bg-gemini-dark-surface rounded-lg flex items-center justify-between animate-fade-in">
            <div className="grow overflow-hidden">
              <p className="text-sm font-medium truncate">{file.name}</p>
              <p className="text-xs text-gray-400">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
            <button
              onClick={removeFile}
              className="ml-4 shrink-0 text-gray-400 hover:text-white text-2xl font-light"
              aria-label="Remove file"
            >
              &times;
            </button>
          </div>
        )}

        {extractSuccess && (
          <div className="mt-4 text-center text-green-400 text-sm animate-fade-in">
            File extracted successfully! You can now chat with your data in the
            next tab.
          </div>
        )}

        <div className="mt-8">
          <button
            onClick={handleExtract}
            disabled={!file || isExtracting || extractSuccess}
            className="w-full bg-gemini-blue text-white font-bold py-3 px-4 rounded-lg disabled:bg-gray-600 disabled:cursor-not-allowed enabled:hover:bg-blue-700 transition-all duration-200"
          >
            {isExtracting ? "Extracting..." : "Extract Data"}
          </button>
        </div>
      </div>
      <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fadeIn 0.3s ease-out forwards;
                }
            `}</style>
    </div>
  );
};
