import { Mail, Phone } from "lucide-react";

const ProjectDetailsTeam = ({ team }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
      <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Team Members</h3>
        <span className="text-sm text-gray-500 dark:text-gray-400">{team.length} members</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
        {team.map((member, index) => (
          <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl">
            <img
              src={member.avatar}
              alt={member.name}
              className="w-12 h-12 rounded-xl object-cover"
            />
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-gray-800 dark:text-white truncate">{member.name}</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{member.role}</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors">
                <Mail className="w-4 h-4 text-gray-500 dark:text-gray-400" />
              </button>
              <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors">
                <Phone className="w-4 h-4 text-gray-500 dark:text-gray-400" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectDetailsTeam;
