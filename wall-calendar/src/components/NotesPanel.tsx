'use client';

import { useState, useEffect, useCallback } from 'react';
import { format } from 'date-fns';
import { DateRange, Note } from '@/types/calendar';

interface NotesPanelProps {
  selectedRange: DateRange;
  notes: Note[];
  onSaveNote: (content: string) => void;
  onDeleteNote: (noteId: string) => void;
  onClearSelection: () => void;
}

export default function NotesPanel({
  selectedRange,
  notes,
  onSaveNote,
  onDeleteNote,
  onClearSelection,
}: NotesPanelProps) {
  const [noteContent, setNoteContent] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState(false);

  // Format the selected range for display
  const formatRangeDisplay = useCallback(() => {
    if (!selectedRange.start) return null;

    const startStr = format(selectedRange.start, 'MMM d, yyyy');
    if (!selectedRange.end || selectedRange.start.getTime() === selectedRange.end.getTime()) {
      return startStr;
    }
    const endStr = format(selectedRange.end, 'MMM d, yyyy');
    return `${startStr} - ${endStr}`;
  }, [selectedRange]);

  // Get existing note for the current selection
  const existingNote = useCallback((): Note | undefined => {
    if (!selectedRange.start) return undefined;

    const startDate = format(selectedRange.start, 'yyyy-MM-dd');
    const endDate = selectedRange.end
      ? format(selectedRange.end, 'yyyy-MM-dd')
      : startDate;

    return notes.find(
      (note) => note.startDate === startDate && note.endDate === endDate
    );
  }, [selectedRange, notes]);

  // Load existing note content when selection changes
  useEffect(() => {
    const note = existingNote();
    if (note) {
      setNoteContent(note.content);
    } else {
      setNoteContent('');
    }
  }, [existingNote]);

  const handleSave = async () => {
    if (!noteContent.trim()) return;

    setIsSaving(true);

    // Simulate async save (for UI feedback)
    await new Promise((resolve) => setTimeout(resolve, 200));

    onSaveNote(noteContent);
    setIsSaving(false);
    setSavedFeedback(true);

    // Clear feedback after animation
    setTimeout(() => setSavedFeedback(false), 2000);
  };

  const handleDelete = (noteId: string) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      onDeleteNote(noteId);
      setNoteContent('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Save on Ctrl/Cmd + Enter
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      handleSave();
    }
  };

  const rangeDisplay = formatRangeDisplay();
  const currentNote = existingNote();

  return (
    <div className="border-t md:border-t-0 md:border-l border-gray-200 dark:border-gray-700 p-4 flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
          Notes
        </h3>
        {selectedRange.start && (
          <button
            onClick={onClearSelection}
            className="text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400
                       dark:hover:text-gray-200 transition-colors"
          >
            Clear selection
          </button>
        )}
      </div>

      {/* Selected Range Display */}
      {rangeDisplay ? (
        <div className="mb-3 px-3 py-2 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
          <p className="text-sm font-medium text-blue-800 dark:text-blue-200">
            {rangeDisplay}
          </p>
        </div>
      ) : (
        <div className="mb-3 px-3 py-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Select a date or range to add notes
          </p>
        </div>
      )}

      {/* Note Editor */}
      {selectedRange.start && (
        <div className="flex-1 flex flex-col">
          <textarea
            value={noteContent}
            onChange={(e) => setNoteContent(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Write your notes here..."
            className="flex-1 min-h-[120px] md:min-h-[200px] p-3 text-sm border border-gray-200
                       dark:border-gray-600 rounded-lg resize-none
                       bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100
                       placeholder-gray-400 dark:placeholder-gray-500
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                       transition-shadow"
          />

          {/* Action Buttons */}
          <div className="flex items-center justify-between mt-3 gap-2">
            <div className="text-xs text-gray-400 dark:text-gray-500">
              {savedFeedback ? (
                <span className="text-green-600 dark:text-green-400 flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Saved!
                </span>
              ) : (
                <span>Ctrl+Enter to save</span>
              )}
            </div>

            <div className="flex gap-2">
              {currentNote && (
                <button
                  onClick={() => handleDelete(currentNote.id)}
                  className="px-3 py-1.5 text-xs font-medium text-red-600 dark:text-red-400
                             hover:bg-red-50 dark:hover:bg-red-900/30 rounded-md transition-colors
                             focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  Delete
                </button>
              )}
              <button
                onClick={handleSave}
                disabled={!noteContent.trim() || isSaving}
                className="px-4 py-1.5 text-xs font-medium text-white bg-blue-600
                           hover:bg-blue-700 disabled:bg-blue-300 dark:disabled:bg-blue-800
                           rounded-md transition-colors
                           focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1
                           flex items-center gap-2"
              >
                {isSaving ? (
                  <>
                    <svg className="animate-spin w-3 h-3" viewBox="0 0 24 24">
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                    Saving...
                  </>
                ) : (
                  'Save Note'
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* All Notes List (when no selection) */}
      {!selectedRange.start && notes.length > 0 && (
        <div className="flex-1 overflow-y-auto">
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
            Recent notes:
          </p>
          <div className="space-y-2">
            {notes.slice(-5).reverse().map((note) => (
              <div
                key={note.id}
                className="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg text-xs"
              >
                <p className="font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {note.startDate === note.endDate
                    ? format(new Date(note.startDate), 'MMM d')
                    : `${format(new Date(note.startDate), 'MMM d')} - ${format(
                        new Date(note.endDate),
                        'MMM d'
                      )}`}
                </p>
                <p className="text-gray-600 dark:text-gray-400 line-clamp-2">
                  {note.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {!selectedRange.start && notes.length === 0 && (
        <div className="flex-1 flex items-center justify-center text-center">
          <div className="text-gray-400 dark:text-gray-500">
            <svg
              className="w-12 h-12 mx-auto mb-2 opacity-50"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
            <p className="text-sm">No notes yet</p>
            <p className="text-xs mt-1">Select dates to add notes</p>
          </div>
        </div>
      )}
    </div>
  );
}
