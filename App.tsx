
import React, { useState, useCallback } from 'react';
import FileUpload from './components/FileUpload';
import LoadingIndicator from './components/LoadingIndicator';
import TranscriptDisplay from './components/TranscriptDisplay';
import { transcribeAudio } from './services/geminiService';

type Status = 'idle' | 'processing' | 'success' | 'error';

const App: React.FC = () => {
  const [status, setStatus] = useState<Status>('idle');
  const [transcript, setTranscript] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [fileName, setFileName] = useState<string>('');

  const handleFileUpload = useCallback(async (file: File) => {
    setStatus('processing');
    setFileName(file.name);
    setError('');
    setTranscript('');
    try {
      const result = await transcribeAudio(file);
      setTranscript(result);
      setStatus('success');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred during transcription.';
      console.error(err);
      setError(errorMessage);
      setStatus('error');
    }
  }, []);

  const handleReset = useCallback(() => {
    setStatus('idle');
    setTranscript('');
    setError('');
    setFileName('');
  }, []);

  const renderContent = () => {
    switch (status) {
      case 'idle':
        return <FileUpload onFileSelect={handleFileUpload} />;
      case 'processing':
        return <LoadingIndicator fileName={fileName} />;
      case 'success':
        return <TranscriptDisplay transcript={transcript} onReset={handleReset} />;
      case 'error':
        return (
          <div className="text-center">
            <h2 className="text-xl font-bold text-red-500 mb-4">Transcription Failed</h2>
            <p className="text-gray-400 mb-6 bg-red-900/20 p-4 rounded-lg">{error}</p>
            <button
              onClick={handleReset}
              className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500 transition-colors"
            >
              Try Again
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <main className="min-h-screen bg-gray-900 text-gray-200 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-600">
            Gemini Audio Transcriber
          </h1>
          <p className="mt-4 text-lg text-gray-400">
            Upload an audio file and get a timestamped, speaker-diarized transcript.
          </p>
        </header>
        <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-2xl p-6 sm:p-10 border border-gray-700 min-h-[300px] flex items-center justify-center">
          {renderContent()}
        </div>
        <footer className="text-center mt-8 text-gray-500 text-sm">
          <p>Powered by Google Gemini API</p>
        </footer>
      </div>
    </main>
  );
};

export default App;
