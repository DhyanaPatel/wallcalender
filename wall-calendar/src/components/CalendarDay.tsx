'use client';

import { format, isSameMonth, isWeekend } from 'date-fns';
import { useMemo } from 'react';

interface CalendarDayProps {
  date: Date;
  currentMonth: Date;
  isToday: boolean;
  isSelected: boolean;
  isInRange: boolean;
  isInHoverRange: boolean;
  isStartDate: boolean;
  isEndDate: boolean;
  hasNotes: boolean;
  onClick: () => void;
  onHover: () => void;
  onHoverEnd: () => void;
}

export default function CalendarDay({
  date,
  currentMonth,
  isToday,
  isSelected,
  isInRange,
  isInHoverRange,
  isStartDate,
  isEndDate,
  hasNotes,
  onClick,
  onHover,
  onHoverEnd,
}: CalendarDayProps) {
  const isCurrentMonth = isSameMonth(date, currentMonth);
  const isWeekendDay = isWeekend(date);
  const dayNumber = format(date, 'd');

  // Compute classes based on state
  const classes = useMemo(() => {
    const base = [
      'relative',
      'w-full',
      'aspect-square',
      'flex',
      'items-center',
      'justify-center',
      'text-sm',
      'font-medium',
      'transition-all',
      'duration-200',
      'cursor-pointer',
      'select-none',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-blue-500',
      'focus:ring-inset',
    ];

    // Handle different states
    if (!isCurrentMonth) {
      base.push('text-gray-300 dark:text-gray-600');
    } else if (isStartDate) {
      base.push(
        'bg-blue-600 text-white rounded-l-full',
        'hover:bg-blue-700',
        'shadow-md'
      );
    } else if (isEndDate) {
      base.push(
        'bg-blue-600 text-white rounded-r-full',
        'hover:bg-blue-700',
        'shadow-md'
      );
    } else if (isInRange) {
      base.push('bg-blue-100 dark:bg-blue-900/40 text-blue-900 dark:text-blue-100');
    } else if (isInHoverRange) {
      base.push('bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200');
    } else if (isToday) {
      base.push(
        'text-blue-600 dark:text-blue-400 font-bold',
        'ring-2 ring-blue-500 ring-inset rounded-full'
      );
    } else if (isWeekendDay && isCurrentMonth) {
      base.push(
        'text-gray-500 dark:text-gray-400',
        'hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full'
      );
    } else {
      base.push(
        'text-gray-900 dark:text-gray-100',
        'hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full'
      );
    }

    return base.join(' ');
  }, [
    isCurrentMonth,
    isStartDate,
    isEndDate,
    isInRange,
    isInHoverRange,
    isToday,
    isWeekendDay,
  ]);

  return (
    <button
      type="button"
      className={classes}
      onClick={onClick}
      onMouseEnter={onHover}
      onMouseLeave={onHoverEnd}
      onFocus={onHover}
      onBlur={onHoverEnd}
      tabIndex={isCurrentMonth ? 0 : -1}
      aria-label={`${format(date, 'EEEE, MMMM d, yyyy')}${isToday ? ', Today' : ''}${
        isSelected ? ', Selected' : ''
      }${hasNotes ? ', Has notes' : ''}`}
      aria-pressed={isSelected}
    >
      <span className="relative z-10">{dayNumber}</span>

      {/* Note indicator dot */}
      {hasNotes && (
        <span className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-amber-500 rounded-full" />
      )}

      {/* Selection start/end indicators */}
      {(isStartDate || isEndDate) && isInRange && (
        <span
          className={`absolute inset-y-0 w-1/2 bg-blue-100 dark:bg-blue-900/40 -z-10 ${
            isStartDate ? 'right-0' : 'left-0'
          }`}
        />
      )}
    </button>
  );
}
