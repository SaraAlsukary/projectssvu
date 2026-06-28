import { useState } from 'react';
import { Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../hook/useAuth';

// استيراد المكونات الفرعية
import AdminSidebar from './AdminSidebar';
import RejectModal from './RejectModal';
import RequestsTab from './tabs/RequestsTab';
import InstructorsTab from './tabs/InstructorsTab';
import StudentsTab from './tabs/StudentsTab';
import AdminsTab from './tabs/AdminsTab';
import MufadalaTab from './tabs/MufadalaTab';
import BroadcastTab from './tabs/BroadcastTab';
import { AdminChatPanel } from '../../components/ui/AdminChatPanel';
import PlansTab from './tabs/PlansTab';
import SubscriptionsTab from './tabs/SubscriptionsTab';
import CoursesTab from './tabs/CourseTab';

export type RejectTargetType = 'instructor' | 'student' | 'accepted_instructor' | 'mufadala';
export type TabType = 'requests' | 'broadcast' | 'plans' | 'subscriptions' | 'chat' | 'instructors' | 'students' | 'admins' | 'mufadala' | 'courses';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState<TabType>('requests');
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // حالة الـ Modal للرفض والحظر
    const [rejectModalState, setRejectModalState] = useState({
        isOpen: false,
        targetId: null as number | null,
        targetType: 'instructor' as RejectTargetType,
    });

    const { logout } = useAuth();

    const openRejectModal = (targetId: number, targetType: RejectTargetType) => {
        setRejectModalState({ isOpen: true, targetId, targetType });
    };

    const closeRejectModal = () => {
        setRejectModalState({ ...rejectModalState, isOpen: false, targetId: null });
    };

    const getPageTitle = () => {
        switch (activeTab) {
            case 'requests': return 'مراجعة طلبات الانضمام';
            case 'instructors': return 'قائمة المعلمين';
            case 'students': return 'قائمة الطلاب';
            case 'admins': return 'قائمة الأدمنز';
            case 'chat': return 'محادثات الطلاب';
            case 'broadcast': return 'إدارة البث المباشر (الإعلانات)';
            case 'mufadala': return 'إدارة طلبات المفاضلة';
            case 'plans': return 'إدارة الباقات';
            case 'courses': return 'إدارة الدورات';
            case 'subscriptions': return 'المشتركون والاشتراكات';
            default: return 'لوحة الإدارة';
        }
    };

    return (
        // 1. استخدام h-[100dvh] لدعم الجوالات، و overflow-hidden لمنع التمرير الخارجي
        <div className=" admin flex h-screen  w-full bg-slate-50 overflow-hidden" dir="rtl">
                    <style>{`
                html,
                body,
                #root {
                    margin: 0;
                    padding: 0;
                    height: 100%;
                    min-height: 100dvh;
                    overflow: hidden; /* يمنع التمرير الخارجي بالكامل */
                    background-color: #F8FAFC; /* نفس لون خلفية الداشبورد */
                }
            `}</style>
            {/* خلفية القائمة الجانبية في الجوال */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] lg:hidden"
                    />
                )}
            </AnimatePresence>

            <RejectModal
                isOpen={rejectModalState.isOpen}
                targetId={rejectModalState.targetId}
                targetType={rejectModalState.targetType}
                onClose={closeRejectModal}
            />

            <AdminSidebar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                isMobileMenuOpen={isMobileMenuOpen}
                setIsMobileMenuOpen={setIsMobileMenuOpen}
                onLogout={() => logout.mutate(undefined as any)}
            />

            {/* 2. حاوية المحتوى الرئيسي: تأخذ المساحة المتبقية وتمنع التمرير في ذاتها */}
            <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden relative">

                {/* 3. الهيدر الخاص بالجوال: أضفنا flex-shrink-0 لضمان عدم ضغطه */}
                <header className="lg:hidden bg-white border-b border-slate-200 p-4 flex justify-between items-center z-50 flex-shrink-0 shadow-sm">
                    <button onClick={() => setIsMobileMenuOpen(true)} className="text-slate-600 hover:text-blue-600 transition-colors p-1 -m-1">
                        <Menu size={26} />
                    </button>
                    <span className="font-bold text-slate-800 text-lg">لوحة الإدارة</span>
                    <div className="w-6" /> {/* عنصر فارغ لضبط التوازن (Centering) */}
                </header>

                {/* 4. منطقة التمرير الفعلية: هنا يحدث الـ Scrolling */}
                <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 custom-scrollbar scroll-smooth">

                    {/* 5. إزالة h-full واستبدالها بـ pb-12 لإعطاء مساحة تنفس في أسفل الصفحة */}
                    <div className="max-w-7xl mx-auto pb-12">
                        <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <h1 className="text-2xl md:text-3xl font-black text-slate-800 tracking-tight">
                                {getPageTitle()}
                            </h1>
                        </header>

                        {/* منطقة عرض التبويبات */}
                        <div className="bg-transparent rounded-2xl">
                            <AnimatePresence mode="wait">
                                {activeTab === 'requests' && <RequestsTab key="requests" openRejectModal={openRejectModal} />}
                                {activeTab === 'instructors' && <InstructorsTab key="instructors" openRejectModal={openRejectModal} />}
                                {activeTab === 'students' && <StudentsTab key="students" openRejectModal={openRejectModal} />}
                                {activeTab === 'admins' && <AdminsTab key="admins" />}
                                {activeTab === 'mufadala' && <MufadalaTab key="mufadala" openRejectModal={openRejectModal} />}
                                {activeTab === 'chat' && <AdminChatPanel key="chat" />}
                                {activeTab === 'broadcast' && <BroadcastTab key="broadcast" />}
                                {activeTab === 'plans' && <PlansTab key="plans" />}
                                {activeTab === 'subscriptions' && <SubscriptionsTab key="subscriptions" />}
                                {activeTab === 'courses' && <CoursesTab key="courses" />}
                            </AnimatePresence>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminDashboard;