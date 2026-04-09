'use client';

import { useState, useCallback, useMemo } from 'react';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  addMonths,
  subMonths,
  isSameDay,
  isBefore,
  isAfter,
  isWithinInterval,
  format,
} from 'date-fns';
import { DateRange, Note, SelectionPhase } from '@/types/calendar';
import { useLocalStorage } from './useLocalStorage';

interface UseCalendarReturn {
  currentMonth: Date;
  calendarDays: Date[];
  selectedRange: DateRange;
  selectionPhase: SelectionPhase;
  notes: Note[];
  hoveredDate: Date | null;
  goToNextMonth: () => void;
  goToPrevMonth: () => void;
  goToToday: () => void;
  handleDateClick: (date: Date) => void;
  handleDateHover: (date: Date | null) => void;
  isDateSelected: (date: Date) => boolean;
  isDateInRange: (date: Date) => boolean;
  isDateInHoverRange: (date: Date) => boolean;
  isStartDate: (date: Date) => boolean;
  isEndDate: (date: Date) => boolean;
  isToday: (date: Date) => boolean;
  saveNote: (content: string) => void;
  deleteNote: (noteId: string) => void;
  getNotesForRange: () => Note[];
  clearSelection: () => void;
}

// Helper to serialize DateRange for storage
const serializeDateRange = (range: DateRange): { start: string | null; end: string | null } => ({
  start: range.start ? range.start.toISOString() : null,
  end: range.end ? range.end.toISOString() : null,
});

// Helper to deserialize DateRange from storage
const deserializeDateRange = (data: { start: string | null; end: string | null }): DateRange => ({
  start: data.start ? new Date(data.start) : null,
  end: data.end ? new Date(data.end) : null,
});

export function useCalendar(): UseCalendarReturn {
  const [currentMonth, setCurrentMonth] = useState(() => new Date());
  const [selectionPhase, setSelectionPhase] = useState<SelectionPhase>('none');
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);

  // Persisted state
  const [storedRange, setStoredRange] = useLocalStorage<{ start: string | null; end: string | null }>(
    'calendar-selected-range',
    { start: null, end: null }
  );
  const [notes, setNotes] = useLocalStorage<Note[]>('calendar-notes', []);

  // Convert stored range to DateRange
  const selectedRange = useMemo(() => deserializeDateRange(storedRange), [storedRange]);

  // Generate calendar days for the current month view
  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 }); // Sunday
    const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });

    return eachDayOfInterval({ start: calendarStart, end: calendarEnd });
  }, [currentMonth]);

  // Navigation handlers
  const goToNextMonth = useCallback(() => {
    setCurrentMonth((prev) => addMonths(prev, 1));
  }, []);

  const goToPrevMonth = useCallback(() => {
    setCurrentMonth((prev) => subMonths(prev, 1));
  }, []);

  const goToToday = useCallback(() => {
    setCurrentMonth(new Date());
  }, []);

  // Date selection handler with range logic
  const handleDateClick = useCallback(
    (date: Date) => {
      if (selectionPhase === 'none' || selectionPhase === 'end') {
        // First click or reset: set start date
        setStoredRange(serializeDateRange({ start: date, end: null }));
        setSelectionPhase('start');
      } else if (selectionPhase === 'start') {
        // Second click: set end date
        if (selectedRange.start) {
          // If clicked date is before start date, swap them
          if (isBefore(date, selectedRange.start)) {
            setStoredRange(serializeDateRange({ start: date, end: selectedRange.start }));
          } else {
            setStoredRange(serializeDateRange({ start: selectedRange.start, end: date }));
          }
        }
        setSelectionPhase('end');
      }
    },
    [selectionPhase, selectedRange.start, setStoredRange]
  );

  const handleDateHover = useCallback((date: Date | null) => {
    setHoveredDate(date);
  }, []);

  const clearSelection = useCallback(() => {
    setStoredRange({ start: null, end: null });
    setSelectionPhase('none');
  }, [setStoredRange]);

  // Date state checkers
  const isToday = useCallback((date: Date) => {
    return isSameDay(date, new Date());
  }, []);

  const isStartDate = useCallback(
    (date: Date) => {
      return selectedRange.start ? isSameDay(date, selectedRange.start) : false;
    },
    [selectedRange.start]
  );

  const isEndDate = useCallback(
    (date: Date) => {
      return selectedRange.end ? isSameDay(date, selectedRange.end) : false;
    },
    [selectedRange.end]
  );

  const isDateSelected = useCallback(
    (date: Date) => {
      return isStartDate(date) || isEndDate(date);
    },
    [isStartDate, isEndDate]
  );

  const isDateInRange = useCallback(
    (date: Date) => {
      if (!selectedRange.start || !selectedRange.end) return false;
      return (
        isWithinInterval(date, { start: selectedRange.start, end: selectedRange.end }) &&
        !isStartDate(date) &&
        !isEndDate(date)
      );
    },
    [selectedRange, isStartDate, isEndDate]
  );

  const isDateInHoverRange = useCallback(
    (date: Date) => {
      if (selectionPhase !== 'start' || !selectedRange.start || !hoveredDate) return false;

      const start = isBefore(hoveredDate, selectedRange.start)
        ? hoveredDate
        : selectedRange.start;
      const end = isAfter(hoveredDate, selectedRange.start)
        ? hoveredDate
        : selectedRange.start;

      return (
        isWithinInterval(date, { start, end }) &&
        !isSameDay(date, selectedRange.start) &&
        !isSameDay(date, hoveredDate)
      );
    },
    [selectionPhase, selectedRange.start, hoveredDate]
  );

  // Note management
  const saveNote = useCallback(
    (content: string) => {
      if (!selectedRange.start || !content.trim()) return;

      const startDate = format(selectedRange.start, 'yyyy-MM-dd');
      const endDate = selectedRange.end
        ? format(selectedRange.end, 'yyyy-MM-dd')
        : startDate;

      // Check if note already exists for this range
      const existingNoteIndex = notes.findIndex(
        (note) => note.startDate === startDate && note.endDate === endDate
      );

      if (existingNoteIndex >= 0) {
        // Update existing note
        const updatedNotes = [...notes];
        updatedNotes[existingNoteIndex] = {
          ...updatedNotes[existingNoteIndex],
          content,
          updatedAt: new Date().toISOString(),
        };
        setNotes(updatedNotes);
      } else {
        // Create new note
        const newNote: Note = {
          id: `note-${Date.now()}`,
          startDate,
          endDate,
          content,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        setNotes([...notes, newNote]);
      }
    },
    [selectedRange, notes, setNotes]
  );

  const deleteNote = useCallback(
    (noteId: string) => {
      setNotes(notes.filter((note) => note.id !== noteId));
    },
    [notes, setNotes]
  );

  const getNotesForRange = useCallback(() => {
    if (!selectedRange.start) return [];

    const startDate = format(selectedRange.start, 'yyyy-MM-dd');
    const endDate = selectedRange.end
      ? format(selectedRange.end, 'yyyy-MM-dd')
      : startDate;

    return notes.filter(
      (note) => note.startDate === startDate && note.endDate === endDate
    );
  }, [selectedRange, notes]);

  return {
    currentMonth,
    calendarDays,
    selectedRange,
    selectionPhase,
    notes,
    hoveredDate,
    goToNextMonth,
    goToPrevMonth,
    goToToday,
    handleDateClick,
    handleDateHover,
    isDateSelected,
    isDateInRange,
    isDateInHoverRange,
    isStartDate,
    isEndDate,
    isToday,
    saveNote,
    deleteNote,
    getNotesForRange,
    clearSelection,
  };
}
