export enum AppState {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING', // AI Analysis of the file structure
  CONVERTING = 'CONVERTING', // The actual conversion process
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}

export interface FileMetadata {
  name: string;
  size: number;
  type: string;
  lastModified: number;
}

export interface ConversionStats {
  emailsProcessed: number;
  foldersCreated: number;
  attachmentsSize: string;
  duration: string;
  aiSummary: string;
}

export interface LogEntry {
  timestamp: Date;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}