import { UserCircle, Mail, ShieldCheck } from 'lucide-react';

export const ProfileTab = ({ user }: any) => {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-2xl font-black text-gray-800">بيانات الطالب</h2>
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                    <UserCircle className="text-blue-600" />
                    <div>
                        <p className="text-xs text-gray-400 font-bold">الاسم الكامل</p>
                        <p className="font-bold text-gray-800">{user?.full_name}</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                    <Mail className="text-blue-600" />
                    <div>
                        <p className="text-xs text-gray-400 font-bold">البريد الإلكتروني</p>
                        <p className="font-bold text-gray-800">{user?.email}</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                    <ShieldCheck className="text-blue-600" />
                    <div>
                        <p className="text-xs text-gray-400 font-bold">حالة الحساب</p>
                        <p className="font-bold text-green-600">نشط</p>
                    </div>
                </div>
            </div>
        </div>
    );
};