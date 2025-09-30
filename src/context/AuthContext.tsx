import React, { createContext, useState, ReactNode, useContext, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type User = {
  email: string;
  role: "finder" | "claimant";
};

type AuthContextType = {
  user: User | null;
  signUp: (email: string, password: string, role: "finder" | "claimant") => void;
  login: (email: string, password: string, rememberMe?: boolean) => boolean;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [fakeUsers, setFakeUsers] = useState<
    { email: string; password: string; role: "finder" | "claimant" }[]
  >([]);

  // 🔹 Load stored user on app start
    useEffect(() => {
    const loadData = async () => {
        const storedUsers = await AsyncStorage.getItem("fakeUsers");
        const storedUser = await AsyncStorage.getItem("user");

        if (storedUsers) setFakeUsers(JSON.parse(storedUsers));
        if (storedUser) setUser(JSON.parse(storedUser));
    };
    loadData();
    }, []);

  const signUp = async (email: string, password: string, role: "finder" | "claimant") => {
    const newUser = { email, password, role };
    const updatedUsers = [...fakeUsers, newUser];
    setFakeUsers(updatedUsers);
    setUser({ email, role });

    await AsyncStorage.setItem("fakeUsers", JSON.stringify(updatedUsers));
    await AsyncStorage.setItem("user", JSON.stringify({ email, role })); // auto-login after sign-up
 };

  const login = (email: string, password: string, rememberMe = false) => {
    const found = fakeUsers.find((u) => u.email === email && u.password === password);
    if (found) {
      const loggedInUser = { email: found.email, role: found.role };
      setUser(loggedInUser);

      // 🔹 Store user if Remember Me is checked
      if (rememberMe) {
        AsyncStorage.setItem("user", JSON.stringify(loggedInUser));
      }
      return true;
    }
    return false;
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, signUp, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
