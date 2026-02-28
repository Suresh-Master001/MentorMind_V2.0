// Calendar default data
export const calendarEvents = [
  {
    id: 1,
    title: "Design Review",
    description: "Review new homepage designs with the design team",
    date: new Date(2024, 5, 15).toISOString(),
    time: "10:00 AM",
    endTime: "11:00 AM",
    type: "meeting",
    priority: "high",
    assignees: [
      { name: "Priya", avatar: "https://i.pravatar.cc/150?u=priya@email.com" },
      { name: "Arun", avatar: "https://i.pravatar.cc/150?u=arun@email.com" }
    ]
  },
  {
    id: 2,
    title: "Sprint Planning",
    description: "Plan tasks for the next sprint",
    date: new Date(2024, 5, 18).toISOString(),
    time: "2:00 PM",
    endTime: "3:30 PM",
    type: "meeting",
    priority: "high",
    assignees: [
      { name: "Suresh", avatar: "https://i.pravatar.cc/150?u=suresh@email.com" }
    ]
  },
  {
    id: 3,
    title: "API Documentation Deadline",
    description: "Complete API documentation",
    date: new Date(2024, 5, 20).toISOString(),
    time: "5:00 PM",
    endTime: "6:00 PM",
    type: "deadline",
    priority: "high",
    assignees: [
      { name: "Arun", avatar: "https://i.pravatar.cc/150?u=arun@email.com" }
    ]
  },
  {
    id: 4,
    title: "Client Presentation",
    description: "Present Q2 progress to client",
    date: new Date(2024, 5, 22).toISOString(),
    time: "11:00 AM",
    endTime: "12:00 PM",
    type: "meeting",
    priority: "medium",
    assignees: [
      { name: "Suresh", avatar: "https://i.pravatar.cc/150?u=suresh@email.com" },
      { name: "Priya", avatar: "https://i.pravatar.cc/150?u=priya@email.com" },
      { name: "Kumar", avatar: "https://i.pravatar.cc/150?u=kumar@email.com" }
    ]
  },
  {
    id: 5,
    title: "Code Review Session",
    description: "Review PRs for authentication module",
    date: new Date(2024, 5, 25).toISOString(),
    time: "3:00 PM",
    endTime: "4:00 PM",
    type: "meeting",
    priority: "medium",
    assignees: [
      { name: "Arun", avatar: "https://i.pravatar.cc/150?u=arun@email.com" },
      { name: "Kumar", avatar: "https://i.pravatar.cc/150?u=kumar@email.com" }
    ]
  },
  {
    id: 6,
    title: "Team Building Event",
    description: "Monthly team building activity",
    date: new Date(2024, 5, 28).toISOString(),
    time: "6:00 PM",
    endTime: "9:00 PM",
    type: "event",
    priority: "low",
    assignees: [
      { name: "Suresh", avatar: "https://i.pravatar.cc/150?u=suresh@email.com" },
      { name: "Priya", avatar: "https://i.pravatar.cc/150?u=priya@email.com" },
      { name: "Arun", avatar: "https://i.pravatar.cc/150?u=arun@email.com" },
      { name: "Kumar", avatar: "https://i.pravatar.cc/150?u=kumar@email.com" }
    ]
  }
];
