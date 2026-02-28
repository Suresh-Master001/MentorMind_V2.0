import { useState } from "react";
import { useParams } from "react-router-dom";

// Import centralized data
import { projectDetailsData, projectDetailsTasks } from "../Datas/ProjectDetailsData";

// Import ProjectDetails components
import ProjectDetailsHeader from "../components/ProjectDetails/ProjectDetailsHeader";
import ProjectDetailsStats from "../components/ProjectDetails/ProjectDetailsStats";
import ProjectDetailsTabs from "../components/ProjectDetails/ProjectDetailsTabs";
import ProjectDetailsOverview from "../components/ProjectDetails/ProjectDetailsOverview";
import ProjectDetailsTasks from "../components/ProjectDetails/ProjectDetailsTasks";
import ProjectDetailsTeam from "../components/ProjectDetails/ProjectDetailsTeam";
import ProjectDetailsActivity from "../components/ProjectDetails/ProjectDetailsActivity";

const ProjectDetails = () => {
  const { id } = useParams();
  
  // Use centralized data
  const project = projectDetailsData;
  const [tasks, setTasks] = useState(projectDetailsTasks);
  
  const [activeTab, setActiveTab] = useState("overview");

  const teamMembers = project.team;

  // Handler for creating new task
  const handleCreateTask = (newTask) => {
    console.log("Creating new task:", newTask);
    setTasks((prev) => [...prev, { ...newTask, _id: `task-${Date.now()}` }]);
  };

  // Handler for editing task
  const handleEditTask = (updatedTask) => {
    console.log("Editing task:", updatedTask);
    setTasks((prev) => prev.map(t => t._id === updatedTask._id ? updatedTask : t));
  };

  // Handler for deleting task
  const handleDeleteTask = (taskId) => {
    console.log("Deleting task:", taskId);
    setTasks((prev) => prev.filter(t => t._id !== taskId));
  };

  // Render content based on active tab
  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return <ProjectDetailsOverview project={project} />;
      case "tasks":
        return (
          <ProjectDetailsTasks 
            tasks={tasks} 
            onAddTask={handleCreateTask}
            onEditTask={handleEditTask}
            onDeleteTask={handleDeleteTask}
          />
        );
      case "team":
        return <ProjectDetailsTeam team={teamMembers} />;
      case "activity":
        return <ProjectDetailsActivity activities={project.activities} />;
      default:
        return <ProjectDetailsOverview project={project} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header Component */}
      <ProjectDetailsHeader project={project} />

      {/* Stats Component */}
      <div className="px-6 py-6">
        <ProjectDetailsStats stats={project.stats} />
      </div>

      {/* Progress Bar */}
      <div className="px-6 pb-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-600 dark:text-gray-300 font-medium">Overall Progress</span>
            <span className="text-indigo-600 dark:text-indigo-400 font-bold">{project.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 h-3 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full transition-all duration-500"
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Tabs Component */}
      <ProjectDetailsTabs activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Tab Content */}
      <div className="p-6">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
