// src/pages/InstructorDashboard.tsx
import React, { useState } from 'react';
import { Menu, LogOut } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from '../hook/useAuth';
import { useAuthContext } from '../context/AuthContext';

// المكونات الفرعية (سنقوم بإنشائها تالياً)
import Sidebar from '../components/instructor/Sidebar';
import Overview from '../components/instructor/Overview';
import FileManagement from '../components/instructor/FileManagement';
import VideoManagement from '../components/instructor/VideoManagement';
import SecurePasswordChange from '../components/StudentDashboard/SecurePasswordChange';

const InstructorDashboard: React.FC = () => {
    const { user } = useAuthContext();
    const { logout } = useAuth();

    const [activeTab, setActiveTab] = useState('dashboard');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<any>(null); // يستخدم للملفات والفيديوهات

    const handleLogout = () => logout.mutate();

    // دالة لتغيير التبويب وتصفير حالة التعديل
    const changeTab = (tab: string) => {
        setActiveTab(tab);
        setEditingItem(null);
        setIsSidebarOpen(false);
    };

    return (
        <div className="flex h-screen bg-[#F4F7F6] text-gray-800 font-cairo overflow-hidden" dir="rtl">
            {/* القائمة الجانبية للشاشات الكبيرة */}
            <aside className="hidden md:flex w-[260px] bg-white border-l border-gray-200 flex-col flex-shrink-0 z-40 shadow-sm">
                <Sidebar activeTab={activeTab} changeTab={changeTab} user={user} />
            </aside>

            {/* القائمة الجانبية للشاشات الصغيرة */}
            <AnimatePresence>
                {isSidebarOpen && (
                    <>
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsSidebarOpen(false)} className="fixed inset-0 bg-black/50 z-[60] md:hidden" />
                        <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} className="fixed top-0 right-0 h-full w-[280px] bg-white z-[70] shadow-2xl md:hidden flex flex-col">
                            <Sidebar activeTab={activeTab} changeTab={changeTab} user={user} isMobile onClose={() => setIsSidebarOpen(false)} />
                        </motion.aside>
                    </>
                )}
            </AnimatePresence>

            {/* المحتوى الرئيسي */}
            <main className="flex-grow flex flex-col w-full overflow-hidden">
                <header className="bg-[#0047AB] text-white p-4 px-6 flex justify-between items-center shadow-md">
                    <div className="flex items-center gap-3">
                        <button onClick={() => setIsSidebarOpen(true)} className="md:hidden p-1 hover:bg-white/10 rounded-lg"><Menu size={24} /></button>
                        <h2 className="font-bold text-sm md:text-base whitespace-nowrap">مساحة عمل المعلم</h2>
                    </div>
                    <button onClick={handleLogout} className="flex items-center gap-2 bg-white/20 px-3 py-2 rounded-lg text-xs md:text-sm font-bold hover:bg-red-500 transition-all">
                        <LogOut size={16} /> <span className="hidden sm:inline">تسجيل الخروج</span>
                    </button>
                </header>

                <div className="p-4 md:p-10 overflow-y-auto flex-grow">
                    <AnimatePresence mode="wait">
                        {activeTab === 'dashboard' && <Overview key="overview" user={user} />}

                        {(activeTab === 'myFiles' || activeTab === 'uploadFile') && (
                            <FileManagement key="files" activeTab={activeTab} changeTab={changeTab} editingFile={editingItem} setEditingFile={setEditingItem} />
                        )}

                        {(activeTab === 'myVideos' || activeTab === 'uploadVideo') && (
                            <VideoManagement key="videos" activeTab={activeTab} changeTab={changeTab} editingVideo={editingItem} setEditingVideo={setEditingItem} />
                        )}
                        {(activeTab === 'settings' || activeTab === 'settings') && (

                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                                <h2 className="text-2xl font-black text-gray-800">تأمين الحساب</h2>
                                <SecurePasswordChange />
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </main>
        </div>
    );
};

export default InstructorDashboard;