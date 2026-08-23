import React, { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { type UserRole } from '../data/users';

interface AuthUser {
  id: string;
  name: string;
  role: UserRole;
  isGuest: boolean;
}

interface AppContextType {
  user: AuthUser | null;
  currentRole: UserRole;
  isAuthenticated: boolean;
  isGuest: boolean;
  favourites: string[];
  login: (role: UserRole) => void;
  loginAsGuest: () => void;
  logout: () => void;
  switchRole: (role: UserRole) => void;
  toggleFavourite: (propertyId: string) => void;
  isFavourite: (propertyId: string) => boolean;
  showToast: (message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  toast: { message: string; type: string; visible: boolean };
}

const demoUsers: Record<UserRole, AuthUser> = {
  tenant: { id: 'akshat', name: 'Akshat Mishra', role: 'tenant', isGuest: false },
  proprietor: { id: 'anushka', name: 'Anushka Sharma', role: 'proprietor', isGuest: false },
  agent: { id: 'monalisha', name: 'Monalisha Das', role: 'agent', isGuest: false },
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const stored = localStorage.getItem('propscore_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [currentRole, setCurrentRole] = useState<UserRole>(() => {
    const stored = localStorage.getItem('propscore_role');
    return (stored as UserRole) || 'tenant';
  });
  const [favourites, setFavourites] = useState<string[]>(() => {
    const stored = localStorage.getItem('propscore_favourites');
    return stored ? JSON.parse(stored) : [];
  });
  const [toast, setToast] = useState({ message: '', type: 'success', visible: false });

  const login = useCallback((role: UserRole) => {
    const u = demoUsers[role];
    setUser(u);
    setCurrentRole(role);
    localStorage.setItem('propscore_user', JSON.stringify(u));
    localStorage.setItem('propscore_role', role);
  }, []);

  const loginAsGuest = useCallback(() => {
    const guest: AuthUser = { id: 'guest', name: 'Guest', role: 'tenant', isGuest: true };
    setUser(guest);
    setCurrentRole('tenant');
    localStorage.setItem('propscore_user', JSON.stringify(guest));
    localStorage.setItem('propscore_role', 'tenant');
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('propscore_user');
    localStorage.removeItem('propscore_role');
  }, []);

  const switchRole = useCallback((role: UserRole) => {
    const u = demoUsers[role];
    setUser(u);
    setCurrentRole(role);
    localStorage.setItem('propscore_user', JSON.stringify(u));
    localStorage.setItem('propscore_role', role);
  }, []);

  const toggleFavourite = useCallback((propertyId: string) => {
    setFavourites(prev => {
      const next = prev.includes(propertyId)
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId];
      localStorage.setItem('propscore_favourites', JSON.stringify(next));
      return next;
    });
  }, []);

  const isFavourite = useCallback((propertyId: string) => favourites.includes(propertyId), [favourites]);

  const showToast = useCallback((message: string, type: string = 'success') => {
    setToast({ message, type, visible: true });
    setTimeout(() => setToast(prev => ({ ...prev, visible: false })), 3000);
  }, []);

  return (
    <AppContext.Provider value={{
      user,
      currentRole,
      isAuthenticated: !!user && !user.isGuest,
      isGuest: user?.isGuest || false,
      favourites,
      login,
      loginAsGuest,
      logout,
      switchRole,
      toggleFavourite,
      isFavourite,
      showToast,
      toast,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
