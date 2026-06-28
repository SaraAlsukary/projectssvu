import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, CheckCircle, Clock, XCircle, Download, Eye, Calendar } from 'lucide-react';
import { useSubscriptions, type Subscription } from '../../../hook/useSubscribe';

const SubscriptionsTab = () => {
    const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'pending' | 'expired'>('all');

    const { data: subscriptionsList, isLoading } = useSubscriptions();

    // فلترة الاشتراكات بناءً على الحالة المحددة
    const filteredSubscriptions = subscriptionsList?.filter(sub =>
        statusFilter === 'all' ? true : sub.status === statusFilter
    );

    // دالة مساعدة لتنسيق التاريخ
    const formatDate = (dateString: string | null) => {
        if (!dateString) return 'غير محدد';
        return new Date(dateString).toLocaleDateString('ar-EG', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6 relative"
        >
            {/* شريط التحكم العلوي */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border shadow-sm mb-6">
                <div className="text-slate-800 font-bold flex items-center gap-2">
                    <Users className="text-blue-600" size={24} />
                    <h3>إدارة المشتركين</h3>
                </div>

                {/* فلاتر الحالة */}
                <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
                    <button onClick={() => setStatusFilter('all')} className={`px-4 py-2 rounded-full text-sm font-bold transition-colors whitespace-nowrap ${statusFilter === 'all' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>الكل</button>
                    <button onClick={() => setStatusFilter('active')} className={`px-4 py-2 rounded-full text-sm font-bold transition-colors whitespace-nowrap ${statusFilter === 'active' ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>نشط</button>
                    <button onClick={() => setStatusFilter('pending')} className={`px-4 py-2 rounded-full text-sm font-bold transition-colors whitespace-nowrap ${statusFilter === 'pending' ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>قيد الانتظار</button>
                    <button onClick={() => setStatusFilter('expired')} className={`px-4 py-2 rounded-full text-sm font-bold transition-colors whitespace-nowrap ${statusFilter === 'expired' ? 'bg-red-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>منتهي</button>
                </div>
            </div>

            {/* قائمة المشتركين */}
            {isLoading ? (
                <div className="text-center p-20 animate-pulse text-slate-400">
                    جاري تحميل بيانات المشتركين...
                </div>
            ) : filteredSubscriptions?.length === 0 ? (
                <div className="text-center p-20 text-slate-500 bg-white rounded-2xl border border-dashed">
                    لا يوجد مشتركين في هذه الحالة حالياً.
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {filteredSubscriptions?.map((sub: Subscription) => (
                        <div key={sub.id} className="bg-white p-5 rounded-2xl border flex flex-col justify-between gap-4 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">

                            {/* شريط جانبي لوني بناءً على الحالة */}
                            <div className={`absolute right-0 top-0 bottom-0 w-1 ${sub.status === 'active' ? 'bg-emerald-500' :
                                    sub.status === 'pending' ? 'bg-amber-500' : 'bg-red-500'
                                }`} />

                            <div className="flex gap-4 items-start w-full">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold shrink-0 ${sub.status === 'active' ? 'bg-emerald-50 text-emerald-600' :
                                        sub.status === 'pending' ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-600'
                                    }`}>
                                    {sub.user?.name?.charAt(0) || sub.user?.full_name?.charAt(0) || '?'}
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-bold text-slate-800 text-lg">{sub.user?.name || sub.user?.full_name || 'مستخدم غير معروف'}</h3>
                                            <p className="text-sm text-slate-500">{sub.user?.email}</p>
                                        </div>
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${sub.status === 'active' ? 'bg-emerald-100 text-emerald-700' :
                                                sub.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                                            }`}>
                                            {sub.status === 'active' ? <><CheckCircle size={12} /> نشط</> :
                                                sub.status === 'pending' ? <><Clock size={12} /> قيد الانتظار</> :
                                                    <><XCircle size={12} /> منتهي</>}
                                        </span>
                                    </div>

                                    <div className="mt-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
                                        <div className="text-sm font-bold text-slate-700 mb-2">
                                            الباقة: <span className="text-blue-600">{sub.plan?.name || 'غير معروفة'}</span>
                                        </div>
                                        <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-600">
                                            <div className="flex items-center gap-1">
                                                <Calendar size={14} className="text-slate-400" />
                                                البداية: <strong className="text-slate-800">{formatDate(sub.starts_at)}</strong>
                                            </div>
                                            <div className="flex items-center gap-1">
                                                <Calendar size={14} className="text-slate-400" />
                                                النهاية: <strong className="text-slate-800">{formatDate(sub.expires_at)}</strong>
                                            </div>
                                        </div>
                                    </div>

                                    {/* إحصائيات الاستهلاك */}
                                    <div className="flex flex-wrap gap-2 mt-3">
                                        <span className="text-xs bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                                            <Download size={14} />
                                            التحميلات: <strong>{sub.downloads_used}</strong> / {sub.plan?.downloads_quota ?? '∞'}
                                        </span>
                                        <span className="text-xs bg-purple-50 text-purple-700 px-3 py-1.5 rounded-lg flex items-center gap-1.5">
                                            <Eye size={14} />
                                            المشاهدات: <strong>{sub.views_used}</strong> / {sub.plan?.views_quota ?? '∞'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </motion.div>
    );
};

export default SubscriptionsTab;