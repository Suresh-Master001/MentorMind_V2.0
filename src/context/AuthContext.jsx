import { createContext, useContext, useState, useEffect } from "react";
import { initialUsers, STORAGE_KEYS } from "../Datas/AuthData";

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

// Initialize users in localStorage - force reset to initialUsers
const initializeUsers = () => {
  // Always reset to initialUsers on app load to ensure data is fresh
  console.log("Initializing users with data:", initialUsers);
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(initialUsers));
  
  // Clear any stale auth data
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  localStorage.setItem(STORAGE_KEYS.IS_AUTHENTICATED, 'false');
  
  return initialUsers;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Initialize on mount
  useEffect(() => {
    const initializedUsers = initializeUsers();
    setUsers(initializedUsers);

    // Check for existing session
    const storedUser = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    const isAuth = localStorage.getItem(STORAGE_KEYS.IS_AUTHENTICATED) === 'true';
    
    if (storedUser && isAuth) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
    
    setLoading(false);
  }, []);

  const login = (email, password, employeeId) => {
    // Get fresh users from localStorage
    const storedUsers = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
    
    console.log("Stored users:", storedUsers);
    console.log("Login attempt - Email:", email, "Password:", password, "EmployeeID:", employeeId);
    
    // Find user by email, password and employeeId
    const foundUser = storedUsers.find(
      u => u.email.toLowerCase() === email.toLowerCase() && u.password === password && u.employeeId === employeeId
    );

    if (foundUser) {
      console.log("User found:", foundUser);
      // Create user object without password
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      setIsAuthenticated(true);
      
      // Persist to localStorage
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(userWithoutPassword));
      localStorage.setItem(STORAGE_KEYS.IS_AUTHENTICATED, 'true');
      
      return { success: true, user: userWithoutPassword };
    }
    
    console.log("No user found with those credentials");
    return { success: false, error: "Invalid credentials" };
  };

  const register = (userData) => {
    const storedUsers = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
    
    // Check if email already exists
    const existingUser = storedUsers.find(
      u => u.email.toLowerCase() === userData.email.toLowerCase()
    );

    if (existingUser) {
      return { success: false, error: "Email already registered" };
    }

    // Create new user
    const newUser = {
      id: Date.now(),
      ...userData,
      avatar: `https://i.pravatar.cc/150?u=${userData.email}`,
      joinedAt: new Date().toISOString().split('T')[0]
    };

    // Add to users array
    const updatedUsers = [...storedUsers, newUser];
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(updatedUsers));
    setUsers(updatedUsers);

    return { success: true, user: newUser };
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    localStorage.setItem(STORAGE_KEYS.IS_AUTHENTICATED, 'false');
  };

  const getAllUsers = () => {
    return users.map(({ password, ...userWithoutPassword }) => userWithoutPassword);
  };

  const value = {
    user,
    isAuthenticated,
    loading,
    login,
    register,
    logout,
    getAllUsers,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
