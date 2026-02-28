import { useState } from "react";
import { 
  Calendar as CalendarIcon,
  Sparkles
} from "lucide-react";

// Import centralized data
import { calendarEvents } from "../Datas/CalendarData";

// Import Calendar components
import CalendarHeader from "../components/Calendar/CalendarHeader";
import CalendarGrid from "../components/Calendar/CalendarGrid";
import CalendarWeekView from "../components/Calendar/CalendarWeekView";
import CalendarSidebar from "../components/Calendar/CalendarSidebar";
import CalendarModal from "../components/Calendar/CalendarModal";

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState("month");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Use centralized data
  const [events, setEvents] = useState(calendarEvents);

  const handleEventClick = (event) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  const handleCreateEvent = (prefillData = null) => {
    setSelectedEvent(prefillData);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedEvent(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-indigo-300/20 via-purple-300/20 to-pink-300/20 dark:from-indigo-900/10 dark:via-purple-900/10 dark:to-pink-900/10 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-blue-300/20 via-cyan-300/20 to-teal-300/20 dark:from-blue-900/10 dark:via-cyan-900/10 dark:to-teal-900/10 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3" />
      </div>

      {/* Header */}
      <div className="relative bg-white/70 dark:bg-gray-800/70 backdrop-blur-2xl border-b border-gray-200/50 dark:border-gray-700/50 shadow-lg shadow-indigo-500/5">
        <div className="px-6 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            {/* Title */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
                <CalendarIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Calendar
                </h1>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  Schedule and manage your events
                </p>
              </div>
            </div>
            
            {/* Header Controls */}
            <CalendarHeader 
              currentDate={currentDate}
              setCurrentDate={setCurrentDate}
              viewMode={viewMode}
              setViewMode={setViewMode}
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative flex h-[calc(100vh-220px)] p-6 gap-6">
        {/* Calendar Grid/Week */}
        <div className="flex-1 overflow-auto">
          {viewMode === "month" ? (
            <CalendarGrid 
              currentDate={currentDate}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              events={events}
              onEventClick={handleEventClick}
              onCreateEvent={handleCreateEvent}
            />
          ) : (
            <CalendarWeekView 
              currentDate={currentDate}
              events={events}
              onEventClick={handleEventClick}
              onCreateEvent={handleCreateEvent}
            />
          )}
        </div>

        {/* Sidebar */}
        <CalendarSidebar 
          selectedDate={selectedDate}
          events={events}
          onCreateEvent={handleCreateEvent}
          onEventClick={handleEventClick}
        />
      </div>

      {/* Modal */}
      <CalendarModal 
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        event={selectedEvent}
        selectedDate={selectedDate}
      />
    </div>
  );
};

export default Calendar;
