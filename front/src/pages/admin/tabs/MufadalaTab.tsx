import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, FileImage, Power, PowerOff } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { useAdmin } from '../../../hook/useAdmin';
import type { RejectTargetType } from '../AdminDashboard';

const MufadalaTab = ({ openRejectModal }: { openRejectModal: (id: number, type: RejectTargetType) => void }) => {
    const [mufadalaStatusFilter, setMufadalaStatusFilter] = useState<'all' | 'pending' | 'accepted' | 'rejected'>('all');
    // const [page, setPage] = useState(1);
    const [actionId, setActionId] = useState<number | null>(null);

    const { useMufadalaApplications, useAcceptMufadala, useMufadalaStatus, useToggleMufadalaStatus } = useAdmin();

    // جلب البيانات بناءً على الفلتر
    const { data: mufadalasList, isLoading: isMufadalasLoading } = useMufadalaApplications({
        page:1,
        status: mufadalaStatusFilter,
        program_name: 'all'
    });

    const { data: isMufadalaOpen, isLoading: isStatusLoading } = useMufadalaStatus();
    const toggleMufadalaMutation = useToggleMufadalaStatus();
    const acceptMufadalaMutation = useAcceptMufadala();

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6">

            {/* أزرار التحكم بحالة المفاضلة (تم نقلها من الهيدر الرئيسي) */}
            <div className="flex flex-wrap items-center gap-3 bg-white p-4 rounded-2xl border shadow-sm mb-6">
                <div className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 border ${isMufadalaOpen ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
                    <div className={`w-2 h-2 rounded-full ${isMufadalaOpen ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
                    {isStatusLoading ? 'جاري التحقق...' : isMufadalaOpen ? 'التسجيل مفتوح' : 'التسجيل مغلق'}
                </div>
                <Button
                    onClick={() => toggleMufadalaMutation.mutate(undefined as any)}
                    disabled={toggleMufadalaMutation.isPending || isStatusLoading}
                    className={`${!isMufadalaOpen ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20' : 'bg-slate-800 hover:bg-slate-900 shadow-slate-800/20'} text-white flex items-center gap-2 shadow-lg px-6`}
                >
                    {!isMufadalaOpen ? <Power size={18} /> : <PowerOff size={18} />}
                    {toggleMufadalaMutation.isPending ? 'جاري التحديث...' : !isMufadalaOpen ? 'تفعيل المفاضلة' : 'إيقاف المفاضلة'}
                </Button>
            </div>

            {/* فلاتر الحالات */}
            <div className="flex gap-2 overflow-x-auto pb-2">
                <button onClick={() => setMufadalaStatusFilter('all')} className={`px-4 py-2 rounded-full text-sm font-bold transition-colors whitespace-nowrap ${mufadalaStatusFilter === 'all' ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600 hover:bg-slate-300'}`}>الكل</button>
                <button onClick={() => setMufadalaStatusFilter('pending')} className={`px-4 py-2 rounded-full text-sm font-bold transition-colors whitespace-nowrap ${mufadalaStatusFilter === 'pending' ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-600 hover:bg-slate-300'}`}>قيد الانتظار</button>
                <button onClick={() => setMufadalaStatusFilter('accepted')} className={`px-4 py-2 rounded-full text-sm font-bold transition-colors whitespace-nowrap ${mufadalaStatusFilter === 'accepted' ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-600 hover:bg-slate-300'}`}>مقبول</button>
                <button onClick={() => setMufadalaStatusFilter('rejected')} className={`px-4 py-2 rounded-full text-sm font-bold transition-colors whitespace-nowrap ${mufadalaStatusFilter === 'rejected' ? 'bg-red-500 text-white' : 'bg-slate-200 text-slate-600 hover:bg-slate-300'}`}>مرفوض</button>
            </div>

            {/* قائمة الطلبات */}
            {isMufadalasLoading ? <div className="text-center p-20 animate-pulse text-slate-400">جاري تحميل الطلبات...</div> :
                mufadalasList?.length === 0 ? <div className="text-center p-20 text-slate-500">لا توجد طلبات مطابقة للبحث.</div> :
                    <div className="space-y-4">
                        {mufadalasList?.map((mufadala: any) => (
                            <div key={mufadala.id} className="bg-white p-5 rounded-2xl border flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
                                <div className="flex gap-4 items-start w-full">
                                    <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-600 font-bold shrink-0">
                                        {mufadala.user?.name?.charAt(0) || mufadala.user?.full_name?.charAt(0) || '?'}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-bold text-slate-800 text-lg">{mufadala.user?.name || mufadala.user?.full_name}</h3>
                                        <div className="flex flex-wrap gap-2 mt-1">
                                            <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">التخصص: <strong className="text-slate-800">{mufadala.program_name}</strong></span>
                                            <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">المجموع: <strong className="text-slate-800">{mufadala.high_school_score}</strong></span>
                                            <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">الفرع: <strong className="text-slate-800">{mufadala.high_school_branch}</strong></span>
                                        </div>
                                        {/* <div className="flex gap-3 mt-3">
                                            <a href={mufadala.personal_photo} target="_blank" rel="noreferrer" className="cursor-pointer text-xs flex items-center gap-1 text-blue-600 hover:underline"><FileImage size={14} /> صورة شخصية</a>
                                            <a href={mufadala.id_photo} target="_blank" rel="noreferrer" className="cursor-pointer text-xs flex items-center gap-1 text-blue-600 hover:underline"><FileImage size={14} /> الهوية</a>
                                            <a href={mufadala.certificate_photo} target="_blank" rel="noreferrer" className="cursor-pointer text-xs flex items-center gap-1 text-blue-600 hover:underline"><FileImage size={14} /> الشهادة</a>
                                        </div> */}
                                        <div className="flex gap-3 mt-3">
                                            {/* تم إضافة _url لكل الخصائص هنا */}
                                            <a href={mufadala.personal_photo_url} target="_blank" rel="noreferrer" className="cursor-pointer text-xs flex items-center gap-1 text-blue-600 hover:underline">
                                                <FileImage size={14} /> صورة شخصية
                                            </a>
                                            <a href={mufadala.id_photo_url} target="_blank" rel="noreferrer" className="cursor-pointer text-xs flex items-center gap-1 text-blue-600 hover:underline">
                                                <FileImage size={14} /> الهوية
                                            </a>
                                            <a href={mufadala.certificate_photo_url} target="_blank" rel="noreferrer" className="cursor-pointer text-xs flex items-center gap-1 text-blue-600 hover:underline">
                                                <FileImage size={14} /> الشهادة
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-col md:flex-row items-center gap-3 w-full md:w-auto mt-4 md:mt-0">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap ${mufadala.status === 'accepted' ? 'bg-emerald-100 text-emerald-700' : mufadala.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'}`}>
                                        {mufadala.status === 'accepted' ? 'مقبول' : mufadala.status === 'rejected' ? 'مرفوض' : 'قيد الانتظار'}
                                    </span>

                                    {mufadala.status === 'pending' && (
                                        <div className="flex gap-2">
                                            <Button
                                                onClick={() => { setActionId(mufadala.id); acceptMufadalaMutation.mutate(mufadala.id); }}
                                                disabled={acceptMufadalaMutation.isPending && actionId === mufadala.id}
                                                className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 text-xs flex items-center gap-1"
                                            >
                                                <CheckCircle size={14} /> {acceptMufadalaMutation.isPending && actionId === mufadala.id ? 'جاري...' : 'قبول'}
                                            </Button>
                                            <Button
                                                onClick={() => { setActionId(mufadala.id); openRejectModal(mufadala.id, 'mufadala'); }}
                                                className="bg-red-600 text-white border border-red-200 hover:bg-red-800 hover:text-white px-4 text-xs flex items-center gap-1"
                                            >
                                                <XCircle size={14} /> رفض
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
            }
        </motion.div>
    );
};

export default MufadalaTab;