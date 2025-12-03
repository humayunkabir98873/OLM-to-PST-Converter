import React, { useEffect, useState, useRef } from 'react';
import { Loader2, CheckCircle2, Cpu, Database, FileOutput, Terminal } from 'lucide-react';
import { AppState, LogEntry, FileMetadata } from '../types';

interface ProcessingStateProps {
  state: AppState;
  fileMetadata: FileMetadata | null;
  onComplete: () => void;
}

const ProcessingState: React.FC<ProcessingStateProps> = ({ state, fileMetadata, onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const logsEndRef = useRef<HTMLDivElement>(null);

  const addLog = (message: string, type: LogEntry['type'] = 'info') => {
    setLogs(prev => [...prev, { timestamp: new Date(), message, type }]);
  };

  useEffect(() => {
    if (logsEndRef.current) {
      logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  useEffect(() => {
    if (state === AppState.ANALYZING) {
      addLog('Initializing upload stream...', 'info');
      
      let currentProgress = 0;
      const interval = setInterval(() => {
        currentProgress += Math.random() * 5;
        if (currentProgress > 30) {
          clearInterval(interval);
          addLog('Header analysis complete. Detecting schema version...', 'info');
          // Transition is handled by parent, but we simulate progress here
        }
        setProgress(Math.min(currentProgress, 30));
      }, 200);

      return () => clearInterval(interval);
    }
  }, [state]);

  useEffect(() => {
    if (state === AppState.CONVERTING) {
      addLog('Schema validated. Starting binary conversion...', 'success');
      
      let currentProgress = 30;
      const totalSteps = 100;
      
      const interval = setInterval(() => {
        currentProgress += (Math.random() * 2);
        
        if (currentProgress > 45 && currentProgress < 47) {
            addLog(`Extracting ${Math.floor(Math.random() * 500) + 100} messages...`, 'info');
        }
        if (currentProgress > 60 && currentProgress < 62) {
            addLog('Rebuilding folder hierarchy...', 'info');
        }
        if (currentProgress > 80 && currentProgress < 82) {
            addLog('Encoding PST indices...', 'info');
        }

        if (currentProgress >= 100) {
          currentProgress = 100;
          clearInterval(interval);
          addLog('Conversion completed successfully.', 'success');
          addLog('Generating AI report...', 'info');
          setTimeout(onComplete, 1000);
        }
        setProgress(Math.min(currentProgress, 100));
      }, 150);

      return () => clearInterval(interval);
    }
  }, [state, onComplete]);

  const steps = [
    { id: 1, label: 'Analysis', icon: Cpu, active: state === AppState.ANALYZING || progress > 30 },
    { id: 2, label: 'Structure', icon: Database, active: progress > 50 },
    { id: 3, label: 'Encoding', icon: FileOutput, active: progress > 80 },
    { id: 4, label: 'Complete', icon: CheckCircle2, active: progress === 100 },
  ];

  return (
    <div className="max-w-3xl mx-auto mt-12 space-y-8">
      
      {/* File Info Card */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="bg-blue-100 p-3 rounded-lg">
            <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">{fileMetadata?.name}</h3>
            <p className="text-sm text-slate-500">{(fileMetadata?.size || 0) / (1024 * 1024) > 1000 
              ? `${((fileMetadata?.size || 0) / (1024 * 1024 * 1024)).toFixed(2)} GB` 
              : `${((fileMetadata?.size || 0) / (1024 * 1024)).toFixed(2)} MB`}
            </p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-3xl font-bold text-blue-600">{Math.round(progress)}%</span>
          <p className="text-xs text-slate-400 uppercase tracking-wider font-medium">Processing</p>
        </div>
      </div>

      {/* Progress Steps */}
      <div className="relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-100 rounded-full -z-10"></div>
        <div className="flex justify-between">
          {steps.map((step) => (
            <div key={step.id} className="flex flex-col items-center space-y-3 bg-slate-50 px-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 transition-all duration-500
                ${step.active 
                  ? 'bg-blue-600 border-blue-100 text-white scale-110 shadow-lg shadow-blue-200' 
                  : 'bg-white border-slate-200 text-slate-300'
                }
              `}>
                <step.icon className="w-4 h-4" />
              </div>
              <span className={`text-xs font-medium uppercase tracking-wider transition-colors duration-300 ${step.active ? 'text-blue-700' : 'text-slate-400'}`}>
                {step.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Terminal / Logs */}
      <div className="bg-slate-900 rounded-xl overflow-hidden shadow-2xl border border-slate-800 font-mono text-sm">
        <div className="bg-slate-800/50 px-4 py-2 border-b border-slate-700 flex items-center space-x-2">
          <Terminal className="w-4 h-4 text-slate-400" />
          <span className="text-slate-400 text-xs">Conversion Log</span>
        </div>
        <div className="p-4 h-48 overflow-y-auto space-y-2">
          {logs.map((log, idx) => (
            <div key={idx} className="flex space-x-3 text-slate-300">
              <span className="text-slate-600 whitespace-nowrap text-xs pt-0.5">
                {log.timestamp.toLocaleTimeString([], { hour12: false, hour: '2-digit', minute:'2-digit', second:'2-digit' })}
              </span>
              <span className={`
                ${log.type === 'success' ? 'text-emerald-400' : ''}
                ${log.type === 'warning' ? 'text-amber-400' : ''}
                ${log.type === 'error' ? 'text-red-400' : ''}
              `}>
                {log.type === 'success' && '✓ '}
                {log.message}
              </span>
            </div>
          ))}
          <div ref={logsEndRef} />
        </div>
      </div>

    </div>
  );
};

export default ProcessingState;