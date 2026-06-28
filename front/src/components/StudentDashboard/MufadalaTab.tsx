import { useState, useEffect } from 'react';
import { Clock, CheckCircle, XCircle, FileText } from 'lucide-react';
import api from '../../api/axiosConfig';

export const MufadalaTab = () => {
    const [applicationData, setApplicationData] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const fetchMufadalaStatus = async () => {
            try {
                setIsLoading(true);
                const { data } = await api.get('/mufadalas/student');
                setApplicationData(data.application);
            } catch (error) {
                console.error('Error fetching mufadala status', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchMufadalaStatus();
    }, []);

    const getStatusUI = (status: string) => {
        switch (status) {
            case 'accepted': return { icon: <CheckCircle size={48} />, color: 'text-green-500', bg: 'bg-green-50', text: 'مقبول' };
            case 'rejected': return { icon: <XCircle size={48} />, color: 'text-red-500', bg: 'bg-red-50', text: 'مرفوض' };
            case 'pending':
            default: return { icon: <Clock size={48} />, color: 'text-amber-500', bg: 'bg-amber-50', text: 'قيد المراجعة' };
        }
    };

    // 1. حالة التحميل
    if (isLoading) {
        return (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                <h2 className="text-2xl font-black text-gray-800">حالة طلب المفاضلة</h2>
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm text-center py-12">
                    <div className="animate-pulse text-[#0047AB] font-bold text-lg">جاري جلب بيانات المفاضلة...</div>
                </div>
            </div>
        );
    }

    // 2. حالة عدم وجود طلب
    if (!applicationData) {
        return (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                <h2 className="text-2xl font-black text-gray-800">حالة طلب المفاضلة</h2>
                <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm text-center py-8">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <FileText className="text-gray-400" size={40} />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">لا يوجد طلب مفاضلة</h3>
                    <p className="text-gray-500 max-w-sm mx-auto">
                        لم تقم بتقديم طلب للمفاضلة بعد. يرجى متابعة الإعلانات لمعرفة موعد فتح باب التقديم.
                    </p>
                </div>
            </div>
        );
    }

    // 3. حالة وجود طلب (الآن يمكننا تعريف statusUI بأمان خارج الـ return)
    const statusUI = getStatusUI(applicationData.status);

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-2xl font-black text-gray-800">حالة طلب المفاضلة</h2>

            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-8">
                <div className="text-center">
                    <div className={`w-24 h-24 rounded-full ${statusUI.bg} flex items-center justify-center mx-auto mb-4 ${statusUI.color}`}>
                        {statusUI.icon}
                    </div>
                    <h3 className="text-2xl font-black text-gray-800 mb-2">
                        الطلب {statusUI.text}
                    </h3>
                    <p className="text-gray-500 max-w-sm mx-auto">
                        {applicationData.status === 'pending'
                            ? 'طلبك حالياً قيد المراجعة من قبل الإدارة، سيتم تحديث الحالة قريباً.'
                            : applicationData.status === 'accepted'
                                ? 'تهانينا! تم قبول طلبك في المفاضلة.'
                                : 'نأسف، لم يتم قبول طلبك في هذه المفاضلة.'}
                    </p>
                </div>

                <div className="bg-gray-50 p-6 rounded-3xl space-y-4 border border-gray-100">
                    <h4 className="font-bold text-gray-700 border-b border-gray-200 pb-2 mb-4">تفاصيل الطلب</h4>

                    <div className="flex justify-between items-center">
                        <span className="text-gray-500 font-bold text-sm">رقم الطلب</span>
                        <span className="font-black text-gray-800">#{applicationData.id}</span>
                    </div>

                    <div className="flex justify-between items-center">
                        <span className="text-gray-500 font-bold text-sm">تاريخ التقديم</span>
                        <span className="font-bold text-gray-800">
                            {new Date(applicationData.created_at).toLocaleDateString('ar-EG')}
                        </span>
                    </div>

                    {applicationData.gpa && (
                        <div className="flex justify-between items-center">
                            <span className="text-gray-500 font-bold text-sm">المعدل المرفق</span>
                            <span className="font-bold text-gray-800">{applicationData.gpa}</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};