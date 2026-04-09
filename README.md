# Wall Calendar

A production-quality interactive calendar component built with React, Next.js (App Router), and Tailwind CSS.

## Features

- **Wall Calendar Layout**: Hero image section with a beautiful calendar grid
- **Responsive Design**: Mobile-first approach with stacked (mobile) and side-by-side (desktop) layouts
- **Date Range Selection**:
  - First click selects start date
  - Second click selects end date
  - Third click resets selection
  - Hover preview shows range before confirming
- **Visual States**:
  - Start date (blue, rounded left)
  - End date (blue, rounded right)
  - Dates in between (light blue highlight)
  - Today's date (ring indicator)
  - Weekends (subtle styling)
- **Notes System**:
  - Add notes for selected dates or ranges
  - Notes persist in localStorage
  - View recent notes when no selection
- **Month Navigation**: Navigate between months with smooth transitions
- **Keyboard Accessible**: Tab navigation and Enter to select
- **Dark Mode Support**: Automatic theme based on system preference

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS 4
- **Date Handling**: date-fns
- **State Management**: React hooks with localStorage persistence
- **Language**: TypeScript

## Project Structure

```
wall-calendar/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Main page component
│   │   ├── layout.tsx        # Root layout
│   │   └── globals.css       # Global styles
│   ├── components/
│   │   ├── CalendarContainer.tsx  # Main wrapper component
│   │   ├── CalendarHeader.tsx     # Month navigation
│   │   ├── CalendarGrid.tsx       # Calendar day grid
│   │   ├── CalendarDay.tsx        # Individual day cell
│   │   ├── NotesPanel.tsx         # Notes editor panel
│   │   ├── HeroImage.tsx          # Seasonal hero image
│   │   └── index.ts               # Component exports
│   ├── hooks/
│   │   ├── useCalendar.ts         # Calendar logic hook
│   │   ├── useLocalStorage.ts     # LocalStorage sync hook
│   │   └── index.ts               # Hook exports
│   └── types/
│       └── calendar.ts            # TypeScript interfaces
├── public/
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd wall-calendar
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Selecting Dates

1. **Single Date**: Click on any date to select it as the start date
2. **Date Range**: Click a second date to create a range
3. **Reset**: Click again to reset and start a new selection

### Adding Notes

1. Select a date or range
2. Type your note in the text area
3. Click "Save Note" or press `Ctrl+Enter`
4. Notes are automatically saved to localStorage

### Navigation

- Use the arrow buttons to navigate between months
- Click "Today" to jump to the current month
- Use keyboard Tab to navigate dates, Enter to select

## Component API

### CalendarContainer

The main wrapper component that orchestrates all calendar functionality.

```tsx
import CalendarContainer from '@/components/CalendarContainer';

<CalendarContainer />
```

### useCalendar Hook

Custom hook providing all calendar state and handlers.

```tsx
const {
  currentMonth,      // Current displayed month
  calendarDays,      // Array of dates for the grid
  selectedRange,     // { start: Date | null, end: Date | null }
  notes,             // Array of saved notes
  goToNextMonth,     // Navigate forward
  goToPrevMonth,     // Navigate backward
  handleDateClick,   // Date selection handler
  saveNote,          // Save note for current selection
  // ... more
} = useCalendar();
```

## Customization

### Changing Colors

The calendar uses Tailwind CSS classes. Main color classes:
- `bg-blue-600` - Selected dates
- `bg-blue-100` - Range highlight
- Modify these in the component files to change the theme

### Custom Hero Images

The `HeroImage` component displays a unique image for each month. Images are stored in `/public/calendar-images/` with the naming convention:
- `01-january.jpg`
- `02-february.webp`
- ... and so on

To customize, replace the images in that folder while keeping the same filenames.

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new).

## License

MIT
