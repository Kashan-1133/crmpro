
'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import usersData from '@/lib/users.json';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'influencer' | 'agency';
  avatarId: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: 'influencer' | 'agency') => { success: boolean; message: string; user?: User };
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
        console.error("Failed to parse user from localStorage", error)
        localStorage.removeItem('user');
    }
    setLoading(false);
  }, []);

  const login = (email: string, password: string, role: 'influencer' | 'agency') => {
    const userToLogin = usersData.users.find(
      (u) => u.email === email && u.password === password && u.role === role
    );

    if (userToLogin) {
      const userData = {
        id: userToLogin.id,
        name: userToLogin.name,
        email: userToLogin.email,
        role: userToLogin.role as 'influencer' | 'agency',
        avatarId: userToLogin.avatarId,
      };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return { success: true, message: 'Login successful', user: userData };
    } else {
      return { success: false, message: 'Invalid credentials for the selected role.' };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
