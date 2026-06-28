import { motion } from 'framer-motion';
import { Clock, CheckCircle2, FileText, ShieldAlert, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

const WaitingApproval = () => {
    // هذه الخطوات تحاكي ما تفعله الشركات الاحترافية
    const steps = [
        { id: 1, label: 'إنشاء الحساب', status: 'completed' },
        { id: 2, label: 'تأكيد البريد الإلكتروني', status: 'completed' },
        { id: 3, label: 'تدقيق السيرة الذاتية والبيانات', status: 'current' },
        { id: 4, label: 'تفعيل صلاحيات المستشار', status: 'upcoming' },
    ];

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6" dir="rtl">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl w-full bg-white rounded-[2.5rem] shadow-2xl shadow-blue-100/50 border border-gray-100 overflow-hidden"
            >
                <div className="bg-[#0f172a] p-10 text-center text-white relative">
                    <div className="absolute top-4 right-6 opacity-10">
                        <FileText size={120} />
                    </div>
                    <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 3 }}
                        className="w-20 h-20 bg-blue-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/20"
                    >
                        <Clock size={40} />
                    </motion.div>
                    <h1 className="text-3xl font-black mb-2 font-tajawal">طلبك قيد التدقيق</h1>
                    <p className="text-blue-200 text-sm font-medium">نحن نراجع بياناتك لضمان تقديم أفضل تجربة تعليمية</p>
                </div>

                <div className="p-8 md:p-12">
                    {/* نظام الخطوات الاحترافي */}
                    <div className="space-y-8 mb-10">
                        {steps.map((step, idx) => (
                            <div key={step.id} className="flex items-start gap-4">
                                <div className="flex flex-col items-center">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 
                                        ${step.status === 'completed' ? 'bg-green-500 border-green-500 text-white' :
                                            step.status === 'current' ? 'border-blue-500 text-blue-500 animate-pulse' :
                                                'border-gray-200 text-gray-300'}`}
                                    >
                                        {step.status === 'completed' ? <CheckCircle2 size={18} /> : <span className="text-xs">{step.id}</span>}
                                    </div>
                                    {idx !== steps.length - 1 && <div className="w-0.5 h-8 bg-gray-100 mt-2"></div>}
                                </div>
                                <div className="pt-1">
                                    <h3 className={`font-bold text-sm ${step.status === 'upcoming' ? 'text-gray-400' : 'text-gray-800'}`}>
                                        {step.label}
                                    </h3>
                                    {step.status === 'current' && (
                                        <p className="text-xs text-blue-600 mt-1 font-medium">يستغرق عادةً 24 - 48 ساعة عمل</p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4 mb-8 flex gap-3 items-start">
                        <ShieldAlert className="text-amber-600 shrink-0" size={20} />
                        <p className="text-xs text-amber-800 leading-relaxed">
                            <strong>ملاحظة:</strong> يمكنك استخدام الموقع كطالب حالياً، ولكن لن تظهر لك أدوات "المعلم" إلا بعد الموافقة النهائية.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Link to="/" className="flex items-center justify-center gap-2 py-4 bg-gray-100 text-gray-700 rounded-2xl font-bold hover:bg-gray-200 transition-all text-sm">
                            <Home size={18} /> الرئيسية
                        </Link>
                        <button onClick={() => window.location.reload()} className="py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 text-sm">
                            تحديث الحالة
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default WaitingApproval;