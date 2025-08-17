"use client";

import { useState } from 'react';
import { Header } from '@/components/header';
import { NoteCard } from '@/components/note-card';
import { EmptyState } from '@/components/empty-state';
import { useNotes } from '@/hooks/use-notes';
import { extractTags } from '@/lib/utils/notes';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { NoteEditor } from '@/components/note-editor';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const {
    notes,
    allNotes,
    loading,
    searchQuery,
    setSearchQuery,
    selectedTags,
    setSelectedTags,
    sortBy,
    setSortBy,
    addNote,
    editNote,
    deleteNote,
    toggleFavorite,
    duplicateNote,
  } = useNotes();

  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const tags = extractTags(allNotes);
  const hasSearch = searchQuery.length > 0 || selectedTags.length > 0;

  const clearSearch = () => {
    setSearchQuery('');
    setSelectedTags([]);
  };

  const handleCreateNote = () => {
    setIsCreateDialogOpen(true);
  };

  const handleNoteSaved = () => {
    setIsCreateDialogOpen(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-32 w-full" />
                <div className="flex space-x-2">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-20" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedTags={selectedTags}
        setSelectedTags={setSelectedTags}
        sortBy={sortBy}
        setSortBy={setSortBy}
        tags={tags}
        notesCount={allNotes.length}
        onNoteCreated={(noteData) => {
          addNote(noteData);
          handleNoteSaved();
        }}
      />

      <main className="container mx-auto px-4 py-8">
        {notes.length === 0 ? (
          <EmptyState
            hasNotes={allNotes.length > 0}
            hasSearch={hasSearch}
            onCreateNote={handleCreateNote}
            onClearSearch={hasSearch ? clearSearch : undefined}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map(note => (
              <NoteCard
                key={note.id}
                note={note}
                onEdit={editNote}
                onDelete={deleteNote}
                onToggleFavorite={toggleFavorite}
                onDuplicate={duplicateNote}
              />
            ))}
          </div>
        )}
      </main>

      {/* Create Note Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh]">
          <DialogHeader>
            <DialogTitle>Create New Note</DialogTitle>
          </DialogHeader>
          <NoteEditor
            onSave={(noteData) => {
              addNote(noteData);
              handleNoteSaved();
            }}
            onCancel={() => setIsCreateDialogOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}