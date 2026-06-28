import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Mail, Lock, User, ArrowLeft, GraduationCap, Phone } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { useAuth } from '../hook/useAuth';
import { toast } from 'react-hot-toast';

// إضافات Zod و React Hook Form
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

// 1. تحديد مخطط التحقق (Schema)
const schema = z.object({
    full_name: z.string().min(3, "الاسم يجب أن يكون 3 أحرف على الأقل"),
    specialization: z.string().min(1, "يرجى اختيار التخصص"),
    phone: z.string().min(10, "رقم الهاتف يجب أن يكون 10 أرقام على الأقل").optional().or(z.literal('')),
    email: z.string().email("البريد الإلكتروني غير صحيح"),
    password: z.string()
        .min(8, "كلمة المرور يجب أن تكون 8 أحرف على الأقل")
        .regex(/[A-Z]/, "يجب أن تحتوي على حرف كبير واحد على الأقل")
        .regex(/[a-z]/, "يجب أن تحتوي على حرف صغير واحد على الأقل")
        .regex(/[0-9]/, "يجب أن تحتوي على رقم واحد على الأقل")
        .regex(/[@$!%*?&]/, "يجب أن تحتوي على رمز خاص واحد على الأقل (@$!%*?&)"),
});

type FormData = z.infer<typeof schema>;

const InstructorRegister: React.FC = () => {
    const { register: registerInstructor } = useAuth();
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormData>({
        resolver: zodResolver(schema),
        defaultValues: {
            specialization: ""
        }
    });

    const onSubmit = async (values: FormData) => {
        setLoading(true);
        const data = new FormData();
        data.append('full_name', values.full_name);
        data.append('email', values.email);
        data.append('phone', values.phone || '');
        data.append('password', values.password);
        data.append('password_confirmation', values.password);
        data.append('specialization', values.specialization);
        data.append('account_type', 'instructor');

        try {
            await registerInstructor.mutateAsync(data);
            navigate('/verify-otp', { state: { email: values.email } });
        } catch (error: any) {
            toast.error(error.response?.data?.message || "حدث خطأ أثناء التسجيل");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6" dir="rtl">
            <Link to="/" className="absolute top-8 right-8 flex items-center gap-2 text-gray-500 hover:text-[#0047AB] font-bold transition-colors">
                <span>الرئيسية</span>
                <ArrowLeft size={20} className="rotate-180" />
            </Link>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white w-full max-w-3xl rounded-[2rem] shadow-xl border border-gray-100 overflow-hidden flex flex-col md:flex-row">

                <div className="md:w-1/3 bg-[#0f172a] p-8 text-white flex flex-col justify-center">
                    <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-6">
                        <Briefcase size={24} />
                    </div>
                    <h2 className="text-2xl font-bold mb-4">انضم كنخبة!</h2>
                    <p className="text-gray-400 text-sm leading-relaxed">نحن نبحث عن مبرمجين وأكاديميين متميزين لمساعدة طلاب الجامعة الافتراضية.</p>
                </div>

                <div className="md:w-2/3 p-8 md:p-12">
                    <header className="mb-8 text-right">
                        <h1 className="text-2xl font-black text-gray-800">حساب "معلم/مستشار"</h1>
                        <p className="text-gray-500 text-sm">سيتم مراجعة طلبك وتفعيله بعد التحقق.</p>
                    </header>

                    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputGroup
                                {...register("full_name")}
                                error={errors.full_name?.message}
                                icon={<User size={18} />}
                                label="الاسم الكامل"
                                placeholder="د. سامر كمال"
                            />

                            {/* حقل الاختصاص المعدل إلى Select */}
                            <InputGroup
                                {...register("specialization")}
                                error={errors.specialization?.message}
                                icon={<GraduationCap size={18} />}
                                label="التخصص الأكاديمي"
                                isSelect
                            >
                                <option value="" disabled>اختر التخصص...</option>

                                <optgroup label="كلية المعلوماتية والاتصالات">
                                    <option value="ITE">الهندسة المعلوماتية (ITE)</option>
                                    <option value="BAIT">تقانة المعلومات (BAIT)</option>
                                    <option value="BACT">تقانة الاتصالات (BACT)</option>
                                    <option value="BIT">ماجستير تقانة المعلومات (BIT)</option>
                                </optgroup>

                                <optgroup label="كلية العلوم الإدارية">
                                    <option value="BSCM">العلوم الإدارية (BSCM)</option>
                                    <option value="BHRM">إدارة الموارد البشرية (BHRM)</option>
                                    <option value="BTHM">السياحة وإدارة الفنادق (BTHM)</option>
                                </optgroup>

                                <optgroup label="كلية العلوم الإنسانية">
                                    <option value="BL">الحقوق (BL)</option>
                                    <option value="BMC">الإعلام والاتصال (BMC)</option>
                                    <option value="EDUC">دبلوم التأهيل التربوي (EDUC)</option>
                                </optgroup>

                                <optgroup label="المعاهد التقانية">
                                    <option value="TIC">المعهد التقاني للحاسوب (TIC)</option>
                                    <option value="TIBA">المعهد التقاني لإدارة الأعمال (TIBA)</option>
                                    <option value="TITH">المعهد التقاني للعلوم السياحية والفندقية (TITH)</option>
                                </optgroup>
                            </InputGroup>
                        </div>

                        <InputGroup
                            {...register("phone")}
                            error={errors.phone?.message}
                            icon={<Phone size={18} />}
                            label="رقم الهاتف (اختياري)"
                            placeholder="09xxxxxxxx"
                            type="tel"
                        />

                        <InputGroup
                            {...register("email")}
                            error={errors.email?.message}
                            icon={<Mail size={18} />}
                            label="البريد المهني"
                            placeholder="pro@example.com"
                            type="email"
                        />

                        <InputGroup
                            {...register("password")}
                            error={errors.password?.message}
                            icon={<Lock size={18} />}
                            label="كلمة المرور"
                            type="password"
                        />

                        <Button type="submit" disabled={loading} className="w-full py-4 mt-4 bg-blue-600 hover:bg-blue-700 text-white shadow-lg font-bold">
                            {loading ? "جاري الإرسال..." : "إرسال طلب الانضمام"}
                        </Button>
                    </form>

                    <div className="mt-6 text-center text-sm font-bold text-gray-500">
                        <Link to="/register" className="hover:text-blue-600 flex items-center justify-center gap-2">
                            العودة لإنشاء حساب طالب <ArrowLeft size={16} className="rotate-180" />
                        </Link>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

// تحديث مكون InputGroup ليدعم Select
const InputGroup = React.forwardRef(({ icon, label, error, isSelect, children, ...props }: any, ref) => (
    <div className="space-y-1 text-right">
        <label className="text-xs font-bold text-gray-600 mr-1">{label}</label>
        <div className="relative">
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 z-10 pointer-events-none">{icon}</div>

            {isSelect ? (
                <select
                    ref={ref}
                    {...props}
                    className={`w-full pr-10 pl-4 py-3 bg-gray-50 border rounded-xl outline-none text-sm transition-all appearance-none
                    ${error ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-blue-500'}`}
                >
                    {children}
                </select>
            ) : (
                <input
                    ref={ref}
                    {...props}
                    className={`w-full pr-10 pl-4 py-3 bg-gray-50 border rounded-xl outline-none text-sm transition-all
                    ${error ? 'border-red-500 focus:border-red-500' : 'border-gray-200 focus:border-blue-500'}`}
                />
            )}

            {/* أيقونة السهم الصغير للـ select فقط */}
            {isSelect && (
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                </div>
            )}
        </div>
        {error && <p className="text-[10px] text-red-500 font-bold mt-1 pr-1">{error}</p>}
    </div>
));

export default InstructorRegister;