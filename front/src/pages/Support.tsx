import React, { useState } from 'react';
import { Headphones, Send, Loader2, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/Button'; // تأكد من المسار الصحيح لزر البوتون لديك
import api from '../api/axiosConfig';
import toast from 'react-hot-toast';

const Support = () => {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            // غيّر الرابط ليتوافق مع رابط الـ API الخاص بـ Laravel
            const response = await api.post('/support', formData);

            if (response.status === 200) {
                setSuccess(true);
                setFormData({ name: '', email: '', subject: '', message: '' });
            }
        } catch (error) {
            console.log(error)
            toast.error("حدث خطأ أثناء الإرسال. يرجى التأكد من اتصالك أو المحاولة لاحقاً.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 py-16 px-[6%] md:px-[8%]" dir="rtl">
            <div className="max-w-xl mx-auto bg-white p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">

                <div className="text-center space-y-2">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-2">
                        <Headphones size={24} />
                    </div>
                    <h1 className="text-2xl font-black text-slate-900">مركز الدعم الفني</h1>
                    <p className="text-xs text-slate-400">واجهتك مشكلة؟ أرسل لنا تفاصيلها وسيقوم فريقنا بالرد عليك بأسرع وقت.</p>
                </div>

                {success ? (
                    <div className="text-center py-8 space-y-3 bg-green-50/50 rounded-2xl border border-green-100 p-4">
                        <CheckCircle className="text-green-500 mx-auto" size={40} />
                        <h3 className="font-bold text-green-800 text-lg">تم إرسال رسالتك بنجاح</h3>
                        <p className="text-green-600 text-sm">شكراً لتواصلك معنا، تم فتح تذكرة دعم وسنقوم بالرد على بريدك الإلكتروني قريباً.</p>
                        <button onClick={() => setSuccess(false)} className="text-xs font-bold text-blue-600 underline mt-2">إرسال رسالة أخرى</button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-600">الاسم الكامل</label>
                            <input
                                type="text"
                                required
                                value={formData.name}
                                onChange={e => setFormData({ ...formData, name: e.target.value })}
                                placeholder="مثال: أحمد محمد"
                                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm transition-all"
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-600">البريد الإلكتروني</label>
                            <input
                                type="email"
                                required
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                                placeholder="name@example.com"
                                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm transition-all text-left"
                                dir="ltr"
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-600">موضوع الرسالة</label>
                            <input
                                type="text"
                                required
                                value={formData.subject}
                                onChange={e => setFormData({ ...formData, subject: e.target.value })}
                                placeholder="مثال: مشكلة في تفعيل الدورة"
                                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm transition-all"
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-600">نص المشكلة / الرسالة</label>
                            <textarea
                                required
                                rows={4}
                                value={formData.message}
                                onChange={e => setFormData({ ...formData, message: e.target.value })}
                                placeholder="يرجى كتابة تفاصيل المشكلة هنا بالتفصيل..."
                                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-sm transition-all resize-none"
                            />
                        </div>

                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl shadow-md font-medium transition-all flex justify-center items-center gap-2"
                        >
                            {loading ? (
                                <><Loader2 size={18} className="animate-spin" /> جاري الإرسال...</>
                            ) : (
                                <><Send size={16} /> <span>إرسال التذكرة</span></>
                            )}
                        </Button>
                    </form>
                )}

            </div>
        </div>
    );
};

export default Support;