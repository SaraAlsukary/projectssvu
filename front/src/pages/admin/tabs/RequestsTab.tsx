import  { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../../../components/ui/Button';
import { useAdmin } from '../../../hook/useAdmin';

const RequestsTab = ({ openRejectModal }: { openRejectModal: (id: number, type: any) => void }) => {
    const { usePendingInstructors, useApproveInstructor } = useAdmin();
    const { data: pendingList, isLoading } = usePendingInstructors();
    const approveMutation = useApproveInstructor();
    const [actionId, setActionId] = useState<number | null>(null);

    if (isLoading) return <div className="text-center p-20 animate-pulse text-slate-400">جاري التحميل...</div>;
    if (!pendingList?.length) return <div className="text-center p-20 text-slate-500">لا توجد طلبات معلقة حالياً.</div>;

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
            {pendingList.map((item: any) => (
                <div key={item.id} className="bg-white p-5 rounded-2xl border flex flex-col md:flex-row justify-between items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex gap-4 items-center w-full">
                        <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 font-bold shrink-0">{item.full_name.charAt(0)}</div>
                        <div className="flex-1">
                            <h3 className="font-bold text-slate-800">{item.full_name}</h3>
                            <p className="text-xs text-slate-500">{item.email} {item.phone && `| ${item.phone}`}</p>
                            <p className="text-xs text-blue-600 mt-1 font-medium">{item.specialization}</p>
                        </div>
                    </div>
                    <div className="flex gap-3 ml-5 items-center justify-center w-full md:w-[200px]">
                        <Button
                            onClick={() => { setActionId(item.id); approveMutation.mutate(item.id); }}
                            disabled={approveMutation.isPending && actionId === item.id}
                            className="bg-slate-900 text-white px-6 text-xs flex-1 md:flex-none"
                        >
                            {approveMutation.isPending && item.id === actionId ? 'جاري التفعيل...' : 'تفعيل الحساب'}
                        </Button>
                        <Button
                            onClick={() => openRejectModal(item.id, 'instructor')}
                            disabled={approveMutation.isPending && actionId === item.id}
                            className="bg-red-400 text-red-600 border border-red-400 hover:bg-red-700 px-6 text-xs flex-1 md:flex-none"
                        >
                            رفض الحساب
                        </Button>
                    </div>
                </div>
            ))}
        </motion.div>
    );
};

export default RequestsTab;