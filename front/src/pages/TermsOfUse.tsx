import { Scale, Info, AlertCircle, CheckCircle2 } from 'lucide-react';

const TermsOfUse = () => {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 py-16 px-[6%] md:px-[8%]" dir="rtl">
            <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-3xl border border-slate-100 shadow-sm space-y-8">

                <div className="border-b border-slate-100 pb-6 text-center sm:text-right flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900">شروط الاستخدام</h1>
                        <p className="text-xs text-slate-400 mt-1">يرجى قراءة هذه الشروط بعناية قبل استخدام المنصة.</p>
                    </div>
                    <div className="w-12 h-12 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mx-auto sm:mx-0">
                        <Scale size={24} />
                    </div>
                </div>

                <div className="space-y-6 text-sm text-slate-500 leading-relaxed">

                    <div className="space-y-2">
                        <h3 className="font-bold text-slate-800 flex items-center gap-2"><Info size={18} className="text-blue-500" /> 1. قبول الشروط</h3>
                        <p>بمجرد إنشائك لحساب أو استخدامك لأي جزء من منصة ProjectsVU، فإنك توافق تماماً على الالتزام بجميع الشروط والأحكام المذكورة هنا.</p>
                    </div>

                    <div className="space-y-2">
                        <h3 className="font-bold text-slate-800 flex items-center gap-2"><CheckCircle2 size={18} className="text-blue-500" /> 2. حساب المستخدم ومسؤوليته</h3>
                        <p>يجب على المستخدم تقديم معلومات دقيقة وصحيحة عند التسجيل، وهو المسؤول الحصري عن الحفاظ على سرية بيانات حسابه وكلمة المرور، ويُمنع منعاً باتاً مشاركة الحساب مع أشخاص آخرين.</p>
                    </div>

                    <div className="space-y-2">
                        <h3 className="font-bold text-slate-800 flex items-center gap-2"><AlertCircle size={18} className="text-blue-500" /> 3. الملكية الفكرية وحقوق النشر</h3>
                        <p>جميع المواد التعليمية، الفيديوهات، الملفات والشروحات المتاحة داخل المنصة هي ملكية فكرية خاصة بـ ProjectsVU ومدرسيها. يمنع منعاً باتاً تسجيل، إعادة إنتاج، أو إعادة نشر هذا المحتوى خارج المنصة تحت طائلة المسؤولية القانونية وحظر الحساب فوراً.</p>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default TermsOfUse;