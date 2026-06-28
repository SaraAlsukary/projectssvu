// src/pages/Registration.tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion'; // للتحريك السلس بين الخطوات
import { CheckCircle, ArrowLeft, Upload } from 'lucide-react';
import { Link } from 'react-router-dom';

const Registration: React.FC = () => {
    const [step, setStep] = useState(1);
    const [isSubmitted, setIsSubmitted] = useState(false);

    // دوال التنقل
    const nextStep = () => setStep((prev) => prev + 1);
    const prevStep = () => setStep((prev) => prev - 1);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // هنا يتم استدعاء API لارافل لاحقاً
        setIsSubmitted(true);
    };

    return (
        <div className="min-h-screen bg-[#F4F7F6] flex flex-col font-cairo" dir="rtl">
            {/* Header الصغير */}
            <header className="bg-white/95 p-4 shadow-sm flex justify-between items-center px-[8%]">
                <div className="font-bold text-[#0047AB]">ProjectsVU</div>
                <nav className="flex gap-6">
                    <Link to="/" className="text-gray-700 hover:text-[#007BFF]">الرئيسية</Link>
                    <Link to="/registration" className="text-[#007BFF] font-bold">المفاضلة</Link>
                </nav>
            </header>

            <section className="flex-grow flex justify-center items-center p-6 relative">
                <div className="w-full max-w-2xl bg-white/90 backdrop-blur-md p-8 rounded-3xl shadow-2xl z-10">
                    {!isSubmitted ? (
                        <>
                            <h2 className="text-center text-2xl font-black text-[#0047AB] mb-8">طلب تسجيل مفاضلة</h2>

                            {/* شريط التقدم */}
                            <div className="relative flex justify-between mb-10">
                                <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -translate-y-1/2 z-0" />
                                <div
                                    className="absolute top-1/2 right-0 h-1 bg-[#007BFF] transition-all duration-500 -translate-y-1/2 z-0"
                                    style={{ width: `${(step - 1) * 50}%` }}
                                />
                                {[1, 2, 3].map((s) => (
                                    <div key={s} className={`relative z-10 px-4 py-1 rounded-full text-sm font-bold transition-colors ${step >= s ? 'bg-[#0047AB] text-white' : 'bg-gray-200 text-gray-500'}`}>
                                        {s === 1 ? 'البيانات' : s === 2 ? 'الوثائق' : 'الدفع'}
                                    </div>
                                ))}
                            </div>

                            <form onSubmit={handleSubmit}>
                                <AnimatePresence mode="wait">
                                    {step === 1 && (
                                        <motion.div
                                            key="step1"
                                            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                                            className="space-y-4"
                                        >
                                            <FormGroup label="الاسم الثلاثي" type="text" placeholder="أدخل اسمك الكامل" required />
                                            <FormGroup label="معدل البكالوريا (%)" type="number" placeholder="مثال: 85.50" required />
                                            <FormGroup label="رقم الواتساب" type="tel" placeholder="09xxxxxxxx" required />
                                            <div className="flex justify-end pt-4">
                                                <button type="button" onClick={nextStep} className="bg-[#0047AB] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#007BFF] flex items-center gap-2">
                                                    الخطوة التالية <ArrowLeft size={18} />
                                                </button>
                                            </div>
                                        </motion.div>
                                    )}

                                    {step === 2 && (
                                        <motion.div
                                            key="step2"
                                            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                                            className="space-y-4"
                                        >
                                            <UploadGroup label="صورة مصدقة البكالوريا" />
                                            <div className="grid grid-cols-2 gap-4">
                                                <UploadGroup label="صورة الهوية (الوجه)" />
                                                <UploadGroup label="صورة الهوية (القفا)" />
                                            </div>
                                            <UploadGroup label="صورة شخصية" />
                                            <div className="flex justify-between pt-4">
                                                <button type="button" onClick={prevStep} className="bg-gray-200 text-gray-700 px-8 py-3 rounded-xl font-bold">السابق</button>
                                                <button type="button" onClick={nextStep} className="bg-[#0047AB] text-white px-8 py-3 rounded-xl font-bold">التالي</button>
                                            </div>
                                        </motion.div>
                                    )}

                                    {step === 3 && (
                                        <motion.div
                                            key="step3"
                                            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
                                            className="space-y-4"
                                        >
                                            <div className="bg-blue-50 p-6 rounded-2xl border border-dashed border-[#0047AB] text-center">
                                                <p className="text-gray-600 mb-2">المبلغ الإجمالي للتحويل:</p>
                                                <strong className="text-3xl text-[#00C853]">75,000 ل.س</strong>
                                                <p className="mt-4 text-sm">عبر <span className="font-bold">شام كاش</span> إلى الرقم:</p>
                                                <h3 className="text-xl font-mono text-[#0047AB] tracking-widest mt-1">0988 123 456</h3>
                                            </div>
                                            <UploadGroup label="صورة إشعار التحويل" />
                                            <div className="flex justify-between pt-4">
                                                <button type="button" onClick={prevStep} className="bg-gray-200 text-gray-700 px-8 py-3 rounded-xl font-bold">السابق</button>
                                                <button type="submit" className="bg-[#00C853] text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-[#00C853]/30">إتمام التسجيل ✔</button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </form>
                        </>
                    ) : (
                        <div className="text-center py-10 space-y-6">
                            <div className="text-[#00C853] flex justify-center"><CheckCircle size={80} /></div>
                            <h3 className="text-3xl font-bold text-[#00C853]">تم استلام طلبك بنجاح!</h3>
                            <p className="text-gray-600">سيتم مراجعة البيانات ومراسلتك عبر واتساب قريباً.</p>
                            <Link to="/" className="inline-block bg-[#0047AB] text-white px-10 py-3 rounded-full font-bold">العودة للرئيسية</Link>
                        </div>
                    )}
                </div>
            </section>

            <footer className="bg-[#0047AB] text-white py-4 text-center text-sm">
                جميع الحقوق محفوظة &copy; 2026 | فريق TechMind
            </footer>
        </div>
    );
};

// مكونات صغيرة مساعدة لتقليل تكرار الكود
const FormGroup = ({ label, ...props }: any) => (
    <div className="flex flex-col gap-2 text-right">
        <label className="text-sm font-bold text-gray-700">{label}</label>
        <input {...props} className="w-full p-3 rounded-xl border-2 border-gray-100 bg-gray-50 focus:border-[#0047AB] focus:bg-white outline-none transition-all" />
    </div>
);

const UploadGroup = ({ label }: { label: string }) => (
    <div className="flex flex-col gap-2 text-right">
        <label className="text-sm font-bold text-gray-700">{label}</label>
        <div className="relative group cursor-pointer border-2 border-dashed border-gray-300 rounded-xl p-4 bg-gray-50 hover:bg-white hover:border-[#0047AB] transition-all">
            <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" />
            <div className="flex items-center justify-center gap-2 text-gray-400 group-hover:text-[#0047AB]">
                <Upload size={18} />
                <span className="text-sm italic">اختر ملفاً...</span>
            </div>
        </div>
    </div>
);

export default Registration;