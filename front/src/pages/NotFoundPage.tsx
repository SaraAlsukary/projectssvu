import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, ArrowRight, Search } from 'lucide-react';

const NotFoundPage = () => {
    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6" dir="rtl">
            <div className="max-w-2xl w-full text-center">
                {/* الجزء العلوي: الرقم والحركة */}
                <div className="relative">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-[150px] md:text-[200px] font-black text-slate-200 select-none"
                    >
                        404
                    </motion.h1>

                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 100, delay: 0.2 }}
                        className="absolute inset-0 flex items-center justify-center"
                    >
                        <div className="bg-blue-600 text-white px-6 py-2 rounded-full shadow-xl font-bold text-lg md:text-2xl transform rotate-3">
                            أوبس! الصفحة مفقودة
                        </div>
                    </motion.div>
                </div>

                {/* النص التوضيحي */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="mt-8 space-y-4"
                >
                    <h2 className="text-3xl font-bold text-slate-800">يبدو أنك ضللت الطريق...</h2>
                    <p className="text-slate-500 max-w-md mx-auto leading-relaxed">
                        الصفحة التي تبحث عنها غير موجودة أو ربما تم نقلها إلى رابط جديد. لا تقلق، يمكنك العودة والبدء من جديد.
                    </p>
                </motion.div>

                {/* أزرار التوجيه */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mt-10 flex flex-col md:flex-row gap-4 justify-center items-center"
                >
                    <Link
                        to="/"
                        className="group flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
                    >
                        <Home size={20} />
                        العودة للرئيسية
                    </Link>

                    <Link
                        to="/contact"
                        className="flex items-center gap-2 bg-white text-slate-600 border border-slate-200 px-8 py-4 rounded-2xl font-bold hover:bg-slate-50 transition-all"
                    >
                        تبليغ عن مشكلة
                        <ArrowRight size={20} className="rotate-180" />
                    </Link>
                </motion.div>

                {/* شريط البحث السريع (اختياري) */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    transition={{ delay: 0.8 }}
                    className="mt-16 flex items-center justify-center gap-4 text-slate-400"
                >
                    <div className="h-[1px] w-12 bg-slate-300"></div>
                    <Search size={18} />
                    <span className="text-sm font-medium">جرب البحث عما تريده</span>
                    <div className="h-[1px] w-12 bg-slate-300"></div>
                </motion.div>
            </div>

            {/* عناصر خلفية عشوائية للجمالية */}
            <div className="fixed top-20 left-20 w-32 h-32 bg-blue-100 rounded-full blur-3xl opacity-50 -z-10 animate-pulse"></div>
            <div className="fixed bottom-20 right-20 w-40 h-40 bg-indigo-100 rounded-full blur-3xl opacity-50 -z-10"></div>
        </div>
    );
};

export default NotFoundPage;