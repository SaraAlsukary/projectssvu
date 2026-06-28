// src/pages/VerifyOtp.tsx
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hook/useAuth';
import { ShieldCheck, Loader2, RefreshCw } from 'lucide-react';
import { Button } from '../components/ui/Button';

const VerifyOtp = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [otp, setOtp] = useState('');

    // إدارة وقت إعادة الإرسال (مثلاً 60 ثانية) لمنع الـ Spam
    const [timer, setTimer] = useState(60);
    const [canResend, setCanResend] = useState(false);

    const { verifyOtp, resendOtp } = useAuth();

    // 1. استقبلي الـ email بدون وضع قيمة افتراضية فارغة مباشرة هنا
    const email = location.state?.email;

    // 2. حماية الصفحة الذكية
    useEffect(() => {
        // نتحقق أولاً: إذا اكتمل تحميل المكون ولم نجد إيميل فعلياً في الـ state
        if (email === undefined || email === "") {
            navigate('/student-register');
        }
    }, [email, navigate]);
 

    // إدارة المؤقت التنازلي
    useEffect(() => {
        let interval: any;
        if (timer > 0 && !canResend) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        } else {
            setCanResend(true);
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [timer, canResend]);

    const handleVerify = (e: React.FormEvent) => {
        e.preventDefault();
        if (otp.length < 6) return;
        verifyOtp.mutate({ email, otp });
    };

    const handleResend = () => {
        if (canResend) {
            resendOtp.mutate(email, {
                onSuccess: () => {
                    setCanResend(false);
                    setTimer(60); // إعادة تعيين المؤقت بعد النجاح
                }
            });
        }
    };

    return (
        <div className="min-h-screen bg-white flex items-center justify-center p-4" dir="rtl">
            <div className="max-w-md w-full text-center space-y-6">
                <div className="inline-block p-4 bg-blue-50 rounded-full text-blue-600">
                    <ShieldCheck size={40} />
                </div>

                <h2 className="text-2xl font-bold text-gray-800">تفعيل الحساب</h2>
                <p className="text-gray-500 text-sm leading-relaxed">
                    أدخل الرمز المكون من 6 أرقام المرسل إلى:<br />
                    <b className="text-blue-600">{email}</b>
                </p>

                <form onSubmit={handleVerify} className="space-y-4">
                    <input
                        type="text"
                        maxLength={6}
                        placeholder="- - - - - -"
                        className="w-full text-center text-3xl tracking-[1rem] py-4 border-2 border-gray-100 rounded-2xl outline-none focus:border-blue-500 transition-all font-mono"
                        onChange={(e) => setOtp(e.target.value)}
                        value={otp}
                    />

                    <Button
                        type="submit"
                        className="w-full py-4 text-lg font-bold"
                        disabled={verifyOtp.isPending || otp.length < 6}
                    >
                        {verifyOtp.isPending ? (
                            <div className="flex items-center gap-2">
                                <Loader2 className="animate-spin" /> جاري التحقق...
                            </div>
                        ) : "تأكيد الرمز"}
                    </Button>
                </form>

                <div className="pt-2">
                    <button
                        type="button"
                        onClick={handleResend}
                        disabled={!canResend || resendOtp.isPending}
                        className={`flex items-center justify-center gap-2 w-full text-sm font-bold transition-all
                            ${canResend && !resendOtp.isPending
                                ? 'text-blue-600 hover:underline cursor-pointer'
                                : 'text-gray-400 cursor-not-allowed'}`}
                    >
                        {resendOtp.isPending ? (
                            <Loader2 className="animate-spin size={16}" />
                        ) : (
                            <RefreshCw size={16} className={!canResend ? 'opacity-50' : ''} />
                        )}

                        {resendOtp.isPending
                            ? "جاري الإرسال..."
                            : canResend
                                ? "إعادة إرسال الرمز"
                                : `إعادة الإرسال خلال (${timer} ثانية)`}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VerifyOtp;