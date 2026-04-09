import CalendarContainer from '@/components/CalendarContainer';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 py-8 px-4">
      {/* Header */}
      <header className="max-w-6xl mx-auto mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white text-center">
          Wall Calendar
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 text-center mt-2">
          Select dates to add notes and track your schedule
        </p>
      </header>

      {/* Calendar */}
      <main>
        <CalendarContainer />
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto mt-8 text-center text-xs text-gray-400 dark:text-gray-500">
        <p>Built with Next.js, Tailwind CSS, and date-fns</p>
      </footer>
    </div>
  );
}
