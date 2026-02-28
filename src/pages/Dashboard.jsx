import { useState } from "react";
import { 
  LayoutDashboard,
  Users,
  Folder,
  ClipboardList,
  Bell,
  Search,
  Plus
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

// Import centralized data
import { 
  dashboardStats, 
  dashboardRecentProjects, 
  dashboardTeamMembers, 
  dashboardActivities, 
  dashboardTasks 
} from "../Datas/DashboardData";

// Import Dashboard components
import DashboardStats from "../components/Dashboard/DashboardStats";
import DashboardRecentProjects from "../components/Dashboard/DashboardRecentProjects";
import DashboardTeam from "../components/Dashboard/DashboardTeam";
import DashboardActivities from "../components/Dashboard/DashboardActivities";
import DashboardTasks from "../components/Dashboard/DashboardTasks";

// Import EmpView components
import EmpProject from "../components/EmpView/EmpProject";
import EmpTask from "../components/EmpView/EmpTask";
import EmpTeam from "../components/EmpView/EmpTeam";

const Dashboard = () => {
  const [activeView, setActiveView] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const { user } = useAuth();

  // Define views based on user role
  const baseViews = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
  ];

  // Employee views - project, tasks, team for regular employees
  const employeeViews = [
    { id: "project", label: "Project", icon: Folder },
    { id: "tasks", label: "Tasks", icon: ClipboardList },
    { id: "team", label: "Team", icon: Users },
  ];

  // Admin views - same as employee for now (can be customized later)
  const adminViews = [
    { id: "project", label: "Project", icon: Folder },
    { id: "tasks", label: "Tasks", icon: ClipboardList },
    { id: "team", label: "Team", icon: Users },
  ];

  // Combine views based on user role
  const views = [
    ...baseViews,
    ...(user?.isAdmin ? adminViews : employeeViews),
  ];

  // Render the appropriate view content
  const renderViewContent = () => {
    switch (activeView) {
      case "project":
        return <EmpProject />;
      case "tasks":
        return <EmpTask />;
      case "team":
        return <EmpTeam />;
      default:
        // Overview - show default dashboard content
        return (
          <>
            {/* Stats Component */}
            <DashboardStats stats={dashboardStats} />
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                {/* Recent Projects Component */}
                <DashboardRecentProjects projects={dashboardRecentProjects} />
                
                {/* Activities Component */}
                <DashboardActivities activities={dashboardActivities} />
              </div>
              <div className="space-y-6">
                {/* Team Component */}
                <DashboardTeam members={dashboardTeamMembers} />
                
                {/* Tasks Component */}
                <DashboardTasks tasks={dashboardTasks} />
                
                {/* Weekly Goal Card */}
                <div className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">Weekly Goal</h3>
                  <div className="flex items-end gap-2 mb-4">
                    <span className="text-4xl font-bold">73%</span>
                    <span className="text-white/80 mb-1">completed</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-white rounded-full" style={{ width: "73%" }} />
                  </div>
                  <p className="text-white/80 text-sm mt-3">
                    Complete 27 more tasks to reach your weekly goal!
                  </p>
                </div>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50 shadow-sm">
        <div className="px-6 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                Dashboard
              </h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">
                Welcome back! Here's what's happening with your projects.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 pr-4 py-2.5 bg-gray-100/50 dark:bg-gray-700/50 border border-gray-200/50 dark:border-gray-600/50 rounded-xl text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 w-64"
                />
              </div>
              <button className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white rounded-xl text-sm font-medium shadow-lg shadow-indigo-500/30 transition-all transform hover:-translate-y-0.5">
                <Plus className="w-4 h-4" />
                New Project
              </button>
            </div>
          </div>
          <div className="mt-6">
            <div className="flex gap-2 p-1 bg-gray-100 dark:bg-gray-700/50 rounded-xl w-fit">
              {views.map((view) => {
                const Icon = view.icon;
                const isActive = activeView === view.id;
                return (
                  <button
                    key={view.id}
                    onClick={() => setActiveView(view.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? "bg-white dark:bg-gray-600 shadow-sm text-indigo-600 dark:text-indigo-400"
                        : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {view.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <div className="p-6">
        {renderViewContent()}
      </div>
    </div>
  );
};

export default Dashboard;
