"use client";

import { FileText, Plus, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface EmptyStateProps {
  hasNotes: boolean;
  hasSearch: boolean;
  onCreateNote: () => void;
  onClearSearch?: () => void;
}

export function EmptyState({ hasNotes, hasSearch, onCreateNote, onClearSearch }: EmptyStateProps) {
  if (hasNotes && hasSearch) {
    // Has notes but search returned no results
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="rounded-full bg-muted p-6 mb-4">
          <Search className="h-12 w-12 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold mb-2">No notes found</h3>
        <p className="text-muted-foreground mb-6 text-center max-w-md">
          We couldn't find any notes matching your search criteria. Try adjusting your search terms or filters.
        </p>
        {onClearSearch && (
          <Button onClick={onClearSearch} variant="outline">
            Clear search
          </Button>
        )}
      </div>
    );
  }

  if (!hasNotes) {
    // No notes at all
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="rounded-full bg-muted p-6 mb-4">
          <FileText className="h-12 w-12 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold mb-2">No notes yet</h3>
        <p className="text-muted-foreground mb-6 text-center max-w-md">
          Start building your knowledge base by creating your first note. You can add text notes, code snippets, and organize them with tags.
        </p>
        <Button onClick={onCreateNote}>
          <Plus className="h-4 w-4 mr-2" />
          Create your first note
        </Button>
      </div>
    );
  }

  return null;
}