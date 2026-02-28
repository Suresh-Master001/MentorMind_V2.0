import { CheckCircle, Clock, Flag } from "lucide-react";

const ProjectDetailsTasks = ({ tasks }) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case "done": return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "in_progress": return <Clock className="w-5 h-5 text-blue-500" />;
      default: return <div className="w-5 h-5 rounded-full border-2 border-gray-300" />;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high": return "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400";
      case "medium": return "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400";
      case "low": return "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400";
      default: return "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400";
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
      <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Tasks</h3>
        <span className="text-sm text-gray-500 dark:text-gray-400">{tasks.length} tasks</span>
      </div>
      <div className="divide-y divide-gray-100 dark:divide-gray-700">
        {tasks.map((task) => (
          <div key={task._id} className="p-4 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
            <div className="flex items-start gap-3">
              {getStatusIcon(task.status)}
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-gray-800 dark:text-white">{task.title}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{task.description}</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                    {task.priority}
                  </span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    Due: {formatDate(task.dueDate)}
                  </span>
                  {task.assignees && task.assignees.length > 0 && (
                    <div className="flex -space-x-2">
                      {task.assignees.map((assignee, idx) => (
                        <img
                          key={idx}
                          src={assignee.avatar}
                          alt={assignee.name}
                          className="w-6 h-6 rounded-full border-2 border-white dark:border-gray-800"
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectDetailsTasks;
