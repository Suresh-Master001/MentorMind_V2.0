// Auth default data
export const loginDefaultValues = {
  email: "suresh@company.com",
  password: "password123",
  employeeId: "EMP001",
  rememberMe: false
};

export const registerDefaultValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  agreeTerms: false
};

export const socialProviders = [
  { name: "Google", icon: "Chrome" },
  { name: "GitHub", icon: "Github" },
  { name: "Twitter", icon: "Twitter" }
];

// Initial users for the application (matching the team members)
export const initialUsers = [
  {
    id: 1,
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
    joinedAt: "2023-01-15"
  },
  {
    id: 2,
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
    joinedAt: "2023-03-20"
  },
  {
    id: 3,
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
    joinedAt: "2023-05-10"
  },
  {
    id: 4,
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
    joinedAt: "2023-07-01"
  },
  {
    id: 5,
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
    joinedAt: "2023-08-15"
  },
  {
    id: 6,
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
    joinedAt: "2023-09-01"
  },
  {
    id: 7,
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
    joinedAt: "2023-10-15"
  },
  {
    id: 8,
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
    joinedAt: "2023-11-01"
  },
  {
    id: 9,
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
    joinedAt: "2023-12-01"
  },
  {
    id: 10,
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
    joinedAt: "2024-01-15"
  }
];

// LocalStorage keys
export const STORAGE_KEYS = {
  USERS: 'promanage_users',
  CURRENT_USER: 'promanage_current_user',
  IS_AUTHENTICATED: 'promanage_is_authenticated'
};
