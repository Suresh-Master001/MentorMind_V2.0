const DashboardTeam = ({ members }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Team Members</h3>
        <button className="text-indigo-600 dark:text-indigo-400 text-sm font-medium hover:text-indigo-700 dark:hover:text-indigo-300">
          View All
        </button>
      </div>
      <div className="space-y-4">
        {members.map((member, index) => (
          <div key={index} className="flex items-center gap-4">
            <div className="relative">
              <img
                src={member.avatar}
                alt={member.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white dark:border-gray-800 ${
                member.status === "online" ? "bg-green-500" : 
                member.status === "away" ? "bg-yellow-500" : "bg-gray-400"
              }`} />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-gray-800 dark:text-white truncate">{member.name}</h4>
              <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardTeam;
