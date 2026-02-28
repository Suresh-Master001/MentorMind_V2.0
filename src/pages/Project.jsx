import { useState } from "react";
import { projects as initialProjects } from "../Datas/ProjectList";

// New components for better organization
import ProjectHeader from "../components/Project/ProjectHeader";
import ProjectFilters from "../components/Project/ProjectFilters";
import ProjectContent from "../components/Project/ProjectContent";
import ProjectModal from "../components/Project/ProjectModal";

const Project = () => {
  const [viewMode, setViewMode] = useState("grid");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [projects, setProjects] = useState(initialProjects);

  // Team options for ProjectModal
  const teamOptions = [
    { _id: 1, name: "Suresh", role: "Manager", avatar: "https://i.pravatar.cc/150?u=suresh@email.com" },
    { _id: 2, name: "Arun", role: "Developer", avatar: "https://i.pravatar.cc/150?u=arun@email.com" },
    { _id: 3, name: "Priya", role: "Designer", avatar: "https://i.pravatar.cc/150?u=priya@email.com" },
    { _id: 4, name: "Kumar", role: "Developer", avatar: "https://i.pravatar.cc/150?u=kumar@email.com" },
  ];

  // Filter + Search + Sort Logic
  const filteredProjects = projects.filter(project => {
    const matchesSearch = searchTerm === "" || 
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  }).sort((a, b) => {
    if (sortBy === "dueDate") return new Date(a.dueDate) - new Date(b.dueDate);
    if (sortBy === "progress") return b.progress - a.progress;
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  // Calculate statistics
  const stats = {
    total: projects.length,
    onTrack: projects.filter(p => p.status === "On Track").length,
    atRisk: projects.filter(p => p.status === "At Risk").length,
    completed: projects.filter(p => p.status === "Completed").length,
    delayed: projects.filter(p => p.status === "Delayed").length,
  };

  // Handlers
  const handleCreateProject = (newProject) => {
    const project = {
      _id: Date.now(),
      title: newProject.title,
      description: newProject.description,
      status: newProject.status,
      dueDate: newProject.dueDate,
      progress: 0,
      createdAt: new Date().toISOString().split('T')[0],
      team: newProject.team,
      tasks: { total: 0, completed: 0, pending: 0 }
    };
    setProjects([project, ...projects]);
    setIsCreateModalOpen(false);
  };

  const handleEditProject = (project) => {
    setSelectedProject(project);
    setIsCreateModalOpen(true);
  };

  const handleDeleteProject = (projectId) => {
    setProjects(projects.filter(p => p._id !== projectId));
  };

  const handleSaveProject = (updatedProject) => {
    if (selectedProject) {
      // Edit existing project
      setProjects(projects.map(p => 
        p._id === selectedProject._id 
          ? { ...p, ...updatedProject }
          : p
      ));
    } else {
      // Create new project
      handleCreateProject(updatedProject);
    }
    setIsCreateModalOpen(false);
    setSelectedProject(null);
  };

  const openCreateModal = () => {
    setSelectedProject(null);
    setIsCreateModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header Section */}
      <ProjectHeader stats={stats} />

      {/* Controls Bar */}
      <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50">
        <div className="px-6 pb-6">
          <ProjectFilters 
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            sortBy={sortBy}
            setSortBy={setSortBy}
            viewMode={viewMode}
            setViewMode={setViewMode}
            onCreateClick={openCreateModal}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        <ProjectContent
          viewMode={viewMode}
          projects={filteredProjects}
          onEdit={handleEditProject}
          onDelete={handleDeleteProject}
          onCreateClick={openCreateModal}
        />
      </div>

      {/* Create/Edit Modal */}
      <ProjectModal
        isOpen={isCreateModalOpen}
        onClose={() => {
          setIsCreateModalOpen(false);
          setSelectedProject(null);
        }}
        onSave={handleSaveProject}
        project={selectedProject}
        teamOptions={teamOptions}
      />
    </div>
  );
};

export default Project;
