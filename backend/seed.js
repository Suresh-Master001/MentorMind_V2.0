import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Project from './models/Project.js';
import Task from './models/Task.js';

dotenv.config();

const users = [
  {
    name: "Suresh Kumar",
    email: "suresh@company.com",
    password: "password123",
    employeeId: "EMP001",
    role: "Project Manager",
    isAdmin: true,
    phone: "+91 98765 43210",
    company: "ProManage Inc.",
    avatar: "https://i.pravatar.cc/150?u=suresh@email.com",
    location: "Chennai, India",
    joinedAt: new Date("2023-01-15")
  },
  {
    name: "Arun Raj",
    email: "arun@company.com",
    password: "password123",
    employeeId: "EMP002",
    role: "Senior Developer",
    isAdmin: false,
    phone: "+91 98765 43211",
    company: "ProManage Inc.",
    avatar: "https://i.pravatar.cc/150?u=arun@email.com",
    location: "Bangalore, India",
    joinedAt: new Date("2023-03-20")
  },
  {
    name: "Priya Sharma",
    email: "priya@company.com",
    password: "password123",
    employeeId: "EMP003",
    role: "UI/UX Designer",
    isAdmin: false,
    phone: "+91 98765 43212",
    company: "ProManage Inc.",
    avatar: "https://i.pravatar.cc/150?u=priya@email.com",
    location: "Mumbai, India",
    joinedAt: new Date("2023-05-10")
  },
  {
    name: "Kumar Santhosh",
    email: "kumar@company.com",
    password: "password123",
    employeeId: "EMP004",
    role: "Backend Developer",
    isAdmin: false,
    phone: "+91 98765 43213",
    company: "ProManage Inc.",
    avatar: "https://i.pravatar.cc/150?u=kumar@email.com",
    location: "Hyderabad, India",
    joinedAt: new Date("2023-07-01")
  },
  {
    name: "Anitha Devi",
    email: "anitha@company.com",
    password: "password123",
    employeeId: "EMP005",
    role: "DevOps Engineer",
    isAdmin: false,
    phone: "+91 98765 43214",
    company: "ProManage Inc.",
    avatar: "https://i.pravatar.cc/150?u=anitha@email.com",
    location: "Pune, India",
    joinedAt: new Date("2023-08-15")
  },
  {
    name: "Vijay Raghavan",
    email: "vijay@company.com",
    password: "password123",
    employeeId: "EMP006",
    role: "QA Engineer",
    isAdmin: false,
    phone: "+91 98765 43215",
    company: "ProManage Inc.",
    avatar: "https://i.pravatar.cc/150?u=vijay@email.com",
    location: "Delhi, India",
    joinedAt: new Date("2023-09-01")
  },
  {
    name: "Divya Nair",
    email: "divya@company.com",
    password: "password123",
    employeeId: "EMP007",
    role: "Frontend Developer",
    isAdmin: false,
    phone: "+91 98765 43216",
    company: "ProManage Inc.",
    avatar: "https://i.pravatar.cc/150?u=divya@email.com",
    location: "Kochi, India",
    joinedAt: new Date("2023-10-15")
  },
  {
    name: "Raghav Menon",
    email: "raghav@company.com",
    password: "password123",
    employeeId: "EMP008",
    role: "Data Analyst",
    isAdmin: false,
    phone: "+91 98765 43217",
    company: "ProManage Inc.",
    avatar: "https://i.pravatar.cc/150?u=raghav@email.com",
    location: "Chennai, India",
    joinedAt: new Date("2023-11-01")
  },
  {
    name: "Kavitha Iyer",
    email: "kavitha@company.com",
    password: "password123",
    employeeId: "EMP009",
    role: "Product Owner",
    isAdmin: false,
    phone: "+91 98765 43218",
    company: "ProManage Inc.",
    avatar: "https://i.pravatar.cc/150?u=kavitha@email.com",
    location: "Mumbai, India",
    joinedAt: new Date("2023-12-01")
  },
  {
    name: "Mohan Lal",
    email: "mohan@company.com",
    password: "password123",
    employeeId: "EMP010",
    role: "Security Engineer",
    isAdmin: false,
    phone: "+91 98765 43219",
    company: "ProManage Inc.",
    avatar: "https://i.pravatar.cc/150?u=mohan@email.com",
    location: "Bangalore, India",
    joinedAt: new Date("2024-01-15")
  }
];

const projects = [
  {
    title: "Website Redesign",
    description: "A complete overhaul of the corporate website to improve user engagement and align with new branding guidelines.",
    status: "On Track",
    progress: 75,
    dueDate: new Date("2024-03-15"),
    createdAt: new Date("2024-01-01")
  },
  {
    title: "Mobile App Development",
    description: "Native mobile application for iOS and Android with cross-platform compatibility.",
    status: "At Risk",
    progress: 40,
    dueDate: new Date("2024-04-20"),
    createdAt: new Date("2024-01-15")
  },
  {
    title: "API Integration",
    description: "Third-party API integration for payment gateway and analytics dashboard.",
    status: "Completed",
    progress: 100,
    dueDate: new Date("2024-02-01"),
    createdAt: new Date("2023-12-01")
  },
  {
    title: "Brand Identity Update",
    description: "Complete refresh of brand identity including logo, color palette, and typography.",
    status: "On Track",
    progress: 60,
    dueDate: new Date("2024-03-30"),
    createdAt: new Date("2024-01-20")
  },
  {
    title: "Cloud Migration",
    description: "Migration of on-premise infrastructure to cloud-based solutions.",
    status: "Delayed",
    progress: 25,
    dueDate: new Date("2024-05-01"),
    createdAt: new Date("2024-02-01")
  }
];

const tasks = [
  {
    title: 'Design homepage layout',
    description: 'Create wireframes and mockups for the new homepage design with modern UI/UX principles.',
    status: 'todo',
    priority: 'high',
    dueDate: new Date(2024, 5, 20),
    tags: ['design', 'ui'],
    comments: 3,
    attachments: 2
  },
  {
    title: 'Develop user authentication',
    description: 'Implement login and registration functionality with OAuth support.',
    status: 'in_progress',
    priority: 'high',
    dueDate: new Date(2024, 5, 25),
    tags: ['backend', 'security'],
    comments: 5,
    attachments: 1
  },
  {
    title: 'Create API documentation',
    description: 'Document all API endpoints for the development team with examples.',
    status: 'review',
    priority: 'medium',
    dueDate: new Date(2024, 5, 18),
    tags: ['documentation'],
    comments: 1,
    attachments: 4
  },
  {
    title: 'Review branding guidelines',
    description: 'Go over the new branding guidelines from the design team.',
    status: 'done',
    priority: 'low',
    dueDate: new Date(2024, 5, 10),
    tags: ['design', 'branding'],
    comments: 0,
    attachments: 0
  },
  {
    title: 'Optimize database queries',
    description: 'Improve performance of existing database queries.',
    status: 'todo',
    priority: 'medium',
    dueDate: new Date(2024, 5, 28),
    tags: ['backend', 'performance'],
    comments: 2,
    attachments: 0
  },
  {
    title: 'Setup cloud infrastructure',
    description: 'Configure AWS cloud environment for the new project.',
    status: 'in_progress',
    priority: 'high',
    dueDate: new Date(2024, 5, 22),
    tags: ['devops', 'cloud'],
    comments: 2,
    attachments: 1
  },
  {
    title: 'Write unit tests',
    description: 'Write comprehensive unit tests for the authentication module.',
    status: 'todo',
    priority: 'medium',
    dueDate: new Date(2024, 5, 30),
    tags: ['testing', 'backend'],
    comments: 0,
    attachments: 0
  },
  {
    title: 'Build React component library',
    description: 'Create reusable React components for the design system.',
    status: 'in_progress',
    priority: 'high',
    dueDate: new Date(2024, 5, 26),
    tags: ['frontend', 'react'],
    comments: 4,
    attachments: 2
  },
  {
    title: 'Analyze user analytics data',
    description: 'Process and visualize user behavior analytics.',
    status: 'review',
    priority: 'medium',
    dueDate: new Date(2024, 5, 24),
    tags: ['analytics', 'data'],
    comments: 1,
    attachments: 3
  },
  {
    title: 'Security audit',
    description: 'Perform security audit on the application.',
    status: 'todo',
    priority: 'high',
    dueDate: new Date(2024, 6, 1),
    tags: ['security', 'audit'],
    comments: 0,
    attachments: 0
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Project.deleteMany({});
    await Task.deleteMany({});
    console.log('Cleared existing data');

    // Create users
    const createdUsers = await User.insertMany(users);
    console.log(`Created ${createdUsers.length} users`);

    // Create projects with team members
    const projectData = [
      {
        ...projects[0],
        owner: createdUsers[0]._id,
        team: [createdUsers[0]._id, createdUsers[1]._id, createdUsers[2]._id]
      },
      {
        ...projects[1],
        owner: createdUsers[3]._id,
        team: [createdUsers[3]._id, createdUsers[1]._id, createdUsers[6]._id]
      },
      {
        ...projects[2],
        owner: createdUsers[2]._id,
        team: [createdUsers[2]._id, createdUsers[7]._id]
      },
      {
        ...projects[3],
        owner: createdUsers[0]._id,
        team: [createdUsers[0]._id, createdUsers[2]._id, createdUsers[8]._id]
      },
      {
        ...projects[4],
        owner: createdUsers[1]._id,
        team: [createdUsers[1]._id, createdUsers[3]._id, createdUsers[4]._id, createdUsers[9]._id]
      }
    ];

    const createdProjects = await Project.insertMany(projectData);
    console.log(`Created ${createdProjects.length} projects`);

    // Create tasks with assignees
    const taskData = tasks.map((task, index) => ({
      ...task,
      project: createdProjects[index % createdProjects.length]._id,
      assignees: [createdUsers[index % createdUsers.length]._id],
      createdBy: createdUsers[0]._id
    }));

    await Task.insertMany(taskData);
    console.log(`Created ${tasks.length} tasks`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
