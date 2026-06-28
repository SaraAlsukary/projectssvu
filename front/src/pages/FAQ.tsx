import  { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const faqs = [
        { q: "كيف يمكنني الاشتراك في دورة تدريبية؟", a: "يمكنك تصفح الدورات المتاحة، والضغط على زر 'اشترك الآن'، وسيتم نقلك لإنشاء طلب شراء؛ بعد الدفع عبر بوابة الدفع المعتمدة (مثل شام كاش)، سيتم تفعيل الدورة في حسابك تلقائياً." },
        { q: "هل الشهادات الممنوحة من المنصة معترف بها؟", a: "منصتنا تقدم دورات تدريبية تخصصية لرفع كفاءة الطلاب الأكاديمية والعملية، ونمنح شهادات إتمام تثبت اجتيازك للمادة التدريبية بنجاح مما يدعم سيرتك الذاتية." },
        { q: "كيف يمكنني التواصل مع الدعم الفني في حال واجهت مشكلة؟", a: "يمكنك التواصل معنا مباشرة عبر صفحة 'الدعم الفني' وإرسال تذكرة، أو من خلال رقم الواتساب الموضح في أسفل الصفحة، أو عبر مركز الاستفسارات المتاح في حسابك." },
        { q: "أنا مدرس، كيف يمكنني الانضمام لفريق العمل؟", a: "نرحب دائماً بالخبرات! يمكنك التقديم عبر رابط 'انضم كمعلم' في الصفحة الرئيسية، ورفع سيرتك الذاتية وتفاصيل خبرتك، وسيقوم فريق الإدارة بمراجعة طلبك والتواصل معك." },
        { q: "هل يمكنني استعادة أموالي بعد الاشتراك؟", a: "تخضع سياسة الاسترجاع للشروط والأحكام الخاصة بالمنصة؛ في حال وجود خلل تقني موثق يمنعك من الوصول للدورة، يمكنك التواصل مع الدعم خلال 24 ساعة من الشراء لبحث طلبك." }
    ];

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 py-16 px-[6%] md:px-[8%]" dir="rtl">
            <div className="max-w-3xl mx-auto space-y-8">

                <div className="text-center space-y-3">
                    <div className="text-blue-600 flex justify-center mb-2"><HelpCircle size={36} /></div>
                    <h1 className="text-3xl font-black text-slate-900">الأسئلة الشائعة</h1>
                    <p className="text-slate-500 text-sm">إليك الأجوبة على أكثر الاستفسارات التي يطرحها الطلاب والمدرسون.</p>
                </div>

                <div className="space-y-4 pt-6">
                    {faqs.map((faq, index) => {
                        const isOpen = activeIndex === index;
                        return (
                            <div key={index} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden transition-all">
                                <button
                                    onClick={() => setActiveIndex(isOpen ? null : index)}
                                    className="w-full p-5 flex items-center justify-between font-bold text-slate-800 text-right hover:bg-slate-50/50 transition-colors gap-4"
                                >
                                    <span>{faq.q}</span>
                                    <motion.span animate={{ rotate: isOpen ? 180 : 0 }} className="text-slate-400">
                                        <ChevronDown size={18} />
                                    </motion.span>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <div className="p-5 pt-0 text-sm text-slate-500 border-t border-slate-50 leading-relaxed bg-slate-50/30">
                                                {faq.a}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>

            </div>
        </div>
    );
};

export default FAQ;