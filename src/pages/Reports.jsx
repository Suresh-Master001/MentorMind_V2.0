import { useState } from "react";

// Import Reports components
import ReportHeader from "../components/Reports/ReportHeader";
import ReportStats from "../components/Reports/ReportStats";
import ReportControls from "../components/Reports/ReportControls";
import ReportOverview from "../components/Reports/ReportOverview";
import ReportProjects from "../components/Reports/ReportProjects";
import ReportTeam from "../components/Reports/ReportTeam";

const Reports = () => {
  const [dateRange, setDateRange] = useState("this-month");
  const [viewMode, setViewMode] = useState("overview");
  const [reportType, setReportType] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Sample data
  const projectData = [
    { id: 1, name: "Website Redesign", progress: 85, tasks: 24, completed: 20, team: 4, status: "on-track" },
    { id: 2, name: "Mobile App Development", progress: 65, tasks: 32, completed: 21, team: 6, status: "on-track" },
    { id: 3, name: "API Integration", progress: 90, tasks: 15, completed: 14, team: 3, status: "completed" },
    { id: 4, name: "Cloud Migration", progress: 45, tasks: 28, completed: 13, team: 5, status: "at-risk" },
    { id: 5, name: "Security Audit", progress: 70, tasks: 20, completed: 14, team: 4, status: "on-track" },
    { id: 6, name: "Database Optimization", progress: 55, tasks: 18, completed: 10, team: 3, status: "on-track" },
  ];

  const teamPerformance = [
    { id: 1, name: "Suresh Kumar", role: "Project Manager", tasksCompleted: 45, onTime: 95, efficiency: 92 },
    { id: 2, name: "Arun Raj", role: "Senior Developer", tasksCompleted: 38, onTime: 88, efficiency: 85 },
    { id: 3, name: "Priya Sharma", role: "UI/UX Designer", tasksCompleted: 42, onTime: 92, efficiency: 90 },
    { id: 4, name: "Kumar Santhosh", role: "Backend Developer", tasksCompleted: 35, onTime: 85, efficiency: 82 },
    { id: 5, name: "Anitha Devi", role: "DevOps Engineer", tasksCompleted: 28, onTime: 90, efficiency: 88 },
    { id: 6, name: "Vijay Raghavan", role: "QA Engineer", tasksCompleted: 50, onTime: 94, efficiency: 95 },
  ];

  const taskDistribution = [
    { name: "Completed", value: 156, color: "bg-green-500" },
    { name: "In Progress", value: 45, color: "bg-blue-500" },
    { name: "Pending", value: 28, color: "bg-yellow-500" },
    { name: "Overdue", value: 12, color: "bg-red-500" },
  ];

  const monthlyData = [
    { month: "Jan", completed: 45, created: 52 },
    { month: "Feb", completed: 52, created: 48 },
    { month: "Mar", completed: 65, created: 70 },
    { month: "Apr", completed: 58, created: 55 },
    { month: "May", completed: 72, created: 68 },
    { month: "Jun", completed: 85, created: 78 },
  ];

  // Calculate stats
  const totalTasks = projectData.reduce((acc, p) => acc + p.tasks, 0);
  const completedTasks = projectData.reduce((acc, p) => acc + p.completed, 0);
  const avgProgress = Math.round(projectData.reduce((acc, p) => acc + p.progress, 0) / projectData.length);
  const totalTeam = [...new Set(projectData.flatMap(p => Array(p.team).fill(p.id)))].length;

  const stats = {
    totalProjects: projectData.length,
    completedProjects: projectData.filter(p => p.status === "completed").length,
    atRiskProjects: projectData.filter(p => p.status === "at-risk").length,
    totalTasks: totalTasks,
    completedTasks: completedTasks,
    inProgressTasks: 45,
    overdueTasks: 12,
    avgProgress: avgProgress,
    teamMembers: 6,
    onTimeDelivery: 92,
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400";
      case "on-track": return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400";
      case "at-risk": return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";
      default: return "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header Section */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50 shadow-sm">
        <div className="px-6 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* Title Section */}
            <ReportHeader />

            {/* Stats Cards */}
            <ReportStats stats={stats} />
          </div>
        </div>

        {/* Controls Bar */}
        <div className="px-6 pb-6">
          <ReportControls 
            viewMode={viewMode}
            setViewMode={setViewMode}
            dateRange={dateRange}
            setDateRange={setDateRange}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* Overview View */}
        {viewMode === "overview" && (
          <ReportOverview 
            stats={stats}
            projectData={projectData}
            monthlyData={monthlyData}
            taskDistribution={taskDistribution}
            getStatusColor={getStatusColor}
          />
        )}

        {/* Projects View */}
        {viewMode === "projects" && (
          <ReportProjects 
            projectData={projectData}
            getStatusColor={getStatusColor}
          />
        )}

        {/* Team View */}
        {viewMode === "team" && (
          <ReportTeam 
            stats={stats}
            teamPerformance={teamPerformance}
          />
        )}
      </div>
    </div>
  );
};

export default Reports;
