// WHY: createContext creates the global store
// useContext lets components read from it
// useState stores the user and token
import { createContext, useContext, useState } from "react";

// WHY: we create the context object — this is the "notice board"
const AuthContext = createContext();

// WHY: AuthProvider wraps the whole app so every component can access auth state
export const AuthProvider = ({ children }) => {
  // WHY: user stores logged in user info, token stores the JWT
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);

  // WHY: called after successful login or register
  // saves token to localStorage so it persists after page refresh
  const login = (userData, userToken) => {
    setUser(userData);
    setToken(userToken);
    localStorage.setItem("token", userToken);
  };

  // WHY: clears everything on logout
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
  };

  return (
    // WHY: we pass user, token, login, logout so any component can use them
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// WHY: custom hook so components don't need to import both useContext and AuthContext
// they just call useAuth() instead
export const useAuth = () => useContext(AuthContext);
