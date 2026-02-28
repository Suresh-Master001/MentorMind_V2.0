// Project Details default data
export const projectDetailsData = {
  id: 1,
  title: "Website Redesign",
  status: "On Track",
  progress: 65,
  description: "A complete overhaul of the corporate website to improve user engagement and align with new branding guidelines.",
  startDate: "2023-11-01",
  dueDate: "2023-12-31",
  deadline: "2023-12-31",
  createdAt: "2023-11-01",
  stats: {
    total: 45,
    completed: 28,
    pending: 17,
    overdue: 4,
  },
  team: [
    { name: "Suresh", role: "Project Manager", avatar: "https://i.pravatar.cc/150?u=suresh@email.com" },
    { name: "Priya", role: "UI/UX Designer", avatar: "https://i.pravatar.cc/150?u=priya@email.com" },
    { name: "Arun", role: "Developer", avatar: "https://i.pravatar.cc/150?u=arun@email.com" },
    { name: "Kumar", role: "Backend Developer", avatar: "https://i.pravatar.cc/150?u=kumar@email.com" }
  ],
  activities: [
    {
      _id: 1,
      user: "Suresh",
      action: "completed task",
      target: "Design homepage layout",
      time: "2 hours ago"
    },
    {
      _id: 2,
      user: "Priya",
      action: "uploaded new files to",
      target: "Brand Guidelines",
      time: "4 hours ago"
    },
    {
      _id: 3,
      user: "Arun",
      action: "completed task",
      target: "API integration",
      time: "1 day ago"
    },
    {
      _id: 4,
      user: "Kumar",
      action: "created new task",
      target: "Database optimization",
      time: "2 days ago"
    }
  ]
};

export const projectDetailsTasks = [
  {
    _id: 'task-1',
    title: 'Design homepage layout',
    description: 'Create wireframes and mockups for the new homepage design.',
    status: 'todo',
    priority: 'high',
    dueDate: new Date(2024, 5, 20).toISOString(),
    assignees: [{ name: 'Priya', avatar: 'https://i.pravatar.cc/150?u=priya@email.com' }],
  },
  {
    _id: 'task-2',
    title: 'Develop user authentication',
    description: 'Implement login and registration functionality.',
    status: 'in_progress',
    priority: 'high',
    dueDate: new Date(2024, 5, 25).toISOString(),
    assignees: [{ name: 'Arun', avatar: 'https://i.pravatar.cc/150?u=arun@email.com' }],
  },
  {
    _id: 'task-3',
    title: 'Setup database schema',
    description: 'Design and implement the database schema.',
    status: 'in_progress',
    priority: 'medium',
    dueDate: new Date(2024, 5, 22).toISOString(),
    assignees: [{ name: 'Kumar', avatar: 'https://i.pravatar.cc/150?u=kumar@email.com' }],
  },
  {
    _id: 'task-4',
    title: 'Review branding guidelines',
    description: 'Go over the new branding guidelines from the design team.',
    status: 'done',
    priority: 'low',
    dueDate: new Date(2024, 5, 10).toISOString(),
    assignees: [{ name: 'Suresh', avatar: 'https://i.pravatar.cc/150?u=suresh@email.com' }],
  },
];
