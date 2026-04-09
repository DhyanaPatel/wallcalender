'use client';

import { useCalendar } from '@/hooks/useCalendar';
import HeroImage from './HeroImage';
import CalendarHeader from './CalendarHeader';
import CalendarGrid from './CalendarGrid';
import NotesPanel from './NotesPanel';

export default function CalendarContainer() {
  const {
    currentMonth,
    calendarDays,
    selectedRange,
    selectionPhase,
    notes,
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
    clearSelection,
  } = useCalendar();

  return (
    <div className="w-full max-w-6xl mx-auto">
      {/* Main Calendar Card */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl overflow-hidden">
        {/* Mobile Layout: Stacked */}
        <div className="flex flex-col md:hidden">
          {/* Hero Image Section */}
          <HeroImage currentMonth={currentMonth} />

          {/* Calendar Section */}
          <div className="flex flex-col">
            <CalendarHeader
              currentMonth={currentMonth}
              onPrevMonth={goToPrevMonth}
              onNextMonth={goToNextMonth}
              onToday={goToToday}
            />
            <CalendarGrid
              currentMonth={currentMonth}
              calendarDays={calendarDays}
              isToday={isToday}
              isDateSelected={isDateSelected}
              isDateInRange={isDateInRange}
              isDateInHoverRange={isDateInHoverRange}
              isStartDate={isStartDate}
              isEndDate={isEndDate}
              onDateClick={handleDateClick}
              onDateHover={handleDateHover}
              notes={notes}
            />
            <NotesPanel
              selectedRange={selectedRange}
              notes={notes}
              onSaveNote={saveNote}
              onDeleteNote={deleteNote}
              onClearSelection={clearSelection}
            />
          </div>
        </div>

        {/* Desktop Layout: Side by Side */}
        <div className="hidden md:grid md:grid-cols-[400px_1fr] lg:grid-cols-[450px_1fr]">
          {/* Hero Image Section - Left */}
          <HeroImage currentMonth={currentMonth} />

          {/* Calendar + Notes Section - Right */}
          <div className="flex flex-col min-h-[500px]">
            <CalendarHeader
              currentMonth={currentMonth}
              onPrevMonth={goToPrevMonth}
              onNextMonth={goToNextMonth}
              onToday={goToToday}
            />

            {/* Calendar Grid and Notes Panel */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_280px]">
              <CalendarGrid
                currentMonth={currentMonth}
                calendarDays={calendarDays}
                isToday={isToday}
                isDateSelected={isDateSelected}
                isDateInRange={isDateInRange}
                isDateInHoverRange={isDateInHoverRange}
                isStartDate={isStartDate}
                isEndDate={isEndDate}
                onDateClick={handleDateClick}
                onDateHover={handleDateHover}
                notes={notes}
              />
              <NotesPanel
                selectedRange={selectedRange}
                notes={notes}
                onSaveNote={saveNote}
                onDeleteNote={deleteNote}
                onClearSelection={clearSelection}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Keyboard Shortcuts Help */}
      <div className="mt-4 text-center text-xs text-gray-400 dark:text-gray-500">
        <span className="hidden md:inline">
          Use keyboard arrows to navigate • Tab to focus dates • Enter to select
        </span>
      </div>
    </div>
  );
}
