import  { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { Lock, Loader2, CheckCircle2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useAuth } from '../hook/useAuth';

// 1. مخطط التحقق (نفس معايير التسجيل لضمان القوة)
const resetSchema = z.object({
    password: z.string()
        .min(8, "كلمة المرور يجب أن تكون 8 أحرف على الأقل")
        .regex(/[A-Z]/, "يجب أن تحتوي على حرف كبير")
        .regex(/[a-z]/, "يجب أن تحتوي على حرف صغير")
        .regex(/[0-9]/, "يجب أن تحتوي على رقم")
        .regex(/[@$!%*?&]/, "يجب أن تحتوي على رمز خاص"),
    password_confirmation: z.string()
}).refine((data) => data.password === data.password_confirmation, {
    message: "كلمات المرور غير متطابقة",
    path: ["password_confirmation"],
});

type ResetFormData = z.infer<typeof resetSchema>;

const ResetPassword = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { resetPassword } = useAuth();

    // استلام البريد والتوكن من الصفحة السابقة (VerifyResetCode)
    const email = location.state?.email;
    const token = location.state?.token;
    const otp = location.state?.otp;

    // حماية الصفحة: إذا دخل المستخدم مباشرة بدون توكن، نعيده للبداية
    useEffect(() => {
        if (email===''||email===undefined || token===''||token===undefined) {
            navigate('/forgot-password');
        }
    }, [email, token, navigate]);



    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ResetFormData>({
        resolver: zodResolver(resetSchema),
    });

    const onSubmit = (data: ResetFormData) => {
        // إرسال البيانات للسيرفر مع التوكن والبريد
        resetPassword.mutate({
            email,
            token,
            otp,
            password: data.password,
            password_confirmation: data.password_confirmation
        });
    };

    return (
        <div className="min-h-screen bg-[#F4F7F6] flex items-center justify-center p-6" dir="rtl">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white w-full max-w-md rounded-[2.5rem] shadow-2xl shadow-blue-900/5 p-10 relative overflow-hidden"
            >
                {/* لمسة جمالية في الأعلى */}
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-green-400"></div>

                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-green-50 text-green-600 rounded-2xl mb-4">
                        <Lock size={32} />
                    </div>
                    <h1 className="text-2xl font-black text-[#0047AB]">كلمة مرور جديدة</h1>
                    <p className="text-gray-500 text-sm mt-2">قم بإنشاء كلمة مرور قوية وفريدة لحماية حسابك</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 text-right">
                    {/* حقل كلمة المرور */}
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-600 mr-1">كلمة المرور الجديدة</label>
                        <div className="relative">
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                                <Lock size={18} />
                            </div>
                            <input
                                {...register('password')}
                                type="password"
                                placeholder="••••••••"
                                className={`w-full pr-10 pl-4 py-3.5 bg-gray-50 border ${errors.password ? 'border-red-400' : 'border-gray-100'} rounded-2xl outline-none focus:border-blue-400 transition-all text-sm`}
                            />
                        </div>
                        {errors.password && <p className="text-[10px] text-red-500 mt-1">{errors.password.message}</p>}
                    </div>

                    {/* حقل تأكيد كلمة المرور */}
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-600 mr-1">تأكيد كلمة المرور</label>
                        <div className="relative">
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                                <Lock size={18} />
                            </div>
                            <input
                                {...register('password_confirmation')}
                                type="password"
                                placeholder="••••••••"
                                className={`w-full pr-10 pl-4 py-3.5 bg-gray-50 border ${errors.password_confirmation ? 'border-red-400' : 'border-gray-100'} rounded-2xl outline-none focus:border-blue-400 transition-all text-sm`}
                            />
                        </div>
                        {errors.password_confirmation && <p className="text-[10px] text-red-500 mt-1">{errors.password_confirmation.message}</p>}
                    </div>

                    <div className="pt-4">
                        <Button
                            type="submit"
                            variant="vibrant"
                            className="w-full py-4 text-lg flex justify-center items-center gap-2"
                            disabled={resetPassword.isPending}
                        >
                            {resetPassword.isPending ? (
                                <Loader2 className="animate-spin" />
                            ) : (
                                <>
                                    <CheckCircle2 size={20} />
                                    <span>تحديث كلمة المرور</span>
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default ResetPassword;