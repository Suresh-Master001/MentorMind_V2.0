// Sample projects data
export const projects = [
  {
    _id: 1,
    title: "Website Redesign",
    description: "A complete overhaul of the corporate website to improve user engagement and align with new branding guidelines.",
    status: "On Track",
    progress: 75,
    dueDate: "2024-03-15",
    createdAt: "2024-01-01",
    team: [
      { name: "Suresh Kumar", employeeId: "EMP001", avatar: "https://i.pravatar.cc/150?u=suresh@email.com" },
      { name: "Arun Raj", employeeId: "EMP002", avatar: "https://i.pravatar.cc/150?u=arun@email.com" },
      { name: "Priya Sharma", employeeId: "EMP003", avatar: "https://i.pravatar.cc/150?u=priya@email.com" }
    ],
    tasks: { total: 45, completed: 28, pending: 17 }
  },
  {
    _id: 2,
    title: "Mobile App Development",
    description: "Native mobile application for iOS and Android with cross-platform compatibility.",
    status: "At Risk",
    progress: 40,
    dueDate: "2024-04-20",
    createdAt: "2024-01-15",
    team: [
      { name: "Kumar Santhosh", employeeId: "EMP004", avatar: "https://i.pravatar.cc/150?u=kumar@email.com" },
      { name: "Arun Raj", employeeId: "EMP002", avatar: "https://i.pravatar.cc/150?u=arun@email.com" },
      { name: "Divya Nair", employeeId: "EMP007", avatar: "https://i.pravatar.cc/150?u=divya@email.com" }
    ],
    tasks: { total: 62, completed: 24, pending: 38 }
  },
  {
    _id: 3,
    title: "API Integration",
    description: "Third-party API integration for payment gateway and analytics dashboard.",
    status: "Completed",
    progress: 100,
    dueDate: "2024-02-01",
    createdAt: "2023-12-01",
    team: [
      { name: "Priya Sharma", employeeId: "EMP003", avatar: "https://i.pravatar.cc/150?u=priya@email.com" },
      { name: "Raghav Menon", employeeId: "EMP008", avatar: "https://i.pravatar.cc/150?u=raghav@email.com" }
    ],
    tasks: { total: 28, completed: 28, pending: 0 }
  },
  {
    _id: 4,
    title: "Brand Identity Update",
    description: "Complete refresh of brand identity including logo, color palette, and typography.",
    status: "On Track",
    progress: 60,
    dueDate: "2024-03-30",
    createdAt: "2024-01-20",
    team: [
      { name: "Suresh Kumar", employeeId: "EMP001", avatar: "https://i.pravatar.cc/150?u=suresh@email.com" },
      { name: "Priya Sharma", employeeId: "EMP003", avatar: "https://i.pravatar.cc/150?u=priya@email.com" },
      { name: "Kavitha Iyer", employeeId: "EMP009", avatar: "https://i.pravatar.cc/150?u=kavitha@email.com" }
    ],
    tasks: { total: 35, completed: 21, pending: 14 }
  },
  {
    _id: 5,
    title: "Cloud Migration",
    description: "Migration of on-premise infrastructure to cloud-based solutions.",
    status: "Delayed",
    progress: 25,
    dueDate: "2024-05-01",
    createdAt: "2024-02-01",
    team: [
      { name: "Arun Raj", employeeId: "EMP002", avatar: "https://i.pravatar.cc/150?u=arun@email.com" },
      { name: "Kumar Santhosh", employeeId: "EMP004", avatar: "https://i.pravatar.cc/150?u=kumar@email.com" },
{ name: "Anitha Devi", employeeId: "EMP005", avatar: "https://i.pravatar.cc/150?u=anitha@email.com" },
      { name: "Mohan Lal", employeeId: "EMP010", avatar: "https://i.pravatar.cc/150?u=mohan@email.com" }
    ],
    tasks: { total: 85, completed: 21, pending: 64 }
  }
];
