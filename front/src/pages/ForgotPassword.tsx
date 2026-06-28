import { motion } from 'framer-motion';
import { Mail, ArrowRight, Loader2, KeyRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '../components/ui/Button';
import { useAuth } from '../hook/useAuth';

// مخطط التحقق
const forgotPasswordSchema = z.object({
    email: z.string().email("البريد الإلكتروني غير صحيح"),
});

type ForgotPasswordData = z.infer<typeof forgotPasswordSchema>;

const ForgotPassword = () => {
    const navigate = useNavigate();
    const { forgotPassword } = useAuth();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ForgotPasswordData>({
        resolver: zodResolver(forgotPasswordSchema),
    });

    const onSubmit = (data: ForgotPasswordData) => {
        forgotPassword.mutate(data.email);
    };

    return (
        <div className="min-h-screen bg-[#F4F7F6] flex items-center justify-center p-6" dir="rtl">
            {/* زخرفة الخلفية */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100/40 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-50/30 rounded-full blur-3xl"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white w-full max-w-md rounded-[2rem] shadow-xl shadow-blue-900/5 p-8 md:p-10 relative z-10 text-center"
            >
                <div className="inline-block p-4 bg-blue-50 rounded-2xl text-[#0047AB] mb-6">
                    <KeyRound size={40} />
                </div>

                <h1 className="text-2xl font-black text-[#0047AB] mb-2">نسيت كلمة المرور؟</h1>
                <p className="text-gray-500 text-sm mb-8">
                    لا تقلق، أدخل بريدك الإلكتروني وسنرسل لك رمزاً لاستعادة الوصول إلى حسابك.
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 text-right">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-600 mr-1">البريد الإلكتروني</label>
                        <div className="relative">
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                                <Mail size={18} />
                            </div>
                            <input
                                {...register('email')}
                                type="email"
                                placeholder="example@mail.com"
                                className={`w-full pr-10 pl-4 py-4 bg-gray-50 border ${errors.email ? 'border-red-400' : 'border-gray-100'} rounded-2xl outline-none focus:border-blue-400 focus:bg-white transition-all text-sm`}
                            />
                        </div>
                        {errors.email && (
                            <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
                        )}
                    </div>

                    <Button
                        type="submit"
                        variant="vibrant"
                        className="w-full py-4 text-lg shadow-lg shadow-blue-100 flex justify-center items-center gap-2"
                        disabled={forgotPassword.isPending}
                    >
                        {forgotPassword.isPending ? (
                            <Loader2 className="animate-spin" />
                        ) : (
                            "إرسال رمز التحقق"
                        )}
                    </Button>
                </form>

                <div className="mt-8 pt-6 border-t border-gray-50">
                    <button
                        onClick={() => navigate('/login')}
                        className="flex items-center justify-center gap-2 w-full text-gray-500 font-bold text-sm hover:text-[#0047AB] transition-colors"
                    >
                        <ArrowRight size={16} /> العودة لتسجيل الدخول
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default ForgotPassword;