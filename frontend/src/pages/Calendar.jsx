import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon, Clock } from "lucide-react";
import { getTasks } from "../services/taskService";
import { getUsers } from "../services/userService";
import { useAuth } from "../context/AuthContext";
import TaskModal from "../components/Task/TaskModal";

const taskColumns = [
  { id: 'todo', title: 'To Do', color: '#6B7280' },
  { id: 'in_progress', title: 'In Progress', color: '#3B82F6' },
  { id: 'review', title: 'In Review', color: '#F59E0B' },
  { id: 'done', title: 'Done', color: '#10B981' }
];

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const { user } = useAuth();
  const isAdmin = user?.isAdmin || false;
  
  const [tasks, setTasks] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [fetchedTasks, fetchedUsers] = await Promise.all([
          getTasks(),
          getUsers()
        ]);
        setTasks(fetchedTasks);
        setTeamMembers(fetchedUsers);
      } catch (error) {
        console.error("Failed to fetch calendar data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // Format mapping: Calendar events from tasks
  const calendarEvents = tasks.map(t => {
     let type = 'task';
     if (t.priority === 'high') type = 'meeting';
     if (t.title.toLowerCase().includes('deadline')) type = 'deadline';
     return {
         id: t._id,
         title: t.title,
         type: type,
         date: t.dueDate ? t.dueDate.split('T')[0] : new Date().toISOString().split('T')[0],
         time: "12:00 PM",
         task: t // Keep the original task object
     };
  });

  const openTaskDetails = (task) => {
    setSelectedTask(task);
    setShowTaskModal(true);
  };

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getEventsForDate = (day) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return calendarEvents.filter(event => event.date === dateStr);
  };

  const handleDateClick = (day) => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    setSelectedDate(newDate);
  };

  const getEventColors = (type) => {
    switch (type) {
      case 'meeting':
        return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 border-l-2 border-blue-500';
      case 'deadline':
        return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-l-2 border-red-500';
      case 'task':
        return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 border-l-2 border-emerald-500';
      default:
        return 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  if (loading) {
     return <div className="p-6">Loading Calendar...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50/50 dark:bg-gray-900">
      <div className="p-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Main Calendar Section */}
          <div className="flex-1 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm overflow-hidden">
            {/* Calendar Header */}
            <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                </h2>
                <div className="flex gap-2">
                  <button onClick={prevMonth} className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                    <ChevronLeft className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                  </button>
                  <button onClick={nextMonth} className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                    <ChevronRight className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-200 transition-colors">
                  Today
                </button>
                <button 
                  onClick={() => { 
                    const yyyy = selectedDate.getFullYear();
                    const mm = String(selectedDate.getMonth() + 1).padStart(2, '0');
                    const dd = String(selectedDate.getDate()).padStart(2, '0');
                    const formattedDate = `${yyyy}-${mm}-${dd}`;
                    setSelectedTask({ dueDate: formattedDate }); 
                    setShowTaskModal(true); 
                  }}
                  className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span className="hidden sm:inline">New Event</span>
                </button>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="p-6">
              <div className="grid grid-cols-7 mb-4">
                {days.map(day => (
                  <div key={day} className="text-center text-sm font-semibold text-gray-500 dark:text-gray-400 py-2">
                    {day}
                  </div>
                ))}
              </div>
              
              <div className="grid grid-cols-7 gap-px bg-gray-100 dark:bg-gray-700 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-700">
                {[...Array(firstDay)].map((_, index) => (
                  <div key={`empty-${index}`} className="bg-gray-50/50 dark:bg-gray-800/50 min-h-[120px] p-2" />
                ))}
                
                {[...Array(daysInMonth)].map((_, index) => {
                  const day = index + 1;
                  const dayEvents = getEventsForDate(day);
                  const isSelected = selectedDate.getDate() === day && 
                                   selectedDate.getMonth() === currentDate.getMonth() &&
                                   selectedDate.getFullYear() === currentDate.getFullYear();
                  const isToday = day === new Date().getDate() && 
                                currentDate.getMonth() === new Date().getMonth() && 
                                currentDate.getFullYear() === new Date().getFullYear();

                  return (
                    <div 
                      key={day} 
                      onClick={() => handleDateClick(day)}
                      className={`bg-white dark:bg-gray-800 min-h-[120px] p-2 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group ${
                        isSelected ? 'ring-2 ring-indigo-500 ring-inset relative z-10' : ''
                      }`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className={`w-7 h-7 flex items-center justify-center rounded-full text-sm font-medium ${
                          isToday 
                            ? 'bg-indigo-600 text-white' 
                            : isSelected
                              ? 'text-indigo-600 dark:text-indigo-400'
                              : 'text-gray-700 dark:text-gray-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400'
                        }`}>
                          {day}
                        </span>
                        {dayEvents.length > 0 && (
                          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400">
                            {dayEvents.length}
                          </span>
                        )}
                      </div>
                      
                      <div className="space-y-1">
                        {dayEvents.slice(0, 3).map(event => (
                          <div 
                            key={event.id}
                            onClick={(e) => { e.stopPropagation(); openTaskDetails(event.task); }}
                            className={`px-2 py-1 text-xs truncate rounded-r-md cursor-pointer hover:brightness-95 transition-all ${getEventColors(event.type)}`}
                          >
                            {event.title}
                          </div>
                        ))}
                        {dayEvents.length > 3 && (
                          <div className="px-2 text-[10px] font-medium text-gray-500 dark:text-gray-400">
                            +{dayEvents.length - 3} more
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-full lg:w-80 space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-6">
                <CalendarIcon className="w-5 h-5 text-indigo-500" />
                Schedule
              </h3>
              
              <div className="space-y-4">
                <div className="text-sm font-medium text-gray-500 dark:text-gray-400 pb-2 border-b border-gray-100 dark:border-gray-700">
                  {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                </div>

                {getEventsForDate(selectedDate.getDate()).length > 0 ? (
                  <div className="space-y-3">
                    {getEventsForDate(selectedDate.getDate()).map(event => (
                      <div key={event.id} className="group p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border border-transparent hover:border-gray-200 dark:hover:border-gray-600">
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                            event.type === 'meeting' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                            event.type === 'deadline' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                            'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                          }`}>
                            {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                          </span>
                          <span className="text-xs font-medium text-gray-500 dark:text-gray-400 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Clock className="w-3 h-3" />
                            {event.time}
                          </span>
                        </div>
                        <h4 
                          onClick={() => openTaskDetails(event.task)}
                          className="text-sm font-semibold text-gray-900 dark:text-white mt-2 mb-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors cursor-pointer line-clamp-2"
                        >
                          {event.title}
                        </h4>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <div className="w-12 h-12 bg-gray-50 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-3">
                      <CalendarIcon className="w-5 h-5 text-gray-400" />
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">No events scheduled for this day</p>
                  </div>
                )}
              </div>
            </div>

            {/* Mini Overview Card */}
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-sm">
              <h3 className="font-bold mb-2">This Week's Overview</h3>
              <p className="text-sm text-indigo-100 mb-4">
                You have {tasks.length} tasks and meetings scheduled for the upcoming 7 days.
              </p>
              <button className="w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-colors backdrop-blur-sm">
                View Full Summary
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* Task Modal Integration */}
      <TaskModal 
        showTaskModal={showTaskModal}
        setShowTaskModal={setShowTaskModal}
        selectedTask={selectedTask}
        setSelectedTask={setSelectedTask}
        columns={taskColumns}
        teamMembers={teamMembers}
        isAdmin={isAdmin}
        onTaskSave={async () => {
           const fetchedTasks = await getTasks();
           setTasks(fetchedTasks);
        }}
        isEventMode={true}
      />
    </div>
  );
};

export default Calendar;
