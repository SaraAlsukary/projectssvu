import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Crown, AlertCircle } from 'lucide-react';
import api from '../../api/axiosConfig';

export const SubscriptionTab = () => {
    const navigate = useNavigate();
    const [subscriptionData, setSubscriptionData] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const fetchSubscriptionStatus = async () => {
            try {
                setIsLoading(true);
                const { data } = await api.get('/user/subscription');
                setSubscriptionData(data.subscription);
            } catch (error) {
                console.error('Error fetching subscription status', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchSubscriptionStatus();
    }, []);

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <h2 className="text-2xl font-black text-gray-800">إدارة الاشتراكات</h2>
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
                {isLoading ? (
                    <div className="text-center py-12">
                        <div className="animate-pulse text-[#0047AB] font-bold text-lg">جاري جلب بيانات الاشتراك...</div>
                    </div>
                ) : !subscriptionData || subscriptionData.status !== 'active' ? (
                    <div className="text-center py-8">
                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <AlertCircle className="text-gray-400" size={40} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">لا يوجد اشتراك فعال</h3>
                        <p className="text-gray-500 mb-8 max-w-sm mx-auto">
                            أنت لست مشتركاً في أي باقة حالياً، أو أن اشتراكك السابق قد انتهى.
                            اشترك الآن للوصول إلى كافة الملفات والفيديوهات التعليمية.
                        </p>
                        <button
                            onClick={() => navigate('/plans')}
                            className="bg-[#0047AB] text-white px-8 py-3 rounded-2xl font-bold hover:bg-[#007BFF] transition-colors shadow-lg hover:-translate-y-1 inline-flex items-center gap-2"
                        >
                            <Crown size={20} />
                            <span>استعرض الباقات المتاحة</span>
                        </button>
                    </div>
                ) : (
                    <div className="space-y-8">
                        <div className="text-center">
                            <div className="w-24 h-24 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-4 text-emerald-500">
                                <Crown size={48} />
                            </div>
                            <h3 className="text-2xl font-black text-gray-800 mb-2">اشتراكك فعال</h3>
                            <p className="text-gray-500 max-w-sm mx-auto">
                                شكراً لاشتراكك! يمكنك الآن التمتع بكافة مميزات المنصة.
                            </p>
                        </div>
                        <div className="bg-blue-50 p-6 rounded-3xl space-y-4 border border-blue-100">
                            <h4 className="font-bold text-[#0047AB] border-b border-blue-200 pb-2 mb-4">تفاصيل الباقة الحالية</h4>
                            <div className="flex justify-between items-center">
                                <span className="text-blue-800/70 font-bold text-sm">اسم الباقة</span>
                                <span className="font-black text-[#0047AB]">{subscriptionData.plan?.name || '---'}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-blue-800/70 font-bold text-sm">تاريخ البدء</span>
                                <span className="font-bold text-gray-800">
                                    {new Date(subscriptionData.starts_at).toLocaleDateString('ar-EG')}
                                </span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-blue-800/70 font-bold text-sm">تاريخ الانتهاء</span>
                                <span className="font-bold text-gray-800">
                                    {new Date(subscriptionData.expires_at).toLocaleDateString('ar-EG')}
                                </span>
                            </div>
                            <div className="flex justify-between items-center pt-2">
                                <span className="text-blue-800/70 font-bold text-sm">الحالة</span>
                                <span className="bg-emerald-500 text-white text-xs px-3 py-1 rounded-full font-bold">نشط</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};