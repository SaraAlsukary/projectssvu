// src/pages/StudentRegister.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Phone, GraduationCap, ArrowRight, UserPlus, Briefcase, Loader2, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { useAuth } from '../hook/useAuth';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Link } from 'react-router-dom';

// 1. تعريف مخطط التحقق (Validation Schema) باستخدام Zod
const registerSchema = z.object({
    full_name: z.string().min(3, "الاسم الكامل يجب أن يكون 3 أحرف على الأقل"),
    email: z.string().email("البريد الإلكتروني غير صالح"),
    phone: z.string().min(10, "رقم الهاتف غير صحيح").optional().or(z.literal('')),
    password: z.string()
        .min(8, "كلمة المرور يجب أن تكون 8 أحرف على الأقل")
        .regex(/[A-Z]/, "يجب أن تحتوي على حرف كبير واحد على الأقل")
        .regex(/[a-z]/, "يجب أن تحتوي على حرف صغير واحد على الأقل")
        .regex(/[0-9]/, "يجب أن تحتوي على رقم واحد على الأقل")
        .regex(/[@$!%*?&]/, "يجب أن تحتوي على رمز خاص واحد على الأقل (@$!%*?&)"),
    password_confirmation: z.string(),
    account_type: z.string(), // أزل الـ .default من هنا وضعها في useForm
}).refine((data) => data.password === data.password_confirmation, {
    message: "كلمات المرور غير متطابقة",
    path: ["password_confirmation"],
});


// استخراج النوع من السكيما
type RegisterFormData = z.infer<typeof registerSchema>;

const StudentRegister: React.FC = () => {
    const { register: registerApi } = useAuth(); // الهوك الخاص بالـ API

    // 2. إعداد React Hook Form
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
defaultValues: {
            account_type: "student",
        },
    });

    const onSubmit = (data: RegisterFormData) => {
        registerApi.mutate(data);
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

            {/* الخلفية المزخرفة */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-[10%] -right-[5%] w-96 h-96 bg-blue-200/30 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-[10%] -left-[5%] w-96 h-96 bg-green-200/20 rounded-full blur-3xl"></div>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl shadow-blue-900/5 overflow-hidden flex flex-col md:flex-row relative z-10"
            >
                {/* القسم الجانبي */}
                <div className="md:w-1/3 bg-[#0047AB] p-8 text-white flex flex-col justify-center items-center text-center">
                    <div className="bg-white/20 p-4 rounded-2xl mb-4">
                        <GraduationCap size={48} />
                    </div>
                    <h2 className="text-2xl font-bold mb-2">حساب الطالب</h2>
                    <p className="text-blue-100 text-sm opacity-80">انضم إلى آلاف الطلاب واستمتع بكافة مميزات ProjectsVU</p>
                </div>

                {/* نموذج الإنشاء */}
                <div className="md:w-2/3 p-8 md:p-12">
                    <div className="mb-8">
                        <h1 className="text-2xl font-black text-[#0047AB] mb-2">إنشاء حساب جديد</h1>
                        <p className="text-gray-500 text-sm">ابدأ رحلتك الأكاديمية معنا اليوم</p>
                    </div>

                    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputGroup
                                icon={<User size={18} />}
                                label="الاسم الكامل"
                                placeholder="أحمد محمد"
                                error={errors.full_name?.message}
                                {...register('full_name')}
                            />
                            <InputGroup
                                icon={<Phone size={18} />}
                                label="رقم التواصل"
                                placeholder="09xxxxxxxx"
                                error={errors.phone?.message}
                                {...register('phone')}
                            />
                        </div>

                        <InputGroup
                            icon={<Mail size={18} />}
                            label="البريد الإلكتروني"
                            placeholder="name@example.com"
                            type="email"
                            error={errors.email?.message}
                            {...register('email')}
                        />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputGroup
                                icon={<Lock size={18} />}
                                label="كلمة المرور"
                                placeholder="••••••••"
                                type="password"
                                error={errors.password?.message}
                                {...register('password')}
                            />
                            <InputGroup
                                icon={<Lock size={18} />}
                                label="تأكيد كلمة المرور"
                                placeholder="••••••••"
                                type="password"
                                error={errors.password_confirmation?.message}
                                {...register('password_confirmation')}
                            />
                        </div>

                        <div className="pt-4">
                            <Button
                                type="submit"
                                variant="vibrant"
                                className="w-full py-4 flex justify-center items-center text-lg shadow-lg shadow-green-200"
                                disabled={registerApi.isPending}
                            >
                                {registerApi.isPending ? (
                                    <Loader2 className="animate-spin ml-2" />
                                ) : (
                                    <UserPlus size={20} className="ml-2" />
                                )}
                                <span>{registerApi.isPending ? 'جاري الإرسال...' : 'إنشاء الحساب'}</span>
                            </Button>
                        </div>
                    </form>

                    {/* الرابط الذكي للمعلم */}
                    <div className="mt-8 pt-6 border-t border-gray-100">
                        <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <div className="bg-blue-600 text-white p-2 rounded-lg">
                                    <Briefcase size={18} />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-[#0047AB]">لست طالباً؟</p>
                                    <p className="text-[11px] text-gray-500">هل تود الانضمام إلينا كمعلم؟</p>
                                </div>
                            </div>
                            <a href="/instructor-register" className="flex items-center gap-1 text-blue-600 font-bold text-sm hover:gap-2 transition-all">
                                إنشاء حساب معلم <ArrowRight size={16} />
                            </a>
                        </div>

                        <p className="text-center mt-6 text-sm text-gray-500">
                            لديك حساب بالفعل؟ <a href="/login" className="text-[#0047AB] font-bold hover:underline">تسجيل الدخول</a>
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

// تعديل مكون الإدخال لدعم React Hook Form وعرض الأخطاء
const InputGroup = React.forwardRef(({ icon, label, placeholder, type = "text", error, ...props }: any, ref: any) => (
    <div className="space-y-1 text-right">
        <label className="text-xs font-bold text-gray-600 mr-1">{label}</label>
        <div className="relative">
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                {icon}
            </div>
            <input
                ref={ref}
                type={type}
                placeholder={placeholder}
                {...props}
                className={`w-full pr-10 pl-4 py-3 bg-gray-50 border ${error ? 'border-red-400' : 'border-gray-200'} rounded-xl outline-none focus:border-blue-400 focus:bg-white transition-all text-sm`}
            />
        </div>
        {error && <p className="text-[10px] text-red-500 mr-1 mt-1 font-medium">{error}</p>}
    </div>
));

export default StudentRegister;
