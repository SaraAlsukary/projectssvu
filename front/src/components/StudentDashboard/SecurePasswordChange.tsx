// src/components/dashboard/SecurePasswordChange.tsx
import { useState } from 'react';
import { Lock, ShieldCheck, Loader2, KeyRound, CheckCircle2, ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { useAuth } from '../../hook/useAuth';
import toast from 'react-hot-toast';

const SecurePasswordChange = () => {
    const { verifyCurrentPassword, changePassword } = useAuth();

    // حالات الواجهة
    const [step, setStep] = useState(1); // 1: التحقق، 2: التغيير
    const [currentPassword, setCurrentPassword] = useState('');

    // بيانات كلمة المرور الجديدة
    const [newPass, setNewPass] = useState({ password: '', confirmation: '' });

    // الخطوة 1: التحقق من الشخص
    const handleVerify = () => {
        if (!currentPassword) return toast.error("يرجى إدخال كلمة المرور الحالية");

        verifyCurrentPassword.mutate(currentPassword, {
            onSuccess: () => {
                setStep(2); // انتقل لخطوة التغيير عند النجاح
                toast.success("تم التحقق، يمكنك التغيير الآن");
            },
            onError: (err: any) => {
                toast.error(err.response?.data?.message || "كلمة المرور غير صحيحة");
            }
        });
    };

    // الخطوة 2: تنفيذ التغيير
    const handleChange = () => {
        if (newPass.password !== newPass.confirmation) return toast.error("كلمات المرور غير متطابقة");

        changePassword.mutate({
            current_password: currentPassword,
            password: newPass.password,
            password_confirmation: newPass.confirmation
        }, {
            onSuccess: () => {
                setStep(1); // العودة للبداية بعد النجاح
                setCurrentPassword('');
                setNewPass({ password: '', confirmation: '' });
            }
        });
    };

    return (
        <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm max-w-2xl mx-auto" dir="rtl">

            {/* Header الديناميكي */}
            <div className="flex items-center gap-4 mb-10 text-right">
                <div className={`p-4 rounded-2xl transition-colors ${step === 1 ? 'bg-orange-50 text-orange-600' : 'bg-green-50 text-green-600'}`}>
                    {step === 1 ? <KeyRound size={28} /> : <ShieldCheck size={28} />}
                </div>
                <div>
                    <h2 className="text-2xl font-black text-gray-800">
                        {step === 1 ? "تأكيد الهوية" : "تعيين كلمة مرور جديدة"}
                    </h2>
                    <p className="text-sm text-gray-400 font-medium mt-1">
                        {step === 1 ? "يرجى إدخال كلمة المرور الحالية للمتابعة" : "أدخل كلمة المرور الجديدة القوية"}
                    </p>
                </div>
            </div>

            {/* محتوى الخطوة الأولى: التحقق */}
            {step === 1 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 text-right">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-600 mr-2">كلمة المرور الحالية</label>
                        <div className="relative">
                            <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                            <input
                                type="password"
                                value={currentPassword}
                                onChange={(e) => setCurrentPassword(e.target.value)}
                                className="w-full pr-12 pl-4 py-4 bg-gray-50 border-2 border-gray-50 rounded-2xl focus:border-blue-400 focus:bg-white outline-none transition-all font-mono"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>
                    <Button
                        onClick={handleVerify}
                        variant="vibrant"
                        className="w-full py-4 text-lg font-black flex justify-center items-center gap-2"
                        disabled={verifyCurrentPassword.isPending}
                    >
                        {verifyCurrentPassword.isPending ? <Loader2 className="animate-spin" /> : "تحقق ومتابعة"}
                    </Button>
                </div>
            )}

            {/* محتوى الخطوة الثانية: التغيير */}
            {step === 2 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-left-4 duration-500 text-right">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-600 mr-2">كلمة المرور الجديدة</label>
                            <input
                                type="password"
                                onChange={(e) => setNewPass({ ...newPass, password: e.target.value })}
                                className="w-full px-5 py-4 bg-gray-50 border-2 border-gray-50 rounded-2xl focus:border-green-400 outline-none transition-all font-mono"
                                placeholder="••••••••"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-600 mr-2">تأكيد الكلمة</label>
                            <input
                                type="password"
                                onChange={(e) => setNewPass({ ...newPass, confirmation: e.target.value })}
                                className="w-full px-5 py-4 bg-gray-50 border-2 border-gray-50 rounded-2xl focus:border-green-400 outline-none transition-all font-mono"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                        <Button
                            onClick={handleChange}
                            variant="vibrant"
                            className="flex-1 py-4 bg-green-600 hover:bg-green-700 shadow-green-100 flex justify-center items-center gap-2"
                            disabled={changePassword.isPending}
                        >
                            {changePassword.isPending ? <Loader2 className="animate-spin" /> : <><CheckCircle2 size={20} /> حفظ الجديدة</>}
                        </Button>
                        <Button
                            onClick={() => setStep(1)}
                            variant="secondary"
                            className="px-6 py-4"
                        >
                            <ArrowRight size={20} />
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SecurePasswordChange;