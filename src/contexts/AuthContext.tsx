import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Order, Address, PaymentMethod } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from './ToastContext';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  orders: Order[];
  addresses: Address[];
  paymentMethods: PaymentMethod[];
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: Partial<User> & { password: string }) => Promise<boolean>;
  logout: () => void;
  updateProfile: (userData: Partial<User>) => void;
  addOrder: (order: Order) => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  updateAddress: (id: string, address: Partial<Address>) => void;
  deleteAddress: (id: string) => void;
  addPaymentMethod: (method: Omit<PaymentMethod, 'id'>) => void;
  updatePaymentMethod: (id: string, method: Partial<PaymentMethod>) => void;
  deletePaymentMethod: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useLocalStorage<User | null>('user', null);
  const [orders, setOrders] = useLocalStorage<Order[]>('orders', []);
  const [addresses, setAddresses] = useLocalStorage<Address[]>('addresses', []);
  const [paymentMethods, setPaymentMethods] = useLocalStorage<PaymentMethod[]>('paymentMethods', []);
  const { addToast } = useToast();

  const isAuthenticated = !!user;

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock authentication - in real app, this would validate against backend
    if (email && password.length >= 6) {
      const mockUser: User = {
        id: '1',
        email,
        firstName: 'John',
        lastName: 'Doe',
        phone: '+1 (555) 123-4567',
        createdAt: new Date().toISOString()
      };
      setUser(mockUser);
      
      // Show login success toast
      addToast({
        type: 'success',
        title: 'Welcome back!',
        message: `Successfully logged in as ${mockUser.firstName} ${mockUser.lastName}`,
        duration: 5000
      });
      
      return true;
    }
    
    // Show login error toast
    addToast({
      type: 'error',
      title: 'Login Failed',
      message: 'Invalid email or password. Please try again.',
      duration: 5000
    });
    
    return false;
  };

  const register = async (userData: Partial<User> & { password: string }): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (userData.email && userData.password.length >= 6) {
      const newUser: User = {
        id: Date.now().toString(),
        email: userData.email,
        firstName: userData.firstName || '',
        lastName: userData.lastName || '',
        phone: userData.phone,
        createdAt: new Date().toISOString()
      };
      setUser(newUser);
      
      // Show registration success toast
      addToast({
        type: 'success',
        title: 'Account Created!',
        message: `Welcome to EliteStore, ${newUser.firstName}! Your account has been created successfully.`,
        duration: 6000
      });
      
      return true;
    }
    
    // Show registration error toast
    addToast({
      type: 'error',
      title: 'Registration Failed',
      message: 'Please check your information and try again.',
      duration: 5000
    });
    
    return false;
  };

  const logout = () => {
    const userName = user?.firstName;
    setUser(null);
    
    // Show logout toast
    if (userName) {
      addToast({
        type: 'info',
        title: 'Logged Out',
        message: `Goodbye ${userName}! You have been successfully logged out.`,
        duration: 4000
      });
    }
  };

  const updateProfile = (userData: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...userData });
    }
  };

  const addOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
  };

  const addAddress = (address: Omit<Address, 'id'>) => {
    const newAddress: Address = {
      ...address,
      id: Date.now().toString()
    };
    setAddresses(prev => [...prev, newAddress]);
  };

  const updateAddress = (id: string, addressUpdate: Partial<Address>) => {
    setAddresses(prev => prev.map(addr => 
      addr.id === id ? { ...addr, ...addressUpdate } : addr
    ));
  };

  const deleteAddress = (id: string) => {
    setAddresses(prev => prev.filter(addr => addr.id !== id));
  };

  const addPaymentMethod = (method: Omit<PaymentMethod, 'id'>) => {
    const newMethod: PaymentMethod = {
      ...method,
      id: Date.now().toString()
    };
    setPaymentMethods(prev => [...prev, newMethod]);
  };

  const updatePaymentMethod = (id: string, methodUpdate: Partial<PaymentMethod>) => {
    setPaymentMethods(prev => prev.map(method => 
      method.id === id ? { ...method, ...methodUpdate } : method
    ));
  };

  const deletePaymentMethod = (id: string) => {
    setPaymentMethods(prev => prev.filter(method => method.id !== id));
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      orders,
      addresses,
      paymentMethods,
      login,
      register,
      logout,
      updateProfile,
      addOrder,
      addAddress,
      updateAddress,
      deleteAddress,
      addPaymentMethod,
      updatePaymentMethod,
      deletePaymentMethod
    }}>
      {children}
    </AuthContext.Provider>
  );
};