"use client";

import { useState, useEffect, useCallback } from 'react';
import { Note, SortOption } from '@/lib/types';
import { getNotes, saveNotes } from '@/lib/storage';
import { createNote, updateNote, sortNotes, filterNotes } from '@/lib/utils/notes';
import { toast } from '@/hooks/use-toast';

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  // Load notes from localStorage on component mount
  useEffect(() => {
    const loadedNotes = getNotes();
    setNotes(loadedNotes);
    setLoading(false);
  }, []);

  // Save notes to localStorage whenever notes change
  useEffect(() => {
    if (!loading) {
      saveNotes(notes);
    }
  }, [notes, loading]);

  const addNote = useCallback((partial: Partial<Note>) => {
    const newNote = createNote(partial);
    setNotes(prev => [newNote, ...prev]);
    toast({
      title: "Note created",
      description: "Your note has been saved successfully.",
    });
    return newNote;
  }, []);

  const editNote = useCallback((id: string, updates: Partial<Note>) => {
    setNotes(prev => prev.map(note => 
      note.id === id ? updateNote(note, updates) : note
    ));
    toast({
      title: "Note updated",
      description: "Your changes have been saved.",
    });
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes(prev => prev.filter(note => note.id !== id));
    toast({
      title: "Note deleted",
      description: "The note has been removed.",
      variant: "destructive",
    });
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setNotes(prev => prev.map(note => 
      note.id === id ? { ...note, isFavorite: !note.isFavorite } : note
    ));
  }, []);

  const duplicateNote = useCallback((id: string) => {
    const original = notes.find(note => note.id === id);
    if (original) {
      const duplicate = createNote({
        ...original,
        title: `${original.title} (Copy)`,
      });
      setNotes(prev => [duplicate, ...prev]);
      toast({
        title: "Note duplicated",
        description: "A copy of your note has been created.",
      });
      return duplicate;
    }
  }, [notes]);

  // Get filtered and sorted notes
  const filteredNotes = filterNotes(notes, searchQuery, selectedTags);
  const sortedNotes = sortNotes(filteredNotes, sortBy);

  return {
    notes: sortedNotes,
    allNotes: notes,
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
  };
}