"use client";

import { useState } from 'react';
import { Moon, Sun, Plus, Search, SlidersHorizontal, Download, Upload } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { NoteEditor } from '@/components/note-editor';
import { Tag, SortOption } from '@/lib/types';
import { exportNotes, importNotes } from '@/lib/storage';
import { toast } from '@/hooks/use-toast';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedTags: string[];
  setSelectedTags: (tags: string[]) => void;
  sortBy: SortOption;
  setSortBy: (sort: SortOption) => void;
  tags: Tag[];
  notesCount: number;
  onNoteCreated: (noteData: Partial<import('@/lib/types').Note>) => void;
}

export function Header({
  searchQuery,
  setSearchQuery,
  selectedTags,
  setSelectedTags,
  sortBy,
  setSortBy,
  tags,
  notesCount,
  onNoteCreated,
}: HeaderProps) {
  const { theme, setTheme } = useTheme();
  const [isEditorOpen, setIsEditorOpen] = useState(false);

  const handleExport = () => {
    try {
      const data = exportNotes();
      const blob = new Blob([data], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `notecoder-backup-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      toast({
        title: "Export successful",
        description: "Your notes have been exported to a JSON file.",
      });
    } catch (error) {
      toast({
        title: "Export failed",
        description: "There was an error exporting your notes.",
        variant: "destructive",
      });
    }
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const result = importNotes(content);
        
        toast({
          title: result.success ? "Import successful" : "Import failed",
          description: result.message,
          variant: result.success ? "default" : "destructive",
        });
        
        if (result.success) {
          window.location.reload(); // Refresh to show imported notes
        }
      } catch (error) {
        toast({
          title: "Import failed",
          description: "There was an error reading the file.",
          variant: "destructive",
        });
      }
    };
    reader.readAsText(file);
    
    // Reset the input
    event.target.value = '';
  };

  const toggleTag = (tagName: string) => {
    setSelectedTags(
      selectedTags.includes(tagName)
        ? selectedTags.filter(t => t !== tagName)
        : [...selectedTags, tagName]
    );
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedTags([]);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4">
        {/* Top row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              NoteCoder
            </h1>
            <Badge variant="secondary" className="hidden sm:inline-flex">
              {notesCount} {notesCount === 1 ? 'note' : 'notes'}
            </Badge>
          </div>
          
          <div className="flex items-center space-x-2">
            <Dialog open={isEditorOpen} onOpenChange={setIsEditorOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  New Note
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh]">
                <DialogHeader>
                  <DialogTitle>Create New Note</DialogTitle>
                </DialogHeader>
                <NoteEditor
                  onSave={(noteData) => {
                    onNoteCreated(noteData);
                    setIsEditorOpen(false);
                  }}
                  onCancel={() => setIsEditorOpen(false)}
                />
              </DialogContent>
            </Dialog>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <SlidersHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={handleExport}>
                  <Download className="h-4 w-4 mr-2" />
                  Export Notes
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <label className="flex items-center cursor-pointer">
                    <Upload className="h-4 w-4 mr-2" />
                    Import Notes
                    <input
                      type="file"
                      accept=".json"
                      onChange={handleImport}
                      className="hidden"
                    />
                  </label>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => setSortBy('newest')}>
                  Sort by Newest {sortBy === 'newest' && '✓'}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('oldest')}>
                  Sort by Oldest {sortBy === 'oldest' && '✓'}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('alphabetical')}>
                  Sort A-Z {sortBy === 'alphabetical' && '✓'}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setSortBy('favorites')}>
                  Sort by Favorites {sortBy === 'favorites' && '✓'}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </div>
        </div>

        {/* Search row */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search notes and tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Tags row */}
        {tags.length > 0 && (
          <>
            <Separator className="my-4" />
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm text-muted-foreground mr-2">Filter by tags:</span>
              {tags.map(tag => (
                <Badge
                  key={tag.name}
                  variant={selectedTags.includes(tag.name) ? "default" : "secondary"}
                  className={`cursor-pointer transition-all hover:scale-105 ${
                    selectedTags.includes(tag.name) ? '' : tag.color
                  }`}
                  onClick={() => toggleTag(tag.name)}
                >
                  {tag.name} ({tag.count})
                </Badge>
              ))}
              {(selectedTags.length > 0 || searchQuery) && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="ml-2 text-xs"
                >
                  Clear filters
                </Button>
              )}
            </div>
          </>
        )}
      </div>
    </header>
  );
}