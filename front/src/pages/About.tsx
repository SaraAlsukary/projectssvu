import { GraduationCap, Users, Target, ShieldCheck, Award } from 'lucide-react';

const About = () => {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 py-16 px-[6%] md:px-[8%]" dir="rtl">
            <div className="max-w-5xl mx-auto space-y-16">

                {/* الجزء العلوي: ترويسة الصفحة */}
                <div className="text-center space-y-4">
                    <span className="text-sm font-bold text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full">من نحن</span>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">منصة ProjectsVU التعليمية</h1>
                    <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
                        نحن منصة رائدة تهدف إلى تذليل العقبات الأكاديمية والتقنية أمام الطلاب الجامعيين في سورية وخارجها، لتمكينهم من التميز والنجاح.
                    </p>
                </div>

                {/* جزء الإحصائيات الفخم */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center">
                    <div>
                        <div className="text-3xl font-black text-blue-600">+10K</div>
                        <div className="text-sm text-slate-500 mt-1">طالب نشط</div>
                    </div>
                    <div>
                        <div className="text-3xl font-black text-blue-600">+50</div>
                        <div className="text-sm text-slate-500 mt-1">مدرس خبير</div>
                    </div>
                    <div>
                        <div className="text-3xl font-black text-blue-600">+120</div>
                        <div className="text-sm text-slate-500 mt-1">دورة تدريبية</div>
                    </div>
                    <div>
                        <div className="text-3xl font-black text-blue-600">%98</div>
                        <div className="text-sm text-slate-500 mt-1">نسبة رضا الطلاب</div>
                    </div>
                </div>

                {/* شبكة الرؤية والرسالة */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                            <Target size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900">رؤيتنا</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            أن نكون الوجهة الأولى والآمنة لكل طالب جامعي يبحث عن محتوى تعليمي ذو جودة عالية، ودعم مستمر يواكب متطلبات سوق العمل المعاصر.
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-4">
                        <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">
                            <GraduationCap size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900">رسالتنا</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            توفير بيئة تعليمية تفاعلية تجمع بين أفضل المدرسين والطلاب، مع تقديم أدوات تقنية متطورة تبسط التجربة التعليمية وتجعلها ممتعة ومثمرة.
                        </p>
                    </div>
                </div>

                {/* قيمنا الأساسية */}
                <div className="space-y-6">
                    <h3 className="text-2xl font-bold text-slate-900 text-center">قيمنا الأساسية</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { icon: <ShieldCheck />, title: "الأمان والموثوقية", desc: "نضمن بيئة آمنة للمدفوعات وحماية بيانات الطلاب والمعلمين بالكامل." },
                            { icon: <Award />, title: "الجودة الأكاديمية", desc: "نختار المدرسين بعناية لضمان تقديم شروحات ومحتوى علمي متميز ومبسط." },
                            { icon: <Users />, title: "التركيز على الطالب", desc: "نجاح الطالب هو هدفنا الأسمى، ونوفر له الدعم الفني ومركز الاستفسارات على مدار الساعة." }
                        ].map((item, index) => (
                            <div key={index} className="bg-white p-6 rounded-2xl border border-slate-100 text-center space-y-3">
                                <div className="text-blue-600 flex justify-center">{item.icon}</div>
                                <h4 className="font-bold text-slate-800">{item.title}</h4>
                                <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default About;