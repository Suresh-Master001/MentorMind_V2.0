// Profile default data
export const profileUser = {
  name: "Suresh Kumar",
  email: "suresh@promanage.com",
  role: "Project Manager",
  avatar: "https://i.pravatar.cc/150?u=suresh@email.com",
  coverImage: "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1200&h=400&fit=crop",
  bio: "Experienced Project Manager with a passion for building amazing products and leading high-performing teams. 5+ years of experience in agile methodologies.",
  location: "Chennai, India",
  phone: "+91 98765 43210",
  company: "ProManage Inc.",
  department: "Product Engineering",
  joinDate: "March 2022",
  website: "https://sureshkumar.dev",
  linkedin: "linkedin.com/in/sureshkumar",
  skills: ["Leadership", "Agile", "Scrum", "React", "Node.js", "UI/UX", "Product Management", "Team Building"],
  languages: ["English", "Tamil", "Hindi"],
  timezone: "IST (UTC+5:30)",
  notifications: {
    email: true,
    push: true,
    weekly: true,
    marketing: false
  }
};

export const profileStats = {
  projectsCompleted: 5,
  tasksCompleted: 156,
  hoursWorked: 1240,
  teamMembers: 10
};

export const profileActivity = [
  { type: "task", action: "completed task", target: "Design homepage layout", time: "2 hours ago" },
  { type: "comment", action: "commented on", target: "API Integration", time: "4 hours ago" },
  { type: "project", action: "created new project", target: "Mobile App v2.0", time: "1 day ago" },
  { type: "meeting", action: "attended", target: "Sprint Planning", time: "2 days ago" },
];

export const profileTabs = [
  { id: "profile", label: "Profile", icon: "User" },
  { id: "notifications", label: "Notifications", icon: "Bell" },
  { id: "security", label: "Security", icon: "Shield" },
  { id: "settings", label: "Settings", icon: "Settings" },
];
