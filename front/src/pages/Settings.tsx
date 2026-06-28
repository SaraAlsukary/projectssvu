import { ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SecurePasswordChange from '../components/StudentDashboard/SecurePasswordChange';

const Settings = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8" dir="rtl">
            <div className="max-w-4xl mx-auto">
                {/* زر العودة */}
                <button
                    onClick={() => navigate('/dashboard')}
                    className="flex items-center gap-2 text-gray-500 hover:text-[#0047AB] mb-8 font-bold transition-colors"
                >
                    <ArrowRight size={20} />
                    <span>العودة للوحة التحكم</span>
                </button>

                <h1 className="text-3xl font-black text-gray-800 mb-8">إعدادات الحساب</h1>

                <div className="space-y-6">
                    {/* واجهة تغيير كلمة المرور المؤمنة */}
                    <SecurePasswordChange />

                    {/* يمكنك إضافة مكونات أخرى هنا مثل تعديل الملف الشخصي */}
                </div>
            </div>
        </div>
    );
};

export default Settings;