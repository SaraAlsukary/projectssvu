import { UserCircle, GraduationCap, Crown, Settings, LogOut, Home, X, ScatterChartIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SidebarItem = ({ icon, label, active, onClick }: any) => (
    <button
        onClick={onClick}
        className={`flex items-center gap-4 w-full px-4 py-3.5 rounded-2xl font-bold transition-all ${active
            ? 'bg-[#0047AB] text-white shadow-lg shadow-blue-200'
            : 'text-gray-500 hover:bg-blue-50 hover:text-[#0047AB]'
            }`}
    >
        {icon}
        <span>{label}</span>
    </button>
);

export const Sidebar = ({ activeTab, setActiveTab, isSidebarOpen, setSidebarOpen, handleLogout }: any) => {
    const navigate = useNavigate();

    return (
        <>
            <aside className={`
                fixed inset-y-0 right-0 z-50 w-72 bg-white border-l border-gray-100 transition-transform duration-300 lg:relative lg:translate-x-0
                ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}
            `}>
                <div className="h-full flex flex-col p-6">
                    <div className="mb-8 px-4 flex justify-between items-center">
                        <h2 className="text-2xl font-black text-[#0047AB]">Projects<span className="text-[#007BFF]">VU</span></h2>
                        <button className="lg:hidden text-gray-400" onClick={() => setSidebarOpen(false)}>
                            <X />
                        </button>
                    </div>

                    <nav className="flex-1 space-y-2">
                        <button
                            onClick={() => navigate('/')}
                            className="flex items-center gap-4 w-full px-4 py-3.5 rounded-2xl font-bold text-gray-600 hover:bg-gray-50 transition-all mb-4 border border-dashed border-gray-200"
                        >
                            <Home size={20} className="text-[#007BFF]" />
                            <span> العودة للصفحة الرئيسية </span>
                        </button>
                        <div className="h-px bg-gray-100 my-4"></div>

                        <SidebarItem
                            icon={<UserCircle size={20} />} label="الملف الشخصي" active={activeTab === 'profile'}
                            onClick={() => { setActiveTab('profile'); setSidebarOpen(false); }}
                        />
                        <SidebarItem
                            icon={<GraduationCap size={20} />} label="حالة المفاضلة" active={activeTab === 'mufadala'}
                            onClick={() => { setActiveTab('mufadala'); setSidebarOpen(false); }}
                        />
                        <SidebarItem
                            icon={<Crown size={20} />} label="اشتراكاتي" active={activeTab === 'subscription'}
                            onClick={() => { setActiveTab('subscription'); setSidebarOpen(false); }}
                        />
                        <SidebarItem
                            icon={<ScatterChartIcon size={20} />} label="احصائيات الباقة" active={activeTab === 'progress'}
                            onClick={() => { setActiveTab('progress'); setSidebarOpen(false); }}
                        />
                        <SidebarItem
                            icon={<Settings size={20} />} label="تغيير كلمة المرور" active={activeTab === 'settings'}
                            onClick={() => { setActiveTab('settings'); setSidebarOpen(false); }}
                        />
                    </nav>

                    <div className="mt-auto pt-6 border-t border-gray-50">
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 w-full px-4 py-3 text-red-500 font-bold hover:bg-red-50 rounded-2xl transition-all"
                        >
                            <LogOut size={20} />
                            <span>تسجيل الخروج</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* طبقة التعتيم للموبايل */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                ></div>
            )}
        </>
    );
};