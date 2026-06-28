import { Shield, Eye, Lock, FileText } from 'lucide-react';

const PrivacyPolicy = () => {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 py-16 px-[6%] md:px-[8%]" dir="rtl">
            <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-3xl border border-slate-100 shadow-sm space-y-8">

                <div className="border-b border-slate-100 pb-6 text-center sm:text-right flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900">سياسة الخصوصية</h1>
                        <p className="text-xs text-slate-400 mt-1">آخر تحديث: {new Date().toLocaleDateString('ar-EG')}</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto sm:mx-0">
                        <Shield size={24} />
                    </div>
                </div>

                <p className="text-sm text-slate-500 leading-relaxed">
                    نحن في <span className="font-bold text-slate-800">ProjectsVU</span> نولي أهمية قصوى لحماية خصوصية بياناتك الشخصية. توضح هذه الصفحة كيفية جمع بياناتك، استخدامها، وحمايتها عند استخدام منصتنا.
                </p>

                <div className="space-y-6">
                    <div className="flex gap-4 items-start">
                        <div className="text-blue-500 mt-1"><Eye size={20} /></div>
                        <div className="space-y-1">
                            <h3 className="font-bold text-slate-800">1. البيانات التي نجمعها</h3>
                            <p className="text-slate-500 text-sm leading-relaxed">
                                نجمع المعلومات التي تزودنا بها عند إنشاء حساب، مثل الاسم، البريد الإلكتروني، رقم الهاتف، والبيانات الأكاديمية. كما نجمع بيانات عمليات الشراء والطلبات التي تقوم بها عبر المنصة بشكل مشفر.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-4 items-start">
                        <div className="text-blue-500 mt-1"><FileText size={20} /></div>
                        <div className="space-y-1">
                            <h3 className="font-bold text-slate-800">2. كيف نستخدم بياناتك</h3>
                            <p className="text-slate-500 text-sm leading-relaxed">
                                نستخدم البيانات لتقديم خدماتنا التعليمية، معالجة اشتراكاتك، تفعيل الدورات، والتواصل معك لإرسال التحديثات أو الرد على استفساراتك في مركز الدعم الفني.
                            </p>
                        </div>
                    </div>

                    <div className="flex gap-4 items-start">
                        <div className="text-blue-500 mt-1"><Lock size={20} /></div>
                        <div className="space-y-1">
                            <h3 className="font-bold text-slate-800">3. حماية ومشاركة البيانات</h3>
                            <p className="text-slate-500 text-sm leading-relaxed">
                                نحن ملتزمون بتطبيق أعلى معايير الأمان البرمجية لحماية بياناتك من الاختراق. نؤكد أننا لا نقوم ببيع، تأجير، أو مشاركة بياناتك الشخصية مع أي أطراف ثالثة لأغراض تسويقية نهائياً.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default PrivacyPolicy;