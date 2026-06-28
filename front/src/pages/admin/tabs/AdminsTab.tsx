import  { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../../../components/ui/Button';
import { useAdmin } from '../../../hook/useAdmin';

const AdminsTab = () => {
    const { useAdmins, useDemoteAdmin, useDemoteAdminStudent } = useAdmin();
    const { data: adminsList, isLoading } = useAdmins();
    const demoteMutation = useDemoteAdmin();
    const demoteMutationStudent = useDemoteAdminStudent();

    const [actionId, setActionId] = useState<number | null>(null);

    if (isLoading) return <div className="text-center p-20 animate-pulse text-slate-400">جاري التحميل...</div>;
    if (!adminsList?.length) return <div className="text-center p-20 text-slate-500">لا يوجد أدمنز حالياً.</div>;

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-4">
            {adminsList.map((admin: any) => (
                <div key={admin.id} className="bg-white p-5 rounded-2xl border flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex gap-4 items-center w-full">
                        <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 font-bold shrink-0">{admin.full_name.charAt(0)}</div>
                        <div>
                            <h3 className="font-bold text-slate-800">{admin.full_name}</h3>
                            <p className="text-xs text-slate-500">{admin.email}</p>
                        </div>
                    </div>
                    <div className="flex gap-2 w-full md:w-auto">
                        <Button
                            onClick={() => { setActionId(admin.id); demoteMutationStudent.mutate({ id: admin.id, new_role: 'student' }); }}
                            className="bg-amber-500 hover:bg-amber-600 text-white text-xs flex-1 md:flex-none"
                            disabled={demoteMutationStudent.isPending && actionId === admin.id}
                        >
                            {demoteMutationStudent.isPending && actionId === admin.id ? "جاري التحويل..." : 'تحويل لطالب'}
                        </Button>
                        <Button
                            onClick={() => { setActionId(admin.id); demoteMutation.mutate({ id: admin.id, new_role: 'instructor' }); }}
                            className="bg-blue-500 hover:bg-blue-600 text-white text-xs flex-1 md:flex-none"
                            disabled={demoteMutation.isPending && actionId === admin.id}
                        >
                            {demoteMutation.isPending && actionId === admin.id ? "جاري التحويل..." : 'تحويل لمعلم'}
                        </Button>
                    </div>
                </div>
            ))}
        </motion.div>
    );
};

export default AdminsTab;