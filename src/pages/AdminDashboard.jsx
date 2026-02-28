import { Users, Folder, ClipboardList } from "lucide-react";

import { dashboardStats, dashboardRecentProjects, dashboardTeamMembers, dashboardActivities, dashboardTasks } from "../Datas/DashboardData";

import DashboardStats from "../components/Dashboard/DashboardStats";
import DashboardRecentProjects from "../components/Dashboard/DashboardRecentProjects";
import DashboardTeam from "../components/Dashboard/DashboardTeam";
import DashboardActivities from "../components/Dashboard/DashboardActivities";
import DashboardTasks from "../components/Dashboard/DashboardTasks";

const AdminDashboard = () => {
    return (
        <div className="p-6 space-y-6">
            <DashboardStats stats={dashboardStats} />
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <DashboardRecentProjects projects={dashboardRecentProjects} />
                    <DashboardActivities activities={dashboardActivities} />
                </div>
                <div className="space-y-6">
                    <DashboardTeam members={dashboardTeamMembers} />
                    <DashboardTasks tasks={dashboardTasks} />
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
