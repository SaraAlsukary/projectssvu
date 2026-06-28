import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { Mail, Lock, Eye, EyeOff, Loader2, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useAuth } from '../hook/useAuth';

// 1. مخطط التحقق باستخدام Zod
const loginSchema = z.object({
    email: z.string().email("البريد الإلكتروني غير صحيح"),
    password: z.string().min(6, "كلمة المرور يجب أن تكون 6 أحرف على الأقل"),
});

type LoginFormData = z.infer<typeof loginSchema>;

const Login = () => {
    const { login } = useAuth(); // نفترض وجود login في هوك useAuth
    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = (data: LoginFormData) => {
        login.mutate(data);
    };
    return (
        <div className="min-h-screen bg-[#F4F7F6] flex items-center justify-center p-6" dir="rtl">
            {/* زر العودة للرئيسية */}
            <Link
                to="/"
                className="absolute top-8 right-8 flex items-center gap-2 text-gray-500 hover:text-[#0047AB] font-bold transition-colors"
            >
                <span>الرئيسية</span>
                <ArrowLeft size={20} />
            </Link>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white w-full max-w-[450px] rounded-[2.5rem] shadow-2xl shadow-blue-900/5 p-8 md:p-12 relative overflow-hidden"
            >
                {/* رأس الصفحة */}
                <div className="text-center mb-10">
                    <h2 className="text-3xl font-black text-[#0047AB] mb-2">تسجيل الدخول</h2>
                    <p className="text-gray-400 font-medium">مرحباً بك مجدداً في Projects<span className="text-[#007BFF]">VU</span></p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 text-right">

                    {/* حقل البريد الإلكتروني */}
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-600 mr-1">البريد الإلكتروني</label>
                        <div className="relative">
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                                <Mail size={18} />
                            </div>
                            <input
                                {...register('email')}
                                type="email"
                                placeholder="example@mail.com"
                                className={`w-full pr-12 pl-4 py-4 bg-gray-50 border ${errors.email ? 'border-red-400' : 'border-gray-100'} rounded-2xl outline-none focus:border-blue-400 focus:bg-white transition-all text-sm`}
                            />
                        </div>
                        {errors.email && <p className="text-[10px] text-red-500 mt-1">{errors.email.message}</p>}
                    </div>

                    {/* حقل كلمة المرور */}
                    <div className="space-y-1">
                        <div className="flex justify-between items-center px-1">
                            <label className="text-xs font-bold text-gray-600">كلمة المرور</label>
                            <Link to="/forgot-password" className="text-[10px] text-blue-600 font-bold hover:underline">
                                نسيت كلمة المرور؟
                            </Link>
                        </div>
                        <div className="relative">
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400">
                                <Lock size={18} />
                            </div>
                            <input
                                {...register('password')}
                                type={showPassword ? "text" : "password"}
                                placeholder="••••••••"
                                className={`w-full pr-12 pl-12 py-4 bg-gray-50 border ${errors.password ? 'border-red-400' : 'border-gray-100'} rounded-2xl outline-none focus:border-blue-400 focus:bg-white transition-all text-sm`}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600 transition-colors"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                        {errors.password && <p className="text-[10px] text-red-500 mt-1">{errors.password.message}</p>}
                    </div>

                    {/* زر الدخول */}
                    <div className="pt-4">
                        <Button
                            type="submit"
                            variant="vibrant"
                            className="w-full py-4 text-lg font-black shadow-lg shadow-blue-100 flex justify-center items-center gap-2"
                            disabled={login.isPending}
                        >
                            {login.isPending ? (
                                <Loader2 className="animate-spin" />
                            ) : (
                                "دخول"
                            )}
                        </Button>


                    </div>
                </form>

                {/* روابط إضافية */}
                <div className="mt-8 text-center">
                    <p className="text-sm text-gray-500 font-medium">
                        ليس لديك حساب؟
                        <Link to="/register" className="text-[#0047AB] font-black mr-2 hover:underline">
                            إنشاء حساب جديد
                        </Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;