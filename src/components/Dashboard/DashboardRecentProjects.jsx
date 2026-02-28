const DashboardRecentProjects = ({ projects }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case "In Progress": return "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400";
      case "Review": return "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400";
      case "Completed": return "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400";
      default: return "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400";
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Recent Projects</h3>
        <button className="text-indigo-600 dark:text-indigo-400 text-sm font-medium hover:text-indigo-700 dark:hover:text-indigo-300">
          View All
        </button>
      </div>
      <div className="space-y-4">
        {projects.map((project, index) => (
          <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors cursor-pointer">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">
              {project.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-gray-800 dark:text-white truncate">{project.name}</h4>
              <div className="flex items-center gap-3 mt-1">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                  {project.status}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">{project.dueDate}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="w-24 h-2 bg-gray-200 dark:bg-gray-600 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400 mt-1 block">{project.progress}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardRecentProjects;
