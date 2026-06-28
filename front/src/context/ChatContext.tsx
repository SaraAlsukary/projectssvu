import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuthContext } from '../context/AuthContext';
import api from '../api/axiosConfig';

interface ChatContextType {
    unreadCount: number;
    messages: any[];
    selectedStudent: any | null;
    setSelectedStudent: (student: any) => void;
    sendMessage: (message: string) => void;
    isSending: boolean;
    setUnreadCount: React.Dispatch<React.SetStateAction<number>>;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider = ({ children }: { children: React.ReactNode }) => {
    const { user } = useAuthContext();
    const [selectedStudent, setSelectedStudent] = useState<any>(null);
    const [unreadCount, setUnreadCount] = useState(0);
    const [messages, setMessages] = useState<any[]>([]);
    const [isSending, setIsSending] = useState(false);

    const isAdmin = user?.account_type === 'admin';

    // 1. جلب الرسائل بشكل نقي ومباشر (بدون تعقيدات المكتبة)
    const fetchMessages = useCallback(async () => {
        if (!user) return;
        if (isAdmin && !selectedStudent?.id) return;
        
        try {
            const url = isAdmin 
                ? `/admin/chat/messages/${selectedStudent.id}` 
                : `/chat/messages`;
            
            // إضافة وقت حالي لمنع الكاش نهائياً
            const res = await api.get(`${url}?t=${new Date().getTime()}`);
            
            setMessages(prev => {
                // منع اهتزاز الشاشة إذا لم يكن هناك رسائل جديدة
                if (JSON.stringify(prev) === JSON.stringify(res.data)) return prev;
                return res.data;
            });
        } catch (error) {
            console.error("Error fetching messages:", error);
        }
    }, [user, isAdmin, selectedStudent?.id]);

    // 2. التايم لوب الحقيقي (يشتغل كل 3 ثواني بدون توقف)
    useEffect(() => {
        fetchMessages(); // جلب فوري عند فتح الصفحة
        const timer = setInterval(() => {
            fetchMessages();
        }, 3000);
        return () => clearInterval(timer);
    }, [fetchMessages]);

    // 3. إرسال الرسالة (تحديث فوري)
    const sendMessage = async (message: string) => {
        if (!message.trim() || isSending) return;
        
        setIsSending(true);
        try {
            const url = isAdmin 
                ? `/admin/chat/reply/${selectedStudent.id}` 
                : `/chat/send`;
            
            await api.post(url, { message });
            await fetchMessages(); // تحديث فوري بعد نجاح الإرسال!
        } catch (error) {
            console.error("Error sending:", error);
        } finally {
            setIsSending(false);
        }
    };

    // 4. جلب عداد الإشعارات للآدمن
    useEffect(() => {
        if (!isAdmin || !user) return;
        
        const fetchCount = async () => {
            try {
                const res = await api.get('/admin/chat/unread-count');
                setUnreadCount(res.data.count);
            } catch (e) {}
        };
        
        fetchCount();
        const countTimer = setInterval(fetchCount, 5000);
        return () => clearInterval(countTimer);
    }, [isAdmin, user]);

    return (
        <ChatContext.Provider value={{
            unreadCount, messages, selectedStudent,
            setSelectedStudent, isSending, sendMessage, setUnreadCount
        }}>
            {children}
        </ChatContext.Provider>
    );
};

export const useChat = () => {
    const context = useContext(ChatContext);
    if (!context) throw new Error('useChat must be used within ChatProvider');
    return context;
};
