'use client';

import { format } from 'date-fns';
import CalendarDay from './CalendarDay';
import { Note } from '@/types/calendar';

interface CalendarGridProps {
  currentMonth: Date;
  calendarDays: Date[];
  isToday: (date: Date) => boolean;
  isDateSelected: (date: Date) => boolean;
  isDateInRange: (date: Date) => boolean;
  isDateInHoverRange: (date: Date) => boolean;
  isStartDate: (date: Date) => boolean;
  isEndDate: (date: Date) => boolean;
  onDateClick: (date: Date) => void;
  onDateHover: (date: Date | null) => void;
  notes: Note[];
}

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function CalendarGrid({
  currentMonth,
  calendarDays,
  isToday,
  isDateSelected,
  isDateInRange,
  isDateInHoverRange,
  isStartDate,
  isEndDate,
  onDateClick,
  onDateHover,
  notes,
}: CalendarGridProps) {
  // Check if a date has notes
  const hasNotesOnDate = (date: Date): boolean => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return notes.some(
      (note) =>
        dateStr >= note.startDate && dateStr <= note.endDate
    );
  };

  return (
    <div className="p-4">
      {/* Weekday Headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {WEEKDAY_LABELS.map((day, index) => (
          <div
            key={day}
            className={`text-center text-xs font-semibold py-2 ${
              index === 0 || index === 6
                ? 'text-gray-400 dark:text-gray-500'
                : 'text-gray-600 dark:text-gray-400'
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar Days Grid */}
      <div className="grid grid-cols-7 gap-1">
        {calendarDays.map((date) => (
          <CalendarDay
            key={date.toISOString()}
            date={date}
            currentMonth={currentMonth}
            isToday={isToday(date)}
            isSelected={isDateSelected(date)}
            isInRange={isDateInRange(date)}
            isInHoverRange={isDateInHoverRange(date)}
            isStartDate={isStartDate(date)}
            isEndDate={isEndDate(date)}
            hasNotes={hasNotesOnDate(date)}
            onClick={() => onDateClick(date)}
            onHover={() => onDateHover(date)}
            onHoverEnd={() => onDateHover(null)}
          />
        ))}
      </div>

      {/* Selection hint */}
      <div className="mt-4 text-xs text-gray-500 dark:text-gray-400 text-center">
        Click to select start date, click again for end date
      </div>
    </div>
  );
}
