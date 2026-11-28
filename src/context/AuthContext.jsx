
import {
    createContext,
    useContext,
    useEffect,
    useState,
  } from "react";
  
  const AuthContext = createContext(null);
  
  const API_URL =
    import.meta.env.VITE_API_URL || "http://localhost:5000/api";
  
  export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(
      () => localStorage.getItem("token")
    );
    const [loading, setLoading] = useState(true);
  
    // Verify existing session
    useEffect(() => {
      const verifyUser = async () => {
        if (!token) {
          setUser(null);
          localStorage.removeItem("user");
          setLoading(false);
          return;
        }
  
        try {
          const response = await fetch(`${API_URL}/auth/me`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
  
          if (!response.ok) {
            throw new Error("Session expired");
          }
  
          const result = await response.json();
  
          // Restore saved name along with verified user details
          const savedUser = JSON.parse(
            localStorage.getItem("user") || "{}"
          );
  
          const currentUser = {
            ...savedUser,
            ...result.data,
          };
  
          setUser(currentUser);
          localStorage.setItem(
            "user",
            JSON.stringify(currentUser)
          );
        } catch (error) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          setToken(null);
          setUser(null);
        } finally {
          setLoading(false);
        }
      };
  
      verifyUser();
    }, [token]);
  
    // Login
    const login = async (credentials) => {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(credentials),
      });
  
      const result = await response.json();
  
      if (!response.ok) {
        throw new Error(result.message || "Login failed");
      }
  
      const { token: newToken, user: loggedInUser } = result.data;
  
      localStorage.setItem("token", newToken);
      localStorage.setItem(
        "user",
        JSON.stringify(loggedInUser)
      );
  
      setUser(loggedInUser);
      setToken(newToken);
  
      return loggedInUser;
    };
  
    // Register
    const register = async (userData) => {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });
  
      const result = await response.json();
  
      if (!response.ok) {
        throw new Error(result.message || "Registration failed");
      }
  
      return result.data;
    };
  
    // Logout
    const logout = () => {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
  
      setUser(null);
      setToken(null);
    };
  
    return (
      <AuthContext.Provider
        value={{
          user,
          token,
          loading,
          isAuthenticated: !!user && !!token,
          login,
          register,
          logout,
        }}
      >
        {children}
      </AuthContext.Provider>
    );
  }
  
  export function useAuth() {
    const context = useContext(AuthContext);
  
    if (!context) {
      throw new Error("useAuth must be used inside AuthProvider");
    }
  
    return context;
  }
  