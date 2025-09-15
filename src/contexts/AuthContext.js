import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useContext, useState, useEffect } from 'react';
const AuthContext = createContext(undefined);
const STORAGE_KEY = 'currentUser';
const mockUsers = [
    {
        id: '1',
        name: 'Admin User',
        email: 'admin@shop.com',
        password: 'admin123',
        role: 'admin',
        avatar: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=150'
    },
    {
        id: '2',
        name: 'John Doe',
        email: 'john@example.com',
        password: 'user123',
        role: 'client',
        avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
        phone: '+235 65 97 18 63',
        address: '123 Main St, City, State'
    }
];
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    useEffect(() => {
        try {
            const savedUser = localStorage.getItem(STORAGE_KEY);
            if (savedUser) {
                setUser(JSON.parse(savedUser));
            }
        }
        catch (error) {
            console.error('Error loading user from localStorage:', error);
            localStorage.removeItem(STORAGE_KEY);
        }
    }, []);
    const login = async (email, password) => {
        const foundUser = mockUsers.find(u => u.email === email && u.password === password);
        if (foundUser) {
            const { password: _, ...userWithoutPassword } = foundUser;
            setUser(userWithoutPassword);
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(userWithoutPassword));
            }
            catch (error) {
                console.error('Error saving user to localStorage:', error);
            }
            return true;
        }
        return false;
    };
    const logout = () => {
        setUser(null);
        try {
            localStorage.removeItem(STORAGE_KEY);
        }
        catch (error) {
            console.error('Error removing user from localStorage:', error);
        }
    };
    const register = async (userData) => {
        // Validation basique de l'email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(userData.email)) {
            return false;
        }
        const existingUser = mockUsers.find(u => u.email === userData.email);
        if (existingUser)
            return false;
        const newUser = {
            ...userData,
            id: Date.now().toString()
        };
        mockUsers.push(newUser);
        const { password: _, ...userWithoutPassword } = newUser;
        setUser(userWithoutPassword);
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(userWithoutPassword));
        }
        catch (error) {
            console.error('Error saving new user to localStorage:', error);
        }
        return true;
    };
    return (_jsx(AuthContext.Provider, { value: {
            user,
            login,
            logout,
            register,
            isAdmin: user?.role === 'admin'
        }, children: children }));
}
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
