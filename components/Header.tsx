import React from 'react';
import { RefreshCw, FileArchive } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <RefreshCw className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">OLM to PST</h1>
            <p className="text-xs text-slate-500 font-medium">Smart Converter Pro</p>
          </div>
        </div>
        <div className="hidden md:flex items-center space-x-6 text-sm font-medium text-slate-600">
          <span className="flex items-center hover:text-blue-600 cursor-pointer transition-colors">
            <FileArchive className="w-4 h-4 mr-2" />
            Format Guide
          </span>
          <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-100 text-xs">
            v2.4.0 (AI-Enabled)
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;