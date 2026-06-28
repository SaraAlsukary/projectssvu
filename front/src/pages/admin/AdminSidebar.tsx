import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ShieldCheck, X, Users, UserCheck, GraduationCap,
    ClipboardList, MessageSquare, Megaphone, LogOut,
    Package, CreditCard, BookOpen // تم إضافة BookOpen للدورات
} from 'lucide-react';
import { useChat } from '../../context/ChatContext';
import type { TabType } from './AdminDashboard';

interface AdminSidebarProps {
    activeTab: TabType;
    setActiveTab: (tab: TabType) => void;
    isMobileMenuOpen: boolean;
    setIsMobileMenuOpen: (isOpen: boolean) => void;
    onLogout: () => void;
}

// 1. إنشاء Interface مخصص لعناصر القائمة
interface NavItemProps {
    icon: React.ReactNode;
    label: string;
    active: boolean;
    onClick: () => void;
    badge?: React.ReactNode; // لدعم الإشعارات مثل الرسائل
}

// 2. تحسين مكون NavItem ليدعم الإشعارات ويكون أكثر أناقة
const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick, badge }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group ${active
                ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20'
                : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
            }`}
    >
        <div className="flex items-center gap-3">
            <span className={`${active ? 'text-white' : 'text-slate-400 group-hover:text-blue-400'} transition-colors`}>
                {icon}
            </span>
            <span className="font-semibold text-sm">{label}</span>
        </div>
        {badge && <div>{badge}</div>}
    </button>
);

// مكون لعنوان المجموعات (Section Title) لتنظيم القائمة
const NavSectionTitle = ({ title }: { title: string }) => (
    <div className="px-4 pt-4 pb-2 text-[11px] font-black text-slate-500 uppercase tracking-wider">
        {title}
    </div>
);

const AdminSidebar: React.FC<AdminSidebarProps> = ({ activeTab, setActiveTab, isMobileMenuOpen, setIsMobileMenuOpen, onLogout }) => {
    const { unreadCount, setUnreadCount } = useChat();

    useEffect(() => {
        if (activeTab === 'chat') {
            setUnreadCount(0);
        }
    }, [activeTab, setUnreadCount]);

    const handleTabClick = (tab: TabType) => {
        setActiveTab(tab);
        setIsMobileMenuOpen(false);
    };

    return (
        <>
            {/* 3. إضافة Backdrop للجوال لإغلاق القائمة عند النقر خارجها */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="fixed inset-0 bg-slate-950/60 z-[60] lg:hidden backdrop-blur-sm"
                    />
                )}
            </AnimatePresence>

            <aside className={`fixed lg:relative inset-y-0 right-0 z-[70] w-72 bg-[#0f172a] text-slate-300 flex flex-col border-l border-slate-800 transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}`}>

                {/* الترويسة (اللوجو) */}
                <div className="h-20 px-6 flex items-center justify-between border-b border-slate-800/60 bg-slate-900/50">
                    <div className="flex items-center gap-3">
                        <div className="bg-gradient-to-br from-blue-500 to-blue-700 p-2.5 rounded-xl text-white shadow-lg shadow-blue-900/20">
                            <ShieldCheck size={22} strokeWidth={2.5} />
                        </div>
                        <span className="font-black text-lg text-white tracking-wide">لوحة الإدارة</span>
                    </div>
                    <button
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="lg:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* روابط القائمة */}
                <nav className="flex-1 p-3 space-y-1 overflow-y-auto custom-scrollbar">

                    {/* قسم المستخدمين */}
                    <NavSectionTitle title="المستخدمون" />
                    <NavItem icon={<UserCheck size={18} />} label="المعلمون" active={activeTab === 'instructors'} onClick={() => handleTabClick('instructors')} />
                    <NavItem icon={<Users size={18} />} label="طلبات المعلمين" active={activeTab === 'requests'} onClick={() => handleTabClick('requests')} />
                    <NavItem icon={<GraduationCap size={18} />} label="الطلاب" active={activeTab === 'students'} onClick={() => handleTabClick('students')} />
                    <NavItem icon={<CreditCard size={18} />} label="المشتركون" active={activeTab === 'subscriptions'} onClick={() => handleTabClick('subscriptions')} />

                    {/* قسم المحتوى والباقات */}
                    <NavSectionTitle title="المحتوى والباقات" />
                    <NavItem icon={<BookOpen size={18} />} label="إدارة الدورات" active={activeTab === 'courses'} onClick={() => handleTabClick('courses')} /> {/* أيقونة جديدة هنا */}
                    <NavItem icon={<Package size={18} />} label="إدارة الباقات" active={activeTab === 'plans'} onClick={() => handleTabClick('plans')} />
                    <NavItem icon={<ClipboardList size={18} />} label="طلبات المفاضلة" active={activeTab === 'mufadala'} onClick={() => handleTabClick('mufadala')} />

                    {/* قسم النظام والتواصل */}
                    <NavSectionTitle title="النظام والتواصل" />

                    {/* 4. استخدام NavItem بشكل نظيف للدردشة مع خاصية badge */}
                    <NavItem
                        icon={<MessageSquare size={18} />}
                        label="مركز الاستفسارات"
                        active={activeTab === 'chat'}
                        onClick={() => handleTabClick('chat')}
                        badge={
                            unreadCount > 0 && activeTab !== 'chat' && (
                                <motion.span
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="bg-red-500 text-white text-[11px] font-bold px-2 py-0.5 rounded-full shadow-sm"
                                >
                                    {unreadCount}
                                </motion.span>
                            )
                        }
                    />

                    <NavItem icon={<Megaphone size={18} />} label="الإعلانات العامة" active={activeTab === 'broadcast'} onClick={() => handleTabClick('broadcast')} />
                    <NavItem icon={<ShieldCheck size={18} />} label="مدراء النظام" active={activeTab === 'admins'} onClick={() => handleTabClick('admins')} />
                </nav>

                {/* زر تسجيل الخروج */}
                <div className="p-4 border-t border-slate-800/60 bg-slate-900/30">
                    <button
                        onClick={onLogout}
                        className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-500/10 font-bold text-sm transition-colors border border-transparent hover:border-red-500/20"
                    >
                        <LogOut size={18} />
                        <span>تسجيل الخروج</span>
                    </button>
                </div>
            </aside>
        </>
    );
};

export default AdminSidebar;