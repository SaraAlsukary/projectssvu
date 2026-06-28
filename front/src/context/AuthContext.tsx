// src/context/AuthContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';

interface AuthContextType {
    user: any;
    login: (userData: any, token: string) => void;
    clearAuth: () => void;
    isAuthenticated: boolean;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true)

    // تحميل بيانات المستخدم من التخزين المحلي عند تشغيل التطبيق أول مرة
    useEffect(() => {
        const checkAuth = () => {
            try {
                const storedUser = localStorage.getItem('user');
                if (storedUser) {
                    setUser(JSON.parse(storedUser));
                }
            } catch (error) {
                console.error("Error parsing stored user:", error);
                localStorage.removeItem('user'); // مسح البيانات التالفة إن وجدت
            } finally {
                // 2. لا نوقف التحميل إلا بعد انتهاء محاولة القراءة تماماً
                setIsLoading(false);
            }
        };

        checkAuth();
    }, []);

    const login = (userData: any, token: string) => {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData); // تحديث الحالة فوراً
    };

    const clearAuth = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);

    };

    return (
        <AuthContext.Provider value={{ user, login, clearAuth, isAuthenticated: !!user, isLoading }
        }>
            {/* 3. اختياري: يمكنك منع رندر الأبناء حتى ينتهي التحميل لضمان استقرار المسارات */}
            {!isLoading ? children : (
                <div className="flex h-screen items-center justify-center bg-[#F4F7F6]">
                    <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-blue-600"></div>
                </div>
            )}
        </AuthContext.Provider>
    );
};

// هوك مخصص ليسهل علينا استدعاء الـ Context في أي مكان
export const useAuthContext = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error("useAuthContext must be used within an AuthProvider");
    return context;
};