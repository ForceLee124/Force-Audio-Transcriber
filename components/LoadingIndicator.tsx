
import React from 'react';

interface LoadingIndicatorProps {
  fileName: string;
}

const LoadingIndicator: React.FC<LoadingIndicatorProps> = ({ fileName }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-indigo-500"></div>
      <p className="mt-6 text-lg font-semibold text-gray-300">Transcribing audio...</p>
      <p className="mt-2 text-sm text-gray-500 max-w-xs truncate">{fileName}</p>
      <p className="mt-1 text-xs text-gray-600">This may take a few moments depending on the audio length.</p>
    </div>
  );
};

export default LoadingIndicator;
