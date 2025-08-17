export interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  isCodeSnippet: boolean;
  language?: string;
  createdAt: string;
  updatedAt: string;
  isFavorite: boolean;
}

export interface Tag {
  name: string;
  color: string;
  count: number;
}

export type SortOption = 'newest' | 'oldest' | 'alphabetical' | 'favorites';
export type ViewMode = 'grid' | 'list';