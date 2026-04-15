
import React, { useState, useCallback } from 'react';
import { CopyIcon } from './icons/CopyIcon';
import { CheckIcon } from './icons/CheckIcon';

interface TranscriptDisplayProps {
  transcript: string;
  onReset: () => void;
}

const TranscriptDisplay: React.FC<TranscriptDisplayProps> = ({ transcript, onReset }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(transcript);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  }, [transcript]);

  return (
    <div className="w-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-100">Transcript</h2>
        <button
          onClick={handleCopy}
          className="flex items-center px-4 py-2 bg-gray-700 text-sm rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 transition-all"
        >
          {isCopied ? (
            <>
              <CheckIcon className="w-4 h-4 mr-2 text-green-400" />
              Copied!
            </>
          ) : (
            <>
              <CopyIcon className="w-4 h-4 mr-2" />
              Copy
            </>
          )}
        </button>
      </div>
      <div className="bg-gray-900/70 p-4 rounded-lg flex-grow max-h-[50vh] overflow-y-auto border border-gray-700">
        <pre className="text-gray-300 whitespace-pre-wrap break-words font-mono text-sm leading-relaxed">
          {transcript}
        </pre>
      </div>
      <button
        onClick={onReset}
        className="mt-6 px-6 py-2 bg-indigo-600 text-white font-semibold rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-colors self-center"
      >
        Transcribe Another File
      </button>
    </div>
  );
};

export default TranscriptDisplay;
