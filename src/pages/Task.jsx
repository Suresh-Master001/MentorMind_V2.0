import { useState, useMemo } from "react";
import { 
  DndContext, 
  DragOverlay, 
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { 
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable';

// Import centralized data
import { tasksData, taskColumns, taskTeamMembers } from "../Datas/TasksData";
import { projects } from "../Datas/ProjectList";

// Import split components
import TaskHeader from '../components/Task/TaskHeader';
import TaskColumn from '../components/Task/TaskColumn';
import TaskModal from '../components/Task/TaskModal';
import TaskListView from '../components/Task/TaskListView';

// Main Task Component
const Task = () => {
  const [tasks, setTasks] = useState(tasksData);

  const [viewMode, setViewMode] = useState('board');
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [newTaskStatus, setNewTaskStatus] = useState('todo');
  const [searchTerm, setSearchTerm] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [selectedProject, setSelectedProject] = useState("");
  const [activeId, setActiveId] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const teamMembers = [
    { _id: 1, name: "Suresh", role: "Manager", avatar: "https://i.pravatar.cc/150?u=suresh@email.com" },
    { _id: 2, name: "Arun", role: "Developer", avatar: "https://i.pravatar.cc/150?u=arun@email.com" },
    { _id: 3, name: "Priya", role: "Designer", avatar: "https://i.pravatar.cc/150?u=priya@email.com" },
    { _id: 4, name: "Kumar", role: "Developer", avatar: "https://i.pravatar.cc/150?u=kumar@email.com" },
  ];

  const columns = [
    { id: 'todo', title: 'To Do', color: '#6B7280' },
    { id: 'in_progress', title: 'In Progress', color: '#3B82F6' },
    { id: 'review', title: 'In Review', color: '#F59E0B' },
    { id: 'done', title: 'Done', color: '#10B981' }
  ];

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = searchTerm === '' || 
                         task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = priorityFilter === '' || task.priority === priorityFilter;
    const matchesProject = selectedProject === '' || task.projectId === parseInt(selectedProject);
    return matchesSearch && matchesPriority && matchesProject;
  });

  const tasksByColumn = useMemo(() => {
    const grouped = {};
    columns.forEach(col => {
      grouped[col.id] = filteredTasks.filter(t => t.status === col.id);
    });
    return grouped;
  }, [filteredTasks, columns]);

  const taskStats = {
    total: tasks.length,
    todo: tasks.filter(t => t.status === 'todo').length,
    inProgress: tasks.filter(t => t.status === 'in_progress').length,
    review: tasks.filter(t => t.status === 'review').length,
    done: tasks.filter(t => t.status === 'done').length,
  };

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveId(null);

    if (!over) return;

    const activeTask = tasks.find(t => t._id === active.id);
    const overTask = tasks.find(t => t._id === over.id);

    if (activeTask && overTask && activeTask.status !== overTask.status) {
      // Move task to different column
      setTasks(tasks.map(t => 
        t._id === active.id 
          ? { ...t, status: overTask.status }
          : t
      ));
    } else if (activeTask && !overTask) {
      // Moving within same column or to empty column
      const columnId = over.id;
      if (columns.find(c => c.id === columnId)) {
        setTasks(tasks.map(t => 
          t._id === active.id 
            ? { ...t, status: columnId }
            : t
        ));
      }
    }
  };

  const handleDragOver = (event) => {
    const { active, over } = event;
    
    if (!over) return;

    const activeTask = tasks.find(t => t._id === active.id);
    const overTask = tasks.find(t => t._id === over.id);

    if (activeTask && overTask && activeTask.status !== overTask.status) {
      setTasks(tasks.map(t => 
        t._id === active.id 
          ? { ...t, status: overTask.status }
          : t
      ));
    }
  };

  const openTaskDetails = (task) => {
    setSelectedTask(task);
    setShowTaskModal(true);
  };

  const openCreateModal = (status = 'todo') => {
    setSelectedTask(null);
    setNewTaskStatus(status);
    setShowTaskModal(true);
  };

  const openEditModal = (task) => {
    setSelectedTask(task);
    setShowTaskModal(true);
  };

  const getActiveTask = () => {
    return tasks.find(t => t._id === activeId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header Component */}
      <TaskHeader
        taskStats={taskStats}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        priorityFilter={priorityFilter}
        setPriorityFilter={setPriorityFilter}
        selectedProject={selectedProject}
        setSelectedProject={setSelectedProject}
        projects={projects}
        viewMode={viewMode}
        setViewMode={setViewMode}
        onNewTask={openCreateModal}
      />

      {/* Main Content */}
      <div className="p-6">
        {viewMode === 'board' ? (
          <DndContext 
            sensors={sensors}
            collisionDetection={closestCorners}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDragOver={handleDragOver}
          >
            <div className="flex gap-6 overflow-x-auto pb-4">
              {columns.map(column => (
                <TaskColumn 
                  key={column.id} 
                  column={column} 
                  tasks={tasksByColumn[column.id] || []}
                  onTaskClick={openTaskDetails}
                  onEditTask={openEditModal}
                  onAddTask={openCreateModal}
                />
              ))}
            </div>
            <DragOverlay>
              {activeId ? (
                <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-2xl border-2 border-blue-500 rotate-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    <span className="font-semibold text-gray-800 dark:text-gray-100">
                      {getActiveTask()?.title}
                    </span>
                  </div>
                </div>
              ) : null}
            </DragOverlay>
          </DndContext>
        ) : (
          // List View Component
          <TaskListView 
            filteredTasks={filteredTasks}
            onTaskClick={openTaskDetails}
            onEditTask={openEditModal}
          />
        )}
      </div>

      {/* Task Modal Component */}
      <TaskModal 
        showTaskModal={showTaskModal}
        setShowTaskModal={setShowTaskModal}
        selectedTask={selectedTask}
        setSelectedTask={setSelectedTask}
        columns={columns}
        teamMembers={teamMembers}
      />
    </div>
  );
};

export default Task;
