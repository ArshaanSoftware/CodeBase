import { Note, Tag } from './types';

const NOTES_KEY = 'notecoder-notes';
const SETTINGS_KEY = 'notecoder-settings';

export interface AppSettings {
  theme: 'light' | 'dark' | 'system';
  defaultLanguage: string;
  autoSave: boolean;
  viewMode: 'grid' | 'list';
}

export const defaultSettings: AppSettings = {
  theme: 'system',
  defaultLanguage: 'javascript',
  autoSave: true,
  viewMode: 'grid',
};

export function getNotes(): Note[] {
  if (typeof window === 'undefined') return [];
  
  try {
    const stored = localStorage.getItem(NOTES_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error loading notes:', error);
    return [];
  }
}

export function saveNotes(notes: Note[]): void {
  try {
    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  } catch (error) {
    console.error('Error saving notes:', error);
  }
}

export function getSettings(): AppSettings {
  if (typeof window === 'undefined') return defaultSettings;
  
  try {
    const stored = localStorage.getItem(SETTINGS_KEY);
    return stored ? { ...defaultSettings, ...JSON.parse(stored) } : defaultSettings;
  } catch (error) {
    console.error('Error loading settings:', error);
    return defaultSettings;
  }
}

export function saveSettings(settings: AppSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error('Error saving settings:', error);
  }
}

export function exportNotes(): string {
  const notes = getNotes();
  const settings = getSettings();
  
  const exportData = {
    notes,
    settings,
    exportDate: new Date().toISOString(),
    version: '1.0',
  };
  
  return JSON.stringify(exportData, null, 2);
}

export function importNotes(jsonData: string): { success: boolean; message: string } {
  try {
    const data = JSON.parse(jsonData);
    
    if (!data.notes || !Array.isArray(data.notes)) {
      return { success: false, message: 'Invalid file format: missing notes array' };
    }
    
    // Validate note structure
    const validNotes = data.notes.filter((note: any) => 
      note.id && note.title && note.content && note.createdAt
    );
    
    if (validNotes.length !== data.notes.length) {
      return { success: false, message: 'Some notes have invalid format and were skipped' };
    }
    
    saveNotes(validNotes);
    
    if (data.settings) {
      saveSettings({ ...defaultSettings, ...data.settings });
    }
    
    return { success: true, message: `Successfully imported ${validNotes.length} notes` };
  } catch (error) {
    return { success: false, message: 'Failed to parse file: invalid JSON format' };
  }
}