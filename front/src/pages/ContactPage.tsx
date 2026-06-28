import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Send, CheckCircle2 } from 'lucide-react';

const ContactPage = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // هنا يمكنك إضافة منطق إرسال البيانات إلى API
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 5000); // إخفاء رسالة النجاح بعد 5 ثوانٍ
    };

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8" dir="rtl">
            <div className="max-w-6xl mx-auto">

                {/* العنوان ورأس الصفحة */}
                <div className="text-center mb-16">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl font-black text-slate-900 mb-4"
                    >
                        يسعدنا تواصلك معنا
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-slate-600 max-w-2xl mx-auto"
                    >
                        لديك استفسار، اقتراح، أو واجهت مشكلة؟ فريقنا جاهز للرد عليك في أقرب وقت ممكن.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* معلومات التواصل الجانبية */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="space-y-6"
                    >
                        <ContactCard
                            icon={<Mail className="text-blue-600" />}
                            title="البريد الإلكتروني"
                            detail="projectssvu@gmail.com"
                            subDetail="نرد عادةً خلال 24 ساعة"
                        />
                        <ContactCard
                            icon={<Phone className="text-green-600" />}
                            title="رقم الهاتف"
                            detail="+966 50 000 0000"
                            subDetail="متاح من 9 صباحاً حتى 5 مساءً"
                        />
                    
                    </motion.div>

                    {/* نموذج المراسلة */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="lg:col-span-2 bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-8 border border-slate-100"
                    >
                        {isSubmitted ? (
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12"
                            >
                                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                                    <CheckCircle2 size={48} />
                                </div>
                                <h3 className="text-2xl font-bold text-slate-800">تم إرسال رسالتك بنجاح!</h3>
                                <p className="text-slate-500">شكراً لتواصلك معنا، سيتصل بك فريقنا قريباً.</p>
                                <button
                                    onClick={() => setIsSubmitted(false)}
                                    className="text-blue-600 font-bold hover:underline"
                                >
                                    إرسال رسالة أخرى
                                </button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700 mr-2">الاسم الكامل</label>
                                        <input required type="text" placeholder="مثال: أحمد محمد" className="w-full p-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700 mr-2">البريد الإلكتروني</label>
                                        <input required type="email" placeholder="name@example.com" className="w-full p-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all" />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 mr-2">موضوع الرسالة</label>
                                    <select className="w-full p-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all">
                                        <option>استفسار عام</option>
                                        <option>مشكلة تقنية</option>
                                        <option>اقتراح تطوير</option>
                                        <option>أخرى</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-slate-700 mr-2">رسالتك</label>
                                    <textarea required rows={5} placeholder="كيف يمكننا مساعدتك؟" className="w-full p-4 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all"></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black flex items-center justify-center gap-3 hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 active:scale-[0.98]"
                                >
                                    <Send size={20} className="rotate-180" />
                                    إرسال الرسالة
                                </button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

// مكون بطاقة التواصل الصغيرة
const ContactCard = ({ icon, title, detail, subDetail }: any) => (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 flex gap-4 items-start shadow-sm hover:shadow-md transition-shadow">
        <div className="p-3 bg-slate-50 rounded-xl">
            {icon}
        </div>
        <div>
            <h4 className="font-bold text-slate-800 text-sm mb-1">{title}</h4>
            <p className="text-blue-600 font-bold text-sm mb-1" dir="ltr">{detail}</p>
            <p className="text-slate-400 text-xs">{subDetail}</p>
        </div>
    </div>
);

export default ContactPage;