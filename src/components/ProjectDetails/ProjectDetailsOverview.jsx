import { Calendar, Clock } from "lucide-react";

const ProjectDetailsOverview = ({ project }) => {
  return (
    <div className="space-y-6">
      {/* Project Description */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Project Description</h3>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{project?.description}</p>
      </div>

      {/* Progress */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Progress</h3>
          <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{project?.progress}%</span>
        </div>
        <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
            style={{ width: `${project?.progress}%` }}
          />
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
          {project?.stats?.completed} of {project?.stats?.total} tasks completed
        </p>
      </div>

      {/* Dates */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Timeline</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
            <Calendar className="w-5 h-5 text-indigo-500" />
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Start Date</p>
              <p className="text-sm font-medium text-gray-800 dark:text-gray-100">{project?.startDate}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
            <Clock className="w-5 h-5 text-indigo-500" />
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Due Date</p>
              <p className="text-sm font-medium text-gray-800 dark:text-gray-100">{project?.dueDate}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailsOverview;
