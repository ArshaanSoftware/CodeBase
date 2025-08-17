import { Note, Tag, SortOption } from '@/lib/types';

export function generateId(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export function createNote(partial: Partial<Note>): Note {
  const now = new Date().toISOString();
  
  return {
    id: generateId(),
    title: partial.title || 'Untitled Note',
    content: partial.content || '',
    tags: partial.tags || [],
    isCodeSnippet: partial.isCodeSnippet || false,
    language: partial.language || 'javascript',
    createdAt: now,
    updatedAt: now,
    isFavorite: partial.isFavorite || false,
    ...partial,
  };
}

export function updateNote(note: Note, updates: Partial<Note>): Note {
  return {
    ...note,
    ...updates,
    updatedAt: new Date().toISOString(),
  };
}

export function sortNotes(notes: Note[], sortBy: SortOption): Note[] {
  const sorted = [...notes];
  
  switch (sortBy) {
    case 'newest':
      return sorted.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
    case 'oldest':
      return sorted.sort((a, b) => new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime());
    case 'alphabetical':
      return sorted.sort((a, b) => a.title.localeCompare(b.title));
    case 'favorites':
      return sorted.sort((a, b) => {
        if (a.isFavorite && !b.isFavorite) return -1;
        if (!a.isFavorite && b.isFavorite) return 1;
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      });
    default:
      return sorted;
  }
}

export function filterNotes(notes: Note[], query: string, selectedTags: string[]): Note[] {
  return notes.filter(note => {
    const matchesQuery = !query || 
      note.title.toLowerCase().includes(query.toLowerCase()) ||
      note.content.toLowerCase().includes(query.toLowerCase()) ||
      note.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()));
    
    const matchesTags = selectedTags.length === 0 || 
      selectedTags.some(tag => note.tags.includes(tag));
    
    return matchesQuery && matchesTags;
  });
}

export function extractTags(notes: Note[]): Tag[] {
  const tagCount: Record<string, number> = {};
  
  notes.forEach(note => {
    note.tags.forEach(tag => {
      tagCount[tag] = (tagCount[tag] || 0) + 1;
    });
  });
  
  const colors = [
    'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
    'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200',
    'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200',
  ];
  
  return Object.entries(tagCount).map(([name, count], index) => ({
    name,
    count,
    color: colors[index % colors.length],
  }));
}

export function getLanguageDisplayName(language: string): string {
  const languageNames: Record<string, string> = {
    javascript: 'JavaScript',
    typescript: 'TypeScript',
    python: 'Python',
    java: 'Java',
    csharp: 'C#',
    cpp: 'C++',
    c: 'C',
    go: 'Go',
    rust: 'Rust',
    php: 'PHP',
    ruby: 'Ruby',
    swift: 'Swift',
    kotlin: 'Kotlin',
    scala: 'Scala',
    sql: 'SQL',
    html: 'HTML',
    css: 'CSS',
    scss: 'SCSS',
    bash: 'Bash',
    powershell: 'PowerShell',
    json: 'JSON',
    xml: 'XML',
    yaml: 'YAML',
    markdown: 'Markdown',
  };
  
  return languageNames[language] || language.toUpperCase();
}

export function getSupportedLanguages(): string[] {
  return [
    'javascript', 'typescript', 'python', 'java', 'csharp', 'cpp', 'c',
    'go', 'rust', 'php', 'ruby', 'swift', 'kotlin', 'scala', 'sql',
    'html', 'css', 'scss', 'bash', 'powershell', 'json', 'xml', 'yaml', 'markdown'
  ];
}