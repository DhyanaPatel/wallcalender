// Calendar type definitions

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface Note {
  id: string;
  startDate: string; // ISO date string
  endDate: string; // ISO date string
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface CalendarState {
  currentMonth: Date;
  selectedRange: DateRange;
  notes: Note[];
}

export type SelectionPhase = 'none' | 'start' | 'end';
