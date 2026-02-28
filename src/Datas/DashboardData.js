// Dashboard default data
import { DollarSign, Folder, CheckCircle, Users } from "lucide-react";

export const dashboardStats = [

  { 
    title: "Total Revenue", 
    value: "$124,563", 
    change: "+12.5%", 
    changeType: "positive",
    icon: DollarSign,
    gradient: "from-green-500 to-emerald-500"
  },
  { 
    title: "Active Projects", 
    value: "5", 
    change: "+0", 
    changeType: "positive",
    icon: Folder,
    gradient: "from-blue-500 to-cyan-500"
  },
  { 
    title: "Task Completion", 
    value: "94%", 
    change: "+2.3%", 
    changeType: "positive",
    icon: CheckCircle,
    gradient: "from-purple-500 to-pink-500"
  },
  { 
    title: "Team Members", 
    value: "10", 
    change: "+4", 
    changeType: "positive",
    icon: Users,
    gradient: "from-orange-500 to-red-500"
  }
];

export const dashboardRecentProjects = [
  { 
    name: "Website Redesign", 
    progress: 75, 
    status: "In Progress",
    team: ["https://i.pravatar.cc/150?u=suresh@email.com", "https://i.pravatar.cc/150?u=arun@email.com", "https://i.pravatar.cc/150?u=priya@email.com"],
    dueDate: "2 days left"
  },
  { 
    name: "Mobile App Development", 
    progress: 45, 
    status: "In Progress",
    team: ["https://i.pravatar.cc/150?u=kumar@email.com", "https://i.pravatar.cc/150?u=arun@email.com", "https://i.pravatar.cc/150?u=divya@email.com"],
    dueDate: "5 days left"
  },
  { 
    name: "API Integration", 
    progress: 90, 
    status: "Review",
    team: ["https://i.pravatar.cc/150?u=priya@email.com", "https://i.pravatar.cc/150?u=raghav@email.com"],
    dueDate: "1 day left"
  },
  { 
    name: "Brand Identity Update", 
    progress: 30, 
    status: "In Progress",
    team: ["https://i.pravatar.cc/150?u=suresh@email.com", "https://i.pravatar.cc/150?u=priya@email.com", "https://i.pravatar.cc/150?u=kavitha@email.com"],
    dueDate: "7 days left"
  },
  { 
    name: "Cloud Migration", 
    progress: 25, 
    status: "Delayed",
    team: ["https://i.pravatar.cc/150?u=arun@email.com", "https://i.pravatar.cc/150?u=kumar@email.com", "https://i.pravatar.cc/150?u=anitha@email.com", "https://i.pravatar.cc/150?u=mohan@email.com"],
    dueDate: "14 days left"
  }
];

export const dashboardTeamMembers = [
  { name: "Suresh Kumar", role: "Project Manager", avatar: "https://i.pravatar.cc/150?u=suresh@email.com", status: "online" },
  { name: "Arun Raj", role: "Senior Developer", avatar: "https://i.pravatar.cc/150?u=arun@email.com", status: "online" },
  { name: "Priya Sharma", role: "UI/UX Designer", avatar: "https://i.pravatar.cc/150?u=priya@email.com", status: "away" },
  { name: "Kumar Santhosh", role: "Backend Developer", avatar: "https://i.pravatar.cc/150?u=kumar@email.com", status: "offline" },
  { name: "Anitha Devi", role: "DevOps Engineer", avatar: "https://i.pravatar.cc/150?u=anitha@email.com", status: "online" },
  { name: "Vijay Raghavan", role: "QA Engineer", avatar: "https://i.pravatar.cc/150?u=vijay@email.com", status: "online" },
  { name: "Divya Nair", role: "Frontend Developer", avatar: "https://i.pravatar.cc/150?u=divya@email.com", status: "online" },
  { name: "Raghav Menon", role: "Data Analyst", avatar: "https://i.pravatar.cc/150?u=raghav@email.com", status: "away" },
  { name: "Kavitha Iyer", role: "Product Owner", avatar: "https://i.pravatar.cc/150?u=kavitha@email.com", status: "online" },
  { name: "Mohan Lal", role: "Security Engineer", avatar: "https://i.pravatar.cc/150?u=mohan@email.com", status: "offline" }
];

export const dashboardActivities = [
  { user: "Suresh Kumar", avatar: "https://i.pravatar.cc/150?u=suresh@email.com", action: "completed task", target: "Design homepage layout", time: "2 hours ago" },
  { user: "Arun Raj", avatar: "https://i.pravatar.cc/150?u=arun@email.com", action: "commented on", target: "API Integration", time: "4 hours ago" },
  { user: "Priya Sharma", avatar: "https://i.pravatar.cc/150?u=priya@email.com", action: "created new project", target: "Mobile App v2.0", time: "1 day ago" },
  { user: "Kumar Santhosh", avatar: "https://i.pravatar.cc/150?u=kumar@email.com", action: "attended", target: "Sprint Planning", time: "2 days ago" }
];

export const dashboardTasks = [
  { id: 1, title: "Review API documentation", priority: "high", due: "Today", completed: false },
  { id: 2, title: "Update user authentication flow", priority: "medium", due: "Tomorrow", completed: false },
  { id: 3, title: "Fix navigation bug", priority: "low", due: "In 3 days", completed: true },
  { id: 4, title: "Design new dashboard widgets", priority: "high", due: "In 2 days", completed: false }
];
