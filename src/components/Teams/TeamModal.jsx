import { X, UserPlus } from "lucide-react";

const TeamModal = ({ isOpen, onClose, onSubmit }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-4">
      <div className="bg-white/90 dark:bg-gray-900/90 w-full max-w-lg p-6 rounded-2xl shadow-lg relative border border-transparent backdrop-blur-md">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white shadow-glow-primary">
              <UserPlus size={18} />
            </div>
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">Add New Team Member</h2>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-red-600">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); onSubmit({}); }} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Full Name</label>
            <input type="text" placeholder="Enter full name" className="w-full mt-1 px-3 py-2 rounded-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
            <input type="email" placeholder="Enter email address" className="w-full mt-1 px-3 py-2 rounded-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-emerald-500" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Role</label>
              <select className="w-full mt-1 px-3 py-2 rounded-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-emerald-500">
                <option>Developer</option>
                <option>Designer</option>
                <option>Project Manager</option>
                <option>QA Engineer</option>
                <option>DevOps Engineer</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Location</label>
              <input type="text" placeholder="City, Country" className="w-full mt-1 px-3 py-2 rounded-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-100 dark:border-gray-700 outline-none focus:ring-2 focus:ring-emerald-500" />
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-4">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-200">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm hover:scale-[1.01] transition">Add Member</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TeamModal;
