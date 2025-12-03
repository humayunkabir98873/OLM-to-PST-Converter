import React, { useCallback, useState } from 'react';
import { UploadCloud, FileWarning, FileType } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  maxSizeGB: number;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, maxSizeGB }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const validateAndPassFile = (file: File) => {
    setError(null);
    
    // Check extension
    if (!file.name.toLowerCase().endsWith('.olm')) {
      setError("Invalid file format. Please upload a .olm file.");
      return;
    }

    // Check size (5GB limit)
    const maxSizeBytes = maxSizeGB * 1024 * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      setError(`File size exceeds the ${maxSizeGB}GB limit.`);
      return;
    }

    onFileSelect(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndPassFile(e.dataTransfer.files[0]);
    }
  }, [maxSizeGB]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndPassFile(e.target.files[0]);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mt-12 fade-in">
      <div
        className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-300 ease-in-out cursor-pointer group
          ${isDragging 
            ? 'border-blue-500 bg-blue-50/50 scale-[1.02] shadow-xl' 
            : 'border-slate-300 hover:border-blue-400 hover:bg-slate-50'
          }
          ${error ? 'border-red-300 bg-red-50' : ''}
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => document.getElementById('fileInput')?.click()}
      >
        <input
          id="fileInput"
          type="file"
          className="hidden"
          accept=".olm"
          onChange={handleInputChange}
        />

        <div className="flex flex-col items-center justify-center space-y-4">
          <div className={`p-4 rounded-full transition-colors duration-300 
            ${isDragging ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-500 group-hover:bg-blue-100 group-hover:text-blue-600'}
            ${error ? '!bg-red-100 !text-red-500' : ''}
          `}>
            {error ? <FileWarning className="w-10 h-10" /> : <UploadCloud className="w-10 h-10" />}
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-slate-900">
              {error ? 'Upload Failed' : 'Upload OLM File'}
            </h3>
            <p className="text-slate-500 max-w-sm mx-auto">
              {error 
                ? <span className="text-red-500 font-medium">{error}</span>
                : <>Drag & drop your Outlook for Mac archive here, or <span className="text-blue-600 font-medium underline decoration-blue-300 underline-offset-2">browse</span></>
              }
            </p>
          </div>

          <div className="flex items-center justify-center space-x-6 text-xs text-slate-400 mt-4 border-t border-slate-200 pt-6 w-full max-w-xs mx-auto">
            <div className="flex items-center">
              <FileType className="w-4 h-4 mr-1.5" />
              .OLM only
            </div>
            <div className="flex items-center">
              <span className="w-1.5 h-1.5 rounded-full bg-slate-300 mr-1.5"></span>
              Max {maxSizeGB}GB
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FileUpload;