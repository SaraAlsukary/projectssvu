import  { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../../../components/ui/Button';
import { useAdmin } from '../../../hook/useAdmin';
import type { RejectTargetType } from '../AdminDashboard';

const InstructorsTab = ({ openRejectModal }: { openRejectModal: (id: number, type: RejectTargetType) => void }) => {
    const { useInstructors, useMakeAdmin, useBanInstructor } = useAdmin();
    const { data: instructorsList, isLoading } = useInstructors();
    const makeAdminMutation = useMakeAdmin();
    const banInstructorMutation = useBanInstructor();

    const [actionId, setActionId] = useState<number | null>(null);

    if (isLoading) return <div className="text-center p-20 animate-pulse text-slate-400">جاري التحميل...</div>;
    if (!instructorsList?.length) return <div className="text-center p-20 text-slate-500">لا يوجد معلمون مسجلون حالياً.</div>;
console.log(instructorsList)
console.log(instructorsList[0].avatar)
    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
            {instructorsList.map((instructor: any) => (
                <div key={instructor.id} className="bg-white p-5 rounded-2xl border flex flex-col md:flex-row justify-between items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex gap-4 items-center w-full">
                        <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 font-bold shrink-0">
                            {instructor.avatar?<img src={instructor.avatar} />
                            :instructor.full_name.charAt(0)
                            }
                            </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-slate-800">{instructor.full_name}</h3>
                            <p className="text-xs text-slate-500">{instructor.email}</p>
                            {instructor.specialization && <p className="text-xs text-emerald-600 mt-1 font-medium">{instructor.specialization}</p>}
                        </div>
                    </div>
                    <div className="flex gap-3 ml-5 items-center justify-center w-full md:w-[200px]">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${instructor.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                            {instructor.status === 'active' ? 'نشط' : 'قيد الانتظار'}
                        </span>
                        <Button
                            onClick={() => { setActionId(instructor.id); makeAdminMutation.mutate(instructor.id); }}
                            disabled={makeAdminMutation.isPending && actionId === instructor.id}
                            className="bg-green-600 hover:bg-green-700 text-white px-4 text-xs"
                        >
                            {makeAdminMutation.isPending && actionId === instructor.id ? 'جاري الترقية...' : 'ترقية لأدمن'}
                        </Button>
                        <Button
                            onClick={() => { setActionId(instructor.id); openRejectModal(instructor.id, 'accepted_instructor'); }}
                            disabled={banInstructorMutation.isPending && actionId === instructor.id}
                            className="bg-red-400 text-red-600 border border-red-200 hover:bg-red-800 hover:text-white px-4 py-1 text-xs shrink-0"
                        >
                            حظر المعلم
                        </Button>
                    </div>
                </div>
            ))}
        </motion.div>
    );
};

export default InstructorsTab;