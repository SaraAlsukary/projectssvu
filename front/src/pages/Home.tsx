// src/pages/Home.tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { X, Video, FileText, Users, GraduationCap, Briefcase, PlayCircle, ArrowLeft, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/templates/Navbar';
import Footer from '../components/templates/Footer';
import { useAuthContext } from '../context/AuthContext';

// إعدادات الحركات (Animations) المحسنة
const fadeInUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.12, delayChildren: 0.1 }
    }
};

const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { type: "spring", stiffness: 100, damping: 20 }
    },
    hover: {
        y: -12,
        scale: 1.03,
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)",
        transition: { duration: 0.4, ease: "easeOut" }
    }
};

const Home: React.FC = () => {
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const navigate = useNavigate();
    const { user } = useAuthContext();

    return (
        <div className="min-h-screen animated-bg bg-[#F1F5F9] relative overflow-hidden text-slate-800" dir="rtl">
    
            {/* خلفية الألوان المتحركة المتقدمة (Advanced Animated Mesh Gradient) */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute inset-0 bg-white/20 backdrop-blur-[100px] z-10"></div>

                <motion.div
                    animate={{
                        x: [0, 150, -100, 0],
                        y: [0, 100, 150, 0],
                        scale: [1, 1.4, 1.1, 1],
                        rotate: [0, 90, -90, 0]
                    }}
                    transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[-15%] right-[-5%] w-[45rem] h-[45rem] bg-gradient-to-br from-blue-400 to-blue-400 rounded-full mix-blend-multiply opacity-50 filter blur-[80px]"
                />
                <motion.div
                    animate={{
                        x: [0, -150, 100, 0],
                        y: [0, 150, -100, 0],
                        scale: [1, 1.2, 1.5, 1],
                        rotate: [0, -90, 90, 0]
                    }}
                    transition={{ duration: 28, repeat: Infinity, ease: "linear", delay: 2 }}
                    className="absolute bottom-[-10%] left-[-10%] w-[50rem] h-[50rem] bg-gradient-to-tr from-cyan-300 to-blue-500 rounded-full mix-blend-multiply opacity-40 filter blur-[100px]"
                />
                <motion.div
                    animate={{
                        x: [0, 100, -150, 0],
                        y: [0, -100, 100, 0],
                        scale: [1, 1.3, 1.1, 1],
                    }}
                    transition={{ duration: 22, repeat: Infinity, ease: "linear", delay: 5 }}
                    className="absolute top-[20%] left-[20%] w-[35rem] h-[35rem] bg-gradient-to-r from-violet-300 to-blue-300 rounded-full mix-blend-multiply opacity-40 filter blur-[90px]"
                />
            </div>

            {/* المحتوى الرئيسي */}
            <div className="relative z-20 flex flex-col min-h-screen">
                <Navbar />

                <main className="flex-grow">
                    {/* Hero Section */}
                    <section className="relative pt-10 pb-32 px-[8%] flex flex-col items-center justify-center text-center min-h-[90vh]">
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={staggerContainer}
                            className="max-w-5xl mx-auto"
                        >
                            <motion.div variants={fadeInUp as any} className="mb-8 flex justify-center">
                                <div className="inline-flex items-center gap-2 px-6 py-2.5 bg-white/40 backdrop-blur-xl border border-white/60 shadow-lg shadow-blue-100/50 rounded-full text-sm font-bold text-blue-700">
                                    <Sparkles size={18} className="text-blue-500" />
                                    المنصة التعليمية المتكاملة
                                </div>
                            </motion.div>

                            <motion.h1 variants={fadeInUp as any} className="text-6xl md:text-8xl font-extrabold mb-8 leading-[1.15] text-slate-900 tracking-tight">
                                ارتقِ بمستواك الأكاديمي مع <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-l from-blue-600 via-blue-400 to-blue-900 relative inline-block mt-4">
                                    ProjectsVU
                                    <svg className="absolute w-full h-4 -bottom-2 left-0 text-blue-300 opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                                        <path d="M0 5 Q 50 15 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
                                    </svg>
                                </span>
                            </motion.h1>

                            <motion.p variants={fadeInUp as any} className="text-slate-700/80 text-xl md:text-2xl max-w-3xl mx-auto mb-14 leading-relaxed font-medium">
                                كل ما تحتاجه للنجاح في مكان واحد. تصفح آلاف الملخصات والفيديوهات، تواصل مع نخبة من الأساتذة، واضمن قبولك عبر خدمة المفاضلة.
                            </motion.p>

                            {/* أزرار التفاعل */}
                            <motion.div variants={fadeInUp as any} className="flex flex-wrap justify-center gap-6">
                                <Button
                                    variant="vibrant"
                                    className="px-8 py-5 text-xl bg-gradient-to-l from-blue-600 to-blue-900 hover:from-blue-400 hover:to-blue-900 text-white shadow-2xl shadow-blue-500/30 rounded-2xl transition-all flex items-center gap-3 group"
                                    onClick={() => navigate('/courses')}
                                >
                                    تصفح الدورات والملخصات
                                    <ArrowLeft size={24} className="group-hover:-translate-x-2 transition-transform duration-300" />
                                </Button>

                                <Button
                                    variant="outline"
                                    className="px-8 py-5 text-xl bg-white/40 backdrop-blur-xl border border-white/60 text-slate-700 hover:bg-white/80 hover:text-blue-600 hover:shadow-xl rounded-2xl transition-all flex items-center gap-3"
                                    onClick={() => navigate('/register')}
                                >
                                    <Briefcase size={24} />
                                 انضم إلينا كمعلم أو طالب
                                </Button>

                                {user && (
                                    <Button
                                        variant="primary"
                                        className="px-8 py-5 text-xl bg-gradient-to-l from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white shadow-2xl shadow-emerald-500/30 rounded-2xl transition-all flex items-center gap-2"
                                        onClick={() => navigate('/mufadala')}
                                    >
                                        <GraduationCap size={24} />
                                        التسجيل في المفاضلة
                                    </Button>
                                )}
                            </motion.div>
                        </motion.div>
                    </section>

                    {/* Services Section */}
                    <section className="px-[8%] py-32 relative z-10 bg-white/20 backdrop-blur-[40px] border-t border-white/40 shadow-[0_-20px_50px_rgba(0,0,0,0.02)]">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-100px" }}
                            variants={staggerContainer}
                            className="text-center mb-20"
                        >
                            <motion.h2 variants={fadeInUp as any} className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
                                خدماتنا التعليمية <span className="text-blue-600">الشاملة</span>
                            </motion.h2>
                            <motion.p variants={fadeInUp as any} className="text-slate-600/90 max-w-2xl mx-auto text-xl font-medium">
                                صممنا منصتنا لتلبي كافة احتياجاتك الأكاديمية والمهنية بأعلى معايير الجودة والاحترافية.
                            </motion.p>
                        </motion.div>

                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: "-50px" }}
                            variants={staggerContainer}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                        >
                            <ServiceCard
                                icon={<FileText className="text-blue-500" size={32} />}
                                title="ملخصات شاملة"
                                desc="مكتبة ضخمة ومتجددة من الملخصات الدراسية المنسقة لتسهيل دراستك ومراجعتك قبل الامتحانات."
                                bgColor="bg-blue-100/50"
                                borderColor="group-hover:border-blue-300"
                            />
                            <ServiceCard
                                icon={<Video className="text-blue-500" size={32} />}
                                title="فيديوهات تعليمية"
                                desc="شروحات مرئية مبسطة وعالية الجودة للمواد الدراسية الصعبة لتضمن فهمك الكامل للمقررات."
                                bgColor="bg-blue-100/50"
                                borderColor="group-hover:border-blue-300"
                            />
                            <ServiceCard
                                icon={<Users className="text-blue-500" size={32} />}
                                title="نخبة من الأساتذة"
                                desc="تعلم على يد كادر تعليمي متميز وأساتذة متخصصين مستعدين للإجابة على استفساراتك الأكاديمية."
                                bgColor="bg-blue-100/50"
                                borderColor="group-hover:border-blue-300"
                            />
                            <ServiceCard
                                icon={<GraduationCap className="text-emerald-500" size={32} />}
                                title="التسجيل في المفاضلة"
                                desc="نساعدك خطوة بخطوة في اختيار وترتيب رغباتك الجامعية لضمان حصولك على القبول الأمثل."
                                bgColor="bg-emerald-100/50"
                                borderColor="group-hover:border-emerald-300"
                            />
                            <ServiceCard
                                icon={<PlayCircle className="text-rose-500" size={32} />}
                                title="دورات تدريبية"
                                desc="سجل في دوراتنا التخصصية لاكتساب مهارات جديدة ورفع مستواك الأكاديمي والمهني."
                                bgColor="bg-rose-100/50"
                                borderColor="group-hover:border-rose-300"
                            />
                            <ServiceCard
                                icon={<Briefcase className="text-amber-500" size={32} />}
                                title="فرص التدريس"
                                desc="هل تملك الشغف والخبرة؟ انضم إلى كادرنا كمعلم وابدأ بمشاركة معرفتك مع آلاف الطلاب."
                                bgColor="bg-amber-100/50"
                                borderColor="group-hover:border-amber-300"
                            />
                        </motion.div>
                    </section>
                </main>

                <Footer />
            </div>

            {/* نافذة تسجيل الدخول (Glassmorphism Login Modal) */}
            <AnimatePresence>
                {isLoginOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsLoginOpen(false)}
                            className="absolute inset-0 bg-slate-900/30 backdrop-blur-md"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 30 }}
                            animate={{ scale: 1, opacity: 1, y: 0, transition: { type: "spring", stiffness: 350, damping: 25 } }}
                            exit={{ scale: 0.9, opacity: 0, y: 30 }}
                            className="relative w-full max-w-md bg-white/70 backdrop-blur-2xl rounded-[2.5rem] p-10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] border border-white"
                        >
                            <button
                                onClick={() => setIsLoginOpen(false)}
                                className="absolute top-6 left-6 p-2 text-slate-400 hover:text-slate-900 hover:bg-white/80 rounded-full transition-all"
                            >
                                <X size={22} />
                            </button>

                            <div className="text-center mb-8 pt-4">
                                <h2 className="text-3xl font-black text-slate-900 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">تسجيل الدخول</h2>
                                <p className="text-slate-500 mt-3 font-medium text-lg">مرحباً بك مجدداً في منصتك</p>
                            </div>

                            <form className="space-y-6">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">البريد الإلكتروني</label>
                                    <input
                                        type="email"
                                        className="w-full p-4 bg-white/50 backdrop-blur-sm border border-slate-200/60 rounded-2xl outline-none text-slate-800 placeholder-slate-400 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all"
                                        placeholder="student@example.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-2">كلمة المرور</label>
                                    <input
                                        type="password"
                                        className="w-full p-4 bg-white/50 backdrop-blur-sm border border-slate-200/60 rounded-2xl outline-none text-slate-800 placeholder-slate-400 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all"
                                        placeholder="••••••••"
                                    />
                                </div>

                                <div className="flex justify-between items-center text-sm font-bold">
                                    <a href="#" className="text-blue-600 hover:text-blue-800 transition-colors">نسيت كلمة المرور؟</a>
                                </div>

                                <Button variant="vibrant" className="w-full py-4 text-xl font-bold bg-gradient-to-l from-blue-600 to-blue-600 hover:from-blue-700 hover:to-blue-700 text-white rounded-2xl shadow-xl shadow-blue-500/30 transition-all mt-6">
                                    دخول
                                </Button>
                            </form>

                            <div className="mt-8 text-center text-base border-t border-slate-200/50 pt-6">
                                <p className="text-slate-500 font-medium">ليس لديك حساب؟ <a href="/register" className="text-blue-600 font-bold hover:text-blue-800 transition-colors">سجل الآن مجاناً</a></p>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

// مكون البطاقة المحسن بأسلوب (Glassmorphism)
const ServiceCard = ({ icon, title, desc, bgColor, borderColor }: { icon: React.ReactNode, title: string, desc: string, bgColor: string, borderColor: string }) => (
    <motion.div
        variants={cardVariants as any}
        whileHover="hover"
        className={`bg-white/50 backdrop-blur-xl p-8 rounded-3xl text-right border border-white/60 cursor-pointer group relative overflow-hidden transition-colors ${borderColor}`}
    >
        {/* تأثير التوهج الخلفي للبطاقة */}
        <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/40 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className={`w-16 h-16 rounded-2xl ${bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-sm border border-white/50`}>
            {icon}
        </div>
        <h3 className="text-slate-900 font-extrabold text-2xl mb-4 group-hover:text-blue-600 transition-colors relative z-10">{title}</h3>
        <p className="text-slate-600/90 text-base leading-relaxed font-medium relative z-10">{desc}</p>
    </motion.div>
);

export default Home;
