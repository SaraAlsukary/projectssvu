import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FileText, UploadCloud, CheckCircle, Lock, AlertCircle, Info,  ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '../components/ui/Button';
import Navbar from '../components/templates/Navbar';
import Footer from '../components/templates/Footer';
import { useAuthContext } from '../context/AuthContext';
import api from '../api/axiosConfig';
import { toast } from 'react-hot-toast';

const MufadalaApply: React.FC = () => {
    const navigate = useNavigate();
    const { user } = useAuthContext();

    // حالات الصفحة وإدارة الخطوات (form = ملء البيانات، payment = بوابة شام كاش)
    const [isLoading, setIsLoading] = useState(true);
    const [isMufadalaOpen, setIsMufadalaOpen] = useState(false);
    const [application, setApplication] = useState<any>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [currentStep, setCurrentStep] = useState<'form' | 'payment'>('form');

    // بيانات الفورم والدفع
    const [formData, setFormData] = useState({
        program_name: '',
        high_school_score: '',
        high_school_branch: 'علمي',
    });
    const [shamCashNumber, setShamCashNumber] = useState('');
    const [shamCashPin, setShamCashPin] = useState('');

    // ملفات الفورم
    const [files, setFiles] = useState<{
        id_photo: File | null;
        personal_photo: File | null;
        certificate_photo: File | null;
    }>({
        id_photo: null,
        personal_photo: null,
        certificate_photo: null,
    });

    // جلب حالة المفاضلة وحالة طلب الطالب عند تحميل الصفحة
    useEffect(() => {
        const fetchMufadalaData = async () => {
            try {
                const statusRes = await api.get('/mufadala/status');
                setIsMufadalaOpen(statusRes.data.is_open);

                if (user) {
                    const myStatusRes = await api.get('/mufadalas/student');
                    if (myStatusRes.data && myStatusRes.data.application) {
                        setApplication(myStatusRes.data.application);
                    }
                }
            } catch (error) {
                console.error("Error fetching mufadala status:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchMufadalaData();
    }, [user]);

    // معالجة اختيار الملفات
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, fieldName: keyof typeof files) => {
        if (e.target.files && e.target.files[0]) {
            setFiles({ ...files, [fieldName]: e.target.files[0] });
        }
    };

    // الانتقال إلى خطوة الدفع بعد التحقق من البيانات الأولية
    const proceedToPayment = (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.program_name || formData.program_name === 'all') {
            toast.error("يرجى اختيار التخصص المطلوب");
            return;
        }
        if (!files.id_photo || !files.personal_photo || !files.certificate_photo) {
            toast.error("يرجى إرفاق جميع الملفات المطلوبة قبل الانتقال للدفع");
            return;
        }

        setCurrentStep('payment');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // إرسال الطلب النهائي بعد إدخال بيانات شام كاش
    const handleFinalSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!shamCashNumber || !shamCashPin) {
            toast.error("يرجى إدخال بيانات حساب شام كاش بالكامل");
            return;
        }

        setIsSubmitting(true);

        const submitData = new FormData();
        submitData.append('program_name', formData.program_name);
        submitData.append('high_school_score', formData.high_school_score);
        submitData.append('high_school_branch', formData.high_school_branch);
        submitData.append('id_photo', files.id_photo!);
        submitData.append('personal_photo', files.personal_photo!);
        submitData.append('certificate_photo', files.certificate_photo!);

        // إرسال بيانات الدفع كتوثيق للعملية المالية
        submitData.append('payment_method', 'sham_cash');
        submitData.append('payment_account', shamCashNumber);

        try {
            const response = await api.post('/mufadala/apply', submitData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            toast.success(response.data.message || "تمت عملية الدفع وتقديم الطلب بنجاح!");
            setApplication(response.data.data);
        } catch (error: any) {
            toast.error(error.response?.data?.message || "حدث خطأ أثناء معالجة الطلب أو عملية الدفع");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-[#F4F7F6] flex items-center justify-center" dir="rtl">
                <div className="animate-pulse text-[#0047AB] font-bold text-xl">جاري تحميل البيانات...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F4F7F6] relative overflow-hidden flex flex-col" dir="rtl">
            <Navbar />

            <main className="flex-1 relative z-10 py-16 px-[8%]">
                <div className="max-w-4xl mx-auto">

                    {/* الترويسة */}
                    <div className="text-center mb-12">
                        <motion.h1
                            initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
                            className="text-[#0047AB] text-3xl md:text-5xl font-black mb-4"
                        >
                            التسجيل في المفاضلة الجامعية
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
                            className="text-[#575757] text-lg"
                        >
                            قدم طلبك وسدد الرسوم عبر بوابة شام كاش الإلكترونية بخطوات بسيطة وآمنة.
                        </motion.p>
                    </div>

                    <AnimatePresence mode="wait">
                        {/* الحالة 1: المستخدم غير مسجل دخول */}
                        {!user ? (
                            <motion.div key="unauth" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white p-10 rounded-[2.5rem] text-center shadow-lg border border-gray-100">
                                <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <Lock className="text-[#0047AB]" size={40} />
                                </div>
                                <h2 className="text-2xl font-bold text-[#0047AB] mb-4">يجب تسجيل الدخول أولاً</h2>
                                <p className="text-gray-500 mb-8 max-w-md mx-auto">لتقديم طلب مفاضلة، يرجى تسجيل الدخول إلى حسابك أو إنشاء حساب جديد إذا لم تكن مسجلاً بعد.</p>
                                <div className="flex justify-center gap-4">
                                    <Button variant="vibrant" className="px-8 py-3 text-lg" onClick={() => navigate('/login')}>تسجيل الدخول</Button>
                                    <Button variant="primary" className="px-8 py-3 text-lg outline" onClick={() => navigate('/register')}>حساب جديد</Button>
                                </div>
                            </motion.div>
                        ) :

                            /* الحالة 2: المفاضلة مغلقة من قبل الإدارة */
                            !isMufadalaOpen && !application ? (
                                <motion.div key="closed" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white p-10 rounded-[2.5rem] text-center shadow-lg border border-gray-100">
                                    <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <AlertCircle className="text-amber-500" size={40} />
                                    </div>
                                    <h2 className="text-2xl font-bold text-slate-800 mb-4">التسجيل مغلق حالياً</h2>
                                    <p className="text-gray-500 mb-8">عذراً، باب التسجيل في المفاضلة مغلق في الوقت الحالي. يرجى متابعة الإعلانات لمعرفة موعد الافتتاح القادم.</p>
                                    <Button variant="primary" className="px-8 py-3 outline" onClick={() => navigate('/')}>العودة للرئيسية</Button>
                                </motion.div>
                            ) :

                                /* الحالة 3: الطالب لديه طلب مسبق ناجح ومكتمل */
                                application ? (
                                    <motion.div key="applied" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white p-10 rounded-[2.5rem] text-center shadow-lg border border-gray-100">
                                        <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 ${application.status === 'accepted' ? 'bg-emerald-50' : application.status === 'rejected' ? 'bg-red-50' : 'bg-blue-50'}`}>
                                            {application.status === 'accepted' ? <CheckCircle className="text-emerald-500" size={48} /> :
                                                application.status === 'rejected' ? <AlertCircle className="text-red-500" size={48} /> :
                                                    <Info className="text-blue-500" size={48} />}
                                        </div>
                                        <h2 className="text-2xl font-bold text-slate-800 mb-2">لقد قمت بتقديم الطلب </h2>

                                        <div className="inline-block mt-4 mb-8 px-6 py-2 rounded-full border font-bold text-lg">
                                            حالة الطلب:
                                            <span className={`mr-2 ${application.status === 'accepted' ? 'text-emerald-600' : application.status === 'rejected' ? 'text-red-600' : 'text-amber-500'}`}>
                                                {application.status === 'accepted' ? 'مقبول' : application.status === 'rejected' ? 'مرفوض' : 'قيد المراجعة'}
                                            </span>
                                        </div>

                                        <div className="bg-gray-50 p-6 rounded-2xl max-w-md mx-auto text-right text-sm text-gray-600 space-y-3">
                                            <p><strong>التخصص المطلوب:</strong> {application.program_name}</p>
                                            <p><strong>الفرع الثانوي:</strong> {application.high_school_branch}</p>
                                            <p><strong>المجموع:</strong> {application.high_school_score}</p>
                                            <p className="text-emerald-600 font-medium"><strong>حالة الدفع:</strong> مدفوع بالكامل (شام كاش)</p>
                                        </div>
                                    </motion.div>
                                ) :

                                    /* الحالة 4: مرحلة ملء معلومات وبيانات المفاضلة */
                                    currentStep === 'form' ? (
                                        <motion.div key="form" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100">
                                            <form onSubmit={proceedToPayment} className="space-y-8">

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                    {/* التخصص - Select المحدث والمفلتر */}
                                                    <div className="space-y-2">
                                                        <label className="font-bold text-[#0047AB]">التخصص المطلوب (الرغبة)</label>
                                                        <select
                                                            value={formData.program_name}
                                                            onChange={(e) => setFormData({ ...formData, program_name: e.target.value })}
                                                            className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:border-[#007BFF] transition-colors text-sm"
                                                        >
                                                            <option value="" disabled hidden>اختر القسم أو التخصص المطلوب...</option>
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
                                                        </select>
                                                    </div>

                                                    {/* الفرع الثانوي */}
                                                    <div className="space-y-2">
                                                        <label className="font-bold text-[#0047AB]">الفرع الثانوي</label>
                                                        <select
                                                            value={formData.high_school_branch}
                                                            onChange={(e) => setFormData({ ...formData, high_school_branch: e.target.value })}
                                                            className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:border-[#007BFF] transition-colors"
                                                        >
                                                            <option value="علمي">علمي</option>
                                                            <option value="أدبي">أدبي</option>
                                                            <option value="مهني">مهني</option>
                                                        </select>
                                                    </div>

                                                    {/* المجموع */}
                                                    <div className="space-y-2">
                                                        <label className="font-bold text-[#0047AB]">المجموع في الثانوية</label>
                                                        <input
                                                            type="number"
                                                            min="50" max="240"
                                                            value={formData.high_school_score}
                                                            onChange={(e) => setFormData({ ...formData, high_school_score: e.target.value })}
                                                            className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:border-[#007BFF] transition-colors"
                                                            placeholder="مثال: 215"
                                                        />
                                                    </div>
                                                </div>

                                                <hr className="border-gray-100" />

                                                {/* المرفقات */}
                                                <div>
                                                    <h3 className="font-bold text-xl text-slate-800 mb-4 flex items-center gap-2"><FileText className="text-[#007BFF]" /> المرفقات المطلوبة</h3>
                                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                                        <FileUploadCard
                                                            label="صورة الهوية الشخصية"
                                                            accept=".pdf, image/jpeg, image/png, image/jpg" // إضافة .pdf هنا لتتوافق مع الباكيند الجديد
                                                            onChange={(e) => handleFileChange(e, 'id_photo')}
                                                            file={files.id_photo}
                                                        />
                                                        <FileUploadCard
                                                            label="صورة شخصية حديثة"
                                                            accept=".pdf, image/jpeg, image/png, image/jpg" // إضافة .pdf هنا لتتوافق مع الباكيند الجديد

                                                            onChange={(e) => handleFileChange(e, 'personal_photo')}
                                                            file={files.personal_photo}
                                                        />
                                                        <FileUploadCard
                                                            label="صورة الشهادة الثانوية"
                                                            accept=".pdf, image/jpeg, image/png, image/jpg" // إضافة .pdf هنا لتتوافق مع الباكيند الجديد
                                                            onChange={(e) => handleFileChange(e, 'certificate_photo')}
                                                            file={files.certificate_photo}
                                                        />
                                                    </div>
                                                </div>

                                                <Button
                                                    type="submit"
                                                    variant="vibrant"
                                                    className="w-full py-5 text-xl font-black mt-8 flex items-center justify-center gap-2"
                                                >
                                                    الاستمرار ومراجعة الدفع <ArrowRight size={20} />
                                                </Button>

                                            </form>
                                        </motion.div>
                                    ) :

                                        /* الحالة 5: الانتقال إلى صفحة دفع "شام كاش" التفاعلية */
                                        (
                                            <motion.div key="payment" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-gray-100 max-w-xl mx-auto">

                                                {/* الترويسة وشعار شام كاش */}
                                                <div className="text-center mb-6">
                                                    <div className="w-24 h-24 mx-auto mb-4 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center p-2 relative overflow-hidden">
                                                        {/* يمكنك استبدال src بمسار شعار شام كاش الفعلي */}
                                                        <img src="/sham_cash.png" alt="شام كاش" className="w-full h-full object-contain"
                                                            onError={(e) => {
                                                                e.currentTarget.style.display = 'none';
                                                                e.currentTarget.nextElementSibling?.classList.remove('hidden');
                                                            }}
                                                        />
                                                        {/* Fallback في حال عدم توفر الصورة */}
                                                        <span className="hidden absolute inset-0 flex items-center justify-center text-emerald-600 font-black text-xl tracking-tighter bg-emerald-50">
                                                            شام كاش
                                                        </span>
                                                    </div>
                                                    <h2 className="text-2xl font-black text-slate-800">تسديد الرسوم عبر شام كاش</h2>
                                                </div>

                                                {/* تنويه الوساطة */}
                                                <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 mb-6 flex gap-3 text-right">
                                                    <ShieldCheck className="text-blue-600 shrink-0 mt-0.5" size={24} />
                                                    <p className="text-sm text-blue-800 leading-relaxed">
                                                        <strong className="font-bold">تنويه هام:</strong> الدفع عبر هذه البوابة لا يتم مباشرة لحساب الجامعة. أنت تقوم بتحويل الرسوم إلى <strong className="text-[#0047AB]">منصتنا (كطرف وسيط)</strong>، وسنتكفل نحن بتسديد رسوم المفاضلة لحساب الجامعة الافتراضية السورية نيابة عنك لتسهيل إجراءاتك.
                                                    </p>
                                                </div>

                                                {/* تفاصيل التكلفة */}
                                                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 mb-6 text-sm space-y-3 text-right">
                                                    <div className="flex justify-between items-center"><span className="text-gray-500">القسم المختار:</span> <span className="font-bold text-[#0047AB] bg-blue-50 px-3 py-1 rounded-lg">{formData.program_name}</span></div>
                                                    <div className="flex justify-between items-center border-t border-dashed border-slate-200 pt-3 font-bold">
                                                        <span className="text-slate-700">إجمالي التكلفة المطلوبة:</span>
                                                        <span className="text-2xl text-emerald-600 font-black">150,000 <span className="text-sm">ل.س</span></span>
                                                    </div>
                                                </div>

                                                <form onSubmit={handleFinalSubmit} className="space-y-5 text-right">
                                                    <div className="space-y-2">
                                                        <label className="text-xs font-bold text-gray-700">رقم حساب محفظة شام كاش</label>
                                                        <input
                                                            type="text"
                                                            value={shamCashNumber}
                                                            onChange={(e) => setShamCashNumber(e.target.value)}
                                                            className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-emerald-500 transition-colors text-center font-bold tracking-wider"
                                                            placeholder="09xxxxxxxx"
                                                        />
                                                    </div>

                                                    <div className="space-y-2">
                                                        <label className="text-xs font-bold text-gray-700">الرمز السري الخاص بالعمليات الرقمية (PIN)</label>
                                                        <input
                                                            type="password"
                                                            maxLength={6}
                                                            value={shamCashPin}
                                                            onChange={(e) => setShamCashPin(e.target.value)}
                                                            className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-emerald-500 transition-colors text-center font-bold tracking-widest text-lg"
                                                            placeholder="••••••"
                                                        />
                                                    </div>

                                                    <div className="flex flex-col-reverse md:flex-row gap-4 pt-4">
                                                        <Button
                                                            type="button"
                                                            onClick={() => setCurrentStep('form')}
                                                            className="md:flex-1 bg-blue-500 text-white hover:bg-blue-600 py-4 font-bold"
                                                        >
                                                            تعديل بيانات الطلب
                                                        </Button>
                                                        <Button
                                                            type="submit"
                                                            disabled={isSubmitting}
                                                            className="md:flex-[2] bg-emerald-600 hover:bg-emerald-700 text-white py-4 font-black shadow-lg shadow-emerald-600/20"
                                                        >
                                                            {isSubmitting ? 'جاري السداد...' : 'دفع 150,000 ل.س وتأكيد الطلب'}
                                                        </Button>
                                                    </div>
                                                </form>
                                            </motion.div>
                                        )}
                    </AnimatePresence>
                </div>
            </main>

            <Footer />
        </div>
    );
};

const FileUploadCard = ({ label, accept, onChange, file }: { label: string, accept: string, onChange: (e: any) => void, file: File | null }) => (
    <div className="relative border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center hover:bg-blue-50/50 hover:border-[#007BFF] transition-all group">
        <input
            type="file"
            accept={accept}
            onChange={onChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        <div className="flex flex-col items-center gap-3">
            {file ? (
                <>
                    <CheckCircle className="text-emerald-500" size={32} />
                    <span className="text-sm font-bold text-emerald-700 truncate w-full px-2">{file.name}</span>
                </>
            ) : (
                <>
                    <UploadCloud className="text-gray-400 group-hover:text-[#007BFF] transition-colors" size={32} />
                    <span className="text-sm font-bold text-gray-600">{label}</span>
                    <span className="text-xs text-gray-400 mt-1">انقر أو اسحب الملف هنا</span>
                </>
            )}
        </div>
    </div>
);

export default MufadalaApply;