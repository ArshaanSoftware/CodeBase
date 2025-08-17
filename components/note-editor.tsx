"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { X } from 'lucide-react';
import { CodeBlock } from '@/components/code-block';
import { Note } from '@/lib/types';
import { getSupportedLanguages, getLanguageDisplayName } from '@/lib/utils/notes';

interface NoteEditorProps {
  note?: Note;
  onSave: (noteData: Partial<Note>) => void;
  onCancel: () => void;
}

export function NoteEditor({ note, onSave, onCancel }: NoteEditorProps) {
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');
  const [isCodeSnippet, setIsCodeSnippet] = useState(note?.isCodeSnippet || false);
  const [language, setLanguage] = useState(note?.language || 'javascript');
  const [tags, setTags] = useState<string[]>(note?.tags || []);
  const [newTag, setNewTag] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  const supportedLanguages = getSupportedLanguages();

  const handleAddTag = () => {
    const trimmedTag = newTag.trim().toLowerCase();
    if (trimmedTag && !tags.includes(trimmedTag)) {
      setTags([...tags, trimmedTag]);
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handleSave = () => {
    if (!title.trim()) {
      return;
    }

    const noteData: Partial<Note> = {
      title: title.trim(),
      content: content.trim(),
      isCodeSnippet,
      language: isCodeSnippet ? language : undefined,
      tags,
      isFavorite: note?.isFavorite || false,
    };

    onSave(noteData);
  };

  const isValid = title.trim().length > 0 && content.trim().length > 0;

  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="space-y-2">
        <Label htmlFor="title">Title *</Label>
        <Input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter note title..."
          className="text-lg font-medium"
        />
      </div>

      {/* Code snippet toggle and language selection */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <Switch
            id="code-snippet"
            checked={isCodeSnippet}
            onCheckedChange={setIsCodeSnippet}
          />
          <Label htmlFor="code-snippet">Code Snippet</Label>
        </div>

        {isCodeSnippet && (
          <div className="flex items-center space-x-2">
            <Label htmlFor="language">Language:</Label>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {supportedLanguages.map(lang => (
                  <SelectItem key={lang} value={lang}>
                    {getLanguageDisplayName(lang)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {isCodeSnippet && (
          <div className="flex items-center space-x-2">
            <Switch
              id="preview"
              checked={showPreview}
              onCheckedChange={setShowPreview}
            />
            <Label htmlFor="preview">Preview</Label>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="space-y-2">
        <Label htmlFor="content">Content *</Label>
        {showPreview && isCodeSnippet ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={isCodeSnippet ? "Enter your code..." : "Enter your note content..."}
              className="min-h-64 font-mono"
            />
            <div className="border rounded-md p-3 bg-muted/50 min-h-64">
              <CodeBlock code={content || '// Your code preview will appear here'} language={language} />
            </div>
          </div>
        ) : (
          <Textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={isCodeSnippet ? "Enter your code..." : "Enter your note content..."}
            className={`min-h-64 ${isCodeSnippet ? 'font-mono' : ''}`}
          />
        )}
      </div>

      {/* Tags */}
      <div className="space-y-2">
        <Label htmlFor="tags">Tags</Label>
        <div className="flex flex-wrap gap-2 mb-2">
          {tags.map(tag => (
            <Badge key={tag} variant="secondary" className="flex items-center gap-1">
              {tag}
              <X
                className="h-3 w-3 cursor-pointer hover:text-destructive"
                onClick={() => handleRemoveTag(tag)}
              />
            </Badge>
          ))}
        </div>
        <div className="flex gap-2">
          <Input
            id="tags"
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Add a tag and press Enter..."
            className="flex-1"
          />
          <Button
            type="button"
            onClick={handleAddTag}
            variant="outline"
            disabled={!newTag.trim() || tags.includes(newTag.trim().toLowerCase())}
          >
            Add
          </Button>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end space-x-2 pt-4">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button onClick={handleSave} disabled={!isValid}>
          {note ? 'Update Note' : 'Save Note'}
        </Button>
      </div>
    </div>
  );
}