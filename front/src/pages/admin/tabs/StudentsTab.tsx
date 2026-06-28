import  { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../../../components/ui/Button';
import { useAdmin } from '../../../hook/useAdmin';
import type { RejectTargetType } from '../AdminDashboard';

const StudentsTab = ({ openRejectModal }: { openRejectModal: (id: number, type: RejectTargetType) => void }) => {
    const { useStudents, useMakeAdminStudent, useRejectStudent } = useAdmin();
    const { data: studentsList, isLoading } = useStudents();
    const makeAdminStudentMutation = useMakeAdminStudent();
    const rejectStudentMutation = useRejectStudent();

    const [actionId, setActionId] = useState<number | null>(null);

    if (isLoading) return <div className="text-center p-20 animate-pulse text-slate-400">جاري التحميل...</div>;
    if (!studentsList?.length) return <div className="text-center p-20 text-slate-500">لا يوجد طلاب مسجلون حالياً.</div>;

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
            {studentsList.map((student: any) => (
                <div key={student.id} className="bg-white p-5 rounded-2xl border flex flex-col md:flex-row justify-between items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex gap-4 items-center w-full">
                        <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 font-bold shrink-0">{student.full_name.charAt(0)}</div>
                        <div className="flex-1">
                            <h3 className="font-bold text-slate-800">{student.full_name}</h3>
                            <p className="text-xs text-slate-500">{student.email}</p>
                        </div>
                    </div>
                    <div className="flex gap-3 ml-5 items-center justify-center w-full md:w-[200px]">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${student.status === 'active' ? 'bg-indigo-100 text-indigo-700' : 'bg-amber-100 text-amber-700'}`}>
                            {student.status === 'active' ? 'نشط' : 'غير نشط'}
                        </span>
                        <Button
                            onClick={() => { setActionId(student.id); makeAdminStudentMutation.mutate(student.id); }}
                            disabled={makeAdminStudentMutation.isPending && actionId === student.id}
                            className="bg-green-600 hover:bg-green-700 text-white px-4 text-xs"
                        >
                            {makeAdminStudentMutation.isPending && actionId === student.id ? 'جاري الترقية...' : 'ترقية لأدمن'}
                        </Button>
                        <Button
                            onClick={() => { setActionId(student.id); openRejectModal(student.id, 'student'); }}
                            disabled={rejectStudentMutation.isPending && actionId === student.id}
                            className="bg-red-400 text-red-600 border border-red-200 hover:bg-red-800 hover:text-white px-4 py-1 text-xs shrink-0"
                        >
                            حظر الطالب
                        </Button>
                    </div>
                </div>
            ))}
        </motion.div>
    );
};

export default StudentsTab;