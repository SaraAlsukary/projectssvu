import { useState } from 'react';
import { useAuthContext } from '../context/AuthContext';
import { useAuth } from '../hook/useAuth';

// استيراد المكونات التي قمنا بإنشائها
import { Sidebar } from '../components/StudentDashboard/Sidebar';
import { Header } from '../components/StudentDashboard/Header';
import { ProfileTab } from '../components/StudentDashboard/ProfileTab';
import { SubscriptionTab } from '../components/StudentDashboard/SubscriptionTab';
import SecurePasswordChange from '../components/StudentDashboard/SecurePasswordChange';
import { MufadalaTab } from '../components/StudentDashboard/MufadalaTab';
import { ProgressTab } from '../components/StudentDashboard/ProgressTab'; // ✅ استيراد التاب الجديد

const StudentDashboard = () => {
    const { user } = useAuthContext();
    const { logout } = useAuth();

    const [activeTab, setActiveTab] = useState('profile');
    const [isSidebarOpen, setSidebarOpen] = useState(false);

    const handleLogout = () => logout.mutate();

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex" dir="rtl">
            {/* الشريط الجانبي */}
            <Sidebar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                isSidebarOpen={isSidebarOpen}
                setSidebarOpen={setSidebarOpen}
                handleLogout={handleLogout}
            /* * تذكر إضافة زر جديد داخل مكون Sidebar:
             * onClick={() => setActiveTab('progress')}
             */
            />

            {/* المحتوى الرئيسي */}
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <Header user={user} setSidebarOpen={setSidebarOpen} />

                <div className="flex-1 overflow-y-auto p-4 md:p-8">
                    <div className="max-w-4xl mx-auto"> {/* تم تغيير العرض إلى max-w-4xl ليتسع للكروت بجانب بعضها */}

                        {activeTab === 'profile' && <ProfileTab user={user} />}

                        {activeTab === 'subscription' && <SubscriptionTab />}

                        {activeTab === 'mufadala' && <MufadalaTab />}

                        {/* ✅ عرض التاب الجديد */}
                        {activeTab === 'progress' && <ProgressTab />}

                        {activeTab === 'settings' && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                                <h2 className="text-2xl font-black text-gray-800">تأمين الحساب</h2>
                                <SecurePasswordChange />
                            </div>
                        )}

                    </div>
                </div>
            </main>
        </div>
    );
};

export default StudentDashboard;