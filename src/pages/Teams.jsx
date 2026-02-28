import { useState } from "react";

// Import Team components
import TeamHeader from "../components/Teams/TeamHeader";
import TeamStats from "../components/Teams/TeamStats";
import TeamControls from "../components/Teams/TeamControls";
import TeamGridView from "../components/Teams/TeamGridView";
import TeamListView from "../components/Teams/TeamListView";
import TeamModal from "../components/Teams/TeamModal";
import TeamEmptyState from "../components/Teams/TeamEmptyState";

// Import centralized data
import { teamsMembers, teamsRoles } from "../Datas/TeamsData";

const Teams = () => {
  const [viewMode, setViewMode] = useState("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Use centralized data
  const teamMembers = teamsMembers;

  // Get unique roles for filter
  const roles = teamsRoles;

  // Filter + Search Logic
  const filteredMembers = teamMembers.filter(member => {
    const matchesSearch = searchTerm === "" || 
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === "All" || member.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  // Calculate statistics
  const stats = {
    total: teamMembers.length,
    online: teamMembers.filter(m => m.status === "online").length,
    away: teamMembers.filter(m => m.status === "away").length,
    offline: teamMembers.filter(m => m.status === "offline").length,
    totalProjects: teamMembers.reduce((acc, m) => acc + m.projects, 0),
    totalTasks: teamMembers.reduce((acc, m) => acc + m.tasks, 0)
  };

  const handleAddMember = (newMember) => {
    console.log("Adding new member:", newMember);
    setIsAddModalOpen(false);
  };

  const handleEditMember = (member) => {
    console.log("Edit member:", member);
  };

  const handleRemoveMember = (memberId) => {
    console.log("Remove member:", memberId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header Section */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50 shadow-sm">
        <div className="px-6 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* Title Section */}
            <TeamHeader />

            {/* Stats Cards */}
            <TeamStats stats={stats} />
          </div>
        </div>

        {/* Controls Bar */}
        <div className="px-6 pb-6">
          <TeamControls 
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            roleFilter={roleFilter}
            setRoleFilter={setRoleFilter}
            viewMode={viewMode}
            setViewMode={setViewMode}
            roles={roles}
            onAddClick={() => setIsAddModalOpen(true)}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {/* Grid View */}
        {viewMode === "grid" && (
          <TeamGridView 
            members={filteredMembers}
            onEdit={handleEditMember}
            onRemove={handleRemoveMember}
          />
        )}

        {/* List View */}
        {viewMode === "list" && (
          <TeamListView 
            members={filteredMembers}
            onEdit={handleEditMember}
            onRemove={handleRemoveMember}
          />
        )}

        {/* Empty State */}
        {filteredMembers.length === 0 && (
          <TeamEmptyState 
            onAddClick={() => setIsAddModalOpen(true)}
          />
        )}
      </div>

      {/* Add Member Modal */}
      <TeamModal 
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSubmit={handleAddMember}
      />
    </div>
  );
};

export default Teams;
