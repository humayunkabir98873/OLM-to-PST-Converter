import React, { useState } from 'react';
import Header from './components/Header';
import FileUpload from './components/FileUpload';
import ProcessingState from './components/ProcessingState';
import ResultView from './components/ResultView';
import { AppState, FileMetadata } from './types';
import { generateConversionReport } from './services/geminiService';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [fileMetadata, setFileMetadata] = useState<FileMetadata | null>(null);
  const [aiReport, setAiReport] = useState<string>('');

  const handleFileSelect = (file: File) => {
    setFileMetadata({
      name: file.name,
      size: file.size,
      type: file.type,
      lastModified: file.lastModified
    });
    setAppState(AppState.ANALYZING);

    // Simulate Analysis Phase
    setTimeout(() => {
      setAppState(AppState.CONVERTING);
    }, 3000);
  };

  const handleConversionComplete = async () => {
    setAppState(AppState.COMPLETED);
    if (fileMetadata) {
      // Trigger AI report generation
      const report = await generateConversionReport(fileMetadata);
      setAiReport(report);
    }
  };

  const handleReset = () => {
    setAppState(AppState.IDLE);
    setFileMetadata(null);
    setAiReport('');
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <Header />
      
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
            Convert OLM to PST
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Secure, client-side simulation for Outlook for Mac archives. 
            Supports large files up to <span className="font-semibold text-slate-900">5GB</span> with AI-powered integrity analysis.
          </p>
        </div>

        {appState === AppState.IDLE && (
          <FileUpload onFileSelect={handleFileSelect} maxSizeGB={5} />
        )}

        {(appState === AppState.ANALYZING || appState === AppState.CONVERTING) && (
          <ProcessingState 
            state={appState} 
            fileMetadata={fileMetadata} 
            onComplete={handleConversionComplete} 
          />
        )}

        {appState === AppState.COMPLETED && (
          <ResultView 
            fileMetadata={fileMetadata} 
            aiReport={aiReport}
            onReset={handleReset}
          />
        )}
      </main>

      {/* Footer / Disclaimer */}
      <footer className="fixed bottom-0 w-full bg-white border-t border-slate-200 py-4 z-40">
        <div className="max-w-5xl mx-auto px-4 text-center text-xs text-slate-400">
          <p>© 2024 Smart Converter Pro. Files are processed locally for privacy. AI Analysis powered by Google Gemini.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;