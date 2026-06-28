import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ShieldAlert, Loader2, RefreshCw, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useAuth } from '../hook/useAuth';
import { motion } from 'framer-motion';

const VerifyResetCode = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { verifyResetCode, forgotPassword } = useAuth();

    // استلام البريد الإلكتروني من صفحة ForgotPassword
    const [code, setCode] = useState('');
    const [timer, setTimer] = useState(60);
    const [canResend, setCanResend] = useState(false);


    // 1. استقبلي الـ email بدون وضع قيمة افتراضية فارغة مباشرة هنا
    const email = location.state?.email;

    // 2. حماية الصفحة الذكية
    useEffect(() => {
        // نتحقق أولاً: إذا اكتمل تحميل المكون ولم نجد إيميل فعلياً في الـ state
        if (email === undefined || email === "") {
            navigate('/student-register');
        }
    }, [email, navigate]);
 

    // عداد إعادة الإرسال
    useEffect(() => {
        let interval: any;
        if (timer > 0 && !canResend) {
            interval = setInterval(() => setTimer(prev => prev - 1), 1000);
        } else {
            setCanResend(true);
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [timer, canResend]);

    const handleVerify = (e: React.FormEvent) => {
        e.preventDefault();
        if (code.length < 6) return;
        verifyResetCode.mutate({ email, otp: code });
    };

    const handleResend = () => {
        if (canResend) {
            forgotPassword.mutate(email);
            setCanResend(false);
            setTimer(60);
        }
    };

    return (
        <div className="min-h-screen bg-[#F4F7F6] flex items-center justify-center p-6" dir="rtl">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-md w-full bg-white rounded-[2.5rem] p-8 md:p-10 shadow-2xl shadow-blue-900/5 text-center space-y-6"
            >
                <div className="inline-block p-4 bg-orange-50 rounded-2xl text-orange-600">
                    <ShieldAlert size={40} />
                </div>

                <div className="space-y-2">
                    <h2 className="text-2xl font-black text-gray-800">التحقق من الرمز</h2>
                    <p className="text-gray-500 text-sm leading-relaxed">
                        أدخل رمز التحقق المرسل إلى بريدك:<br />
                        <span className="font-bold text-[#0047AB]">{email}</span>
                    </p>
                </div>

                <form onSubmit={handleVerify} className="space-y-5">
                    <input
                        type="text"
                        maxLength={6}
                        placeholder="0 0 0 0 0 0"
                        className="w-full text-center text-3xl tracking-[0.5rem] md:tracking-[1rem] py-5 border-2 border-gray-50 rounded-2xl outline-none focus:border-blue-500 focus:bg-white transition-all font-mono"
                        onChange={(e) => setCode(e.target.value)}
                        value={code}
                    />

                    <Button
                        type="submit"
                        className="w-full py-4 text-lg font-bold shadow-lg shadow-blue-100"
                        disabled={verifyResetCode.isPending || code.length < 6}
                    >
                        {verifyResetCode.isPending ? (
                            <Loader2 className="animate-spin" />
                        ) : "تحقق من الرمز"}
                    </Button>
                </form>

                <div className="space-y-4">
                    <button
                        onClick={handleResend}
                        disabled={!canResend || forgotPassword.isPending}
                        className={`flex items-center justify-center gap-2 w-full text-sm font-bold transition-all
                            ${canResend ? 'text-blue-600 hover:underline' : 'text-gray-400 cursor-not-allowed'}`}
                    >
                        {forgotPassword.isPending ? (
                            <Loader2 className="animate-spin size={16}" />
                        ) : (
                            <RefreshCw size={16} />
                        )}
                        {canResend ? "إعادة إرسال الرمز" : `إعادة الإرسال خلال (${timer} ثانية)`}
                    </button>

                    <button
                        onClick={() => navigate('/forgot-password')}
                        className="text-gray-400 text-xs flex items-center justify-center gap-1 w-full hover:text-gray-600 transition-colors"
                    >
                        <ArrowRight size={14} /> تغيير البريد الإلكتروني
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default VerifyResetCode;