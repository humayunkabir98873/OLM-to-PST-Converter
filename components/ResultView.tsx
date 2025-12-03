import React from 'react';
import { Download, CheckCircle, Sparkles, RefreshCcw } from 'lucide-react';
import { FileMetadata } from '../types';

interface ResultViewProps {
  fileMetadata: FileMetadata | null;
  aiReport: string;
  onReset: () => void;
}

const ResultView: React.FC<ResultViewProps> = ({ fileMetadata, aiReport, onReset }) => {
  const pstName = fileMetadata?.name.replace('.olm', '.pst') || 'archive.pst';

  return (
    <div className="max-w-3xl mx-auto mt-12 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Success Banner */}
      <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-8 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <CheckCircle className="w-64 h-64 text-emerald-600" />
        </div>
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6 ring-8 ring-emerald-50">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Conversion Successful</h2>
          <p className="text-slate-600 mb-8 max-w-md">
            Your file has been processed and converted to the PST format securely.
          </p>
          
          <button className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-emerald-200 transition-all transform hover:scale-105 active:scale-95">
            <Download className="w-5 h-5" />
            <span>Download {pstName}</span>
          </button>
        </div>
      </div>

      {/* AI Analysis Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 px-6 py-4 border-b border-indigo-100 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-indigo-600" />
            <h3 className="font-semibold text-slate-900">AI Conversion Report</h3>
          </div>
          <span className="text-xs font-medium px-2 py-1 bg-white text-indigo-600 rounded border border-indigo-100">
            Gemini 2.5 Analysis
          </span>
        </div>
        
        <div className="p-8">
          <div className="prose prose-slate prose-sm max-w-none">
            {aiReport ? (
              <div className="whitespace-pre-line text-slate-600 leading-relaxed">
                {aiReport}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-slate-400 space-y-3">
                <div className="w-8 h-8 border-2 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
                <p>Generating analysis...</p>
              </div>
            )}
          </div>
          
          <div className="mt-8 pt-6 border-t border-slate-100 flex justify-between items-center">
            <p className="text-xs text-slate-400">
              * Report generated based on metadata analysis.
            </p>
            <button 
              onClick={onReset}
              className="text-sm text-slate-500 hover:text-slate-900 flex items-center font-medium transition-colors"
            >
              <RefreshCcw className="w-4 h-4 mr-2" />
              Convert Another File
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultView;