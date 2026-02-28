// Messages default data
export const messagesTeamChats = [
  {
    id: 0,
    name: "Suresh Kumar",
    role: "Project Manager",
    avatar: "https://i.pravatar.cc/150?u=suresh@email.com",
    lastMessage: "Can you review the latest design updates?",
    time: "2 min ago",
    unread: 2,
    online: true,
    messages: [
      { id: 1, sender: "other", text: "Hey! How's the project going?", time: "10:30 AM" },
      { id: 2, sender: "me", text: "Going well! Just finished the dashboard.", time: "10:32 AM" },
      { id: 3, sender: "other", text: "Great! Can you review the latest design updates?", time: "10:35 AM" },
    ]
  },
  {
    id: 1,
    name: "Priya Sharma",
    role: "UI/UX Designer",
    avatar: "https://i.pravatar.cc/150?u=priya@email.com",
    lastMessage: "I've uploaded the new mockups",
    time: "15 min ago",
    unread: 0,
    online: true,
    messages: [
      { id: 1, sender: "other", text: "Hi! I've completed the new mockups for the project", time: "9:00 AM" },
      { id: 2, sender: "me", text: "Awesome! Let me check them out", time: "9:15 AM" },
      { id: 3, sender: "other", text: "I've uploaded them to the shared drive", time: "9:16 AM" },
    ]
  },
  {
    id: 2,
    name: "Arun Raj",
    role: "Senior Developer",
    avatar: "https://i.pravatar.cc/150?u=arun@email.com",
    lastMessage: "The API is ready for testing",
    time: "1 hour ago",
    unread: 1,
    online: false,
    messages: [
      { id: 1, sender: "me", text: "How's the backend development going?", time: "8:00 AM" },
      { id: 2, sender: "other", text: "The API is ready for testing now", time: "8:45 AM" },
    ]
  },
  {
    id: 3,
    name: "Kumar Santhosh",
    role: "Backend Developer",
    avatar: "https://i.pravatar.cc/150?u=kumar@email.com",
    lastMessage: "Database migration completed",
    time: "3 hours ago",
    unread: 0,
    online: true,
    messages: [
      { id: 1, sender: "me", text: "How's the database migration going?", time: "11:00 AM" },
      { id: 2, sender: "other", text: "Just completed the migration", time: "11:30 AM" },
    ]
  },
  {
    id: 4,
    name: "Anitha Devi",
    role: "DevOps Engineer",
    avatar: "https://i.pravatar.cc/150?u=anitha@email.com",
    lastMessage: "Cloud infrastructure is ready",
    time: "30 min ago",
    unread: 1,
    online: true,
    messages: [
      { id: 1, sender: "other", text: "The cloud infrastructure setup is complete", time: "2:00 PM" },
      { id: 2, sender: "me", text: "Great! Can you share the access credentials?", time: "2:15 PM" },
      { id: 3, sender: "other", text: "Sure, sending them via secure channel", time: "2:16 PM" },
    ]
  },
  {
    id: 5,
    name: "Vijay Raghavan",
    role: "QA Engineer",
    avatar: "https://i.pravatar.cc/150?u=vijay@email.com",
    lastMessage: "Test cases for mobile app are ready",
    time: "45 min ago",
    unread: 0,
    online: true,
    messages: [
      { id: 1, sender: "me", text: "What's the status of QA testing?", time: "1:00 PM" },
      { id: 2, sender: "other", text: "Test cases for mobile app are ready", time: "1:30 PM" },
    ]
  },
  {
    id: 6,
    name: "Divya Nair",
    role: "Frontend Developer",
    avatar: "https://i.pravatar.cc/150?u=divya@email.com",
    lastMessage: "Completed the React component library",
    time: "2 hours ago",
    unread: 0,
    online: true,
    messages: [
      { id: 1, sender: "other", text: "Just finished the component library", time: "12:00 PM" },
      { id: 2, sender: "me", text: "Awesome work! Let me review it", time: "12:30 PM" },
    ]
  },
  {
    id: 7,
    name: "Raghav Menon",
    role: "Data Analyst",
    avatar: "https://i.pravatar.cc/150?u=raghav@email.com",
    lastMessage: "Analytics dashboard metrics look great",
    time: "4 hours ago",
    unread: 0,
    online: false,
    messages: [
      { id: 1, sender: "me", text: "Can you check the analytics data?", time: "10:00 AM" },
      { id: 2, sender: "other", text: "Analytics dashboard metrics look great", time: "10:45 AM" },
    ]
  },
  {
    id: 8,
    name: "Kavitha Iyer",
    role: "Product Owner",
    avatar: "https://i.pravatar.cc/150?u=kavitha@email.com",
    lastMessage: "Approved the sprint backlog",
    time: "1 day ago",
    unread: 0,
    online: true,
    messages: [
      { id: 1, sender: "other", text: "Reviewed the sprint backlog for next week", time: "Yesterday" },
      { id: 2, sender: "me", text: "Thanks! Let's discuss priorities", time: "Yesterday" },
      { id: 3, sender: "other", text: "Approved the sprint backlog", time: "Yesterday" },
    ]
  },
  {
    id: 9,
    name: "Mohan Lal",
    role: "Security Engineer",
    avatar: "https://i.pravatar.cc/150?u=mohan@email.com",
    lastMessage: "Security audit completed successfully",
    time: "5 hours ago",
    unread: 1,
    online: false,
    messages: [
      { id: 1, sender: "other", text: "Security audit completed successfully", time: "3:00 PM" },
      { id: 2, sender: "me", text: "Great! Any critical issues?", time: "3:15 PM" },
      { id: 3, sender: "other", text: "All minor issues, will share the report", time: "3:16 PM" },
    ]
  }
];

export const messagesAIChats = [
  {
    id: 0,
    name: "AI Assistant",
    role: "Smart Assistant",
    avatar: null,
    lastMessage: "How can I help you today?",
    time: "Now",
    unread: 0,
    online: true,
    isAI: true,
    messages: [
      { id: 1, sender: "ai", text: "Hello! I'm your AI assistant. How can I help you today?", time: "Now" },
    ]
  }
];

export const aiSuggestions = [
  "Summarize this project",
  "Generate a status report",
  "Suggest next tasks",
  "Create a meeting agenda"
];
