import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../../components/ui/Button';
import { useAdmin } from '../../hook/useAdmin';

interface RejectModalProps {
    isOpen: boolean;
    onClose: () => void;
    targetId: number | null;
    targetType: 'instructor' | 'student' | 'accepted_instructor' | 'mufadala';
}

const RejectModal: React.FC<RejectModalProps> = ({ isOpen, onClose, targetId, targetType }) => {
    const [rejectionReason, setRejectionReason] = useState('');
    const { useRejectInstructor, useRejectStudent, useBanInstructor, useRejectMufadala } = useAdmin();

    const rejectMutation = useRejectInstructor();
    const rejectStudentMutation = useRejectStudent();
    const banInstructorMutation = useBanInstructor();
    const rejectMufadalaMutation = useRejectMufadala();

    const isRejecting = rejectMutation.isPending || rejectStudentMutation.isPending || banInstructorMutation.isPending || rejectMufadalaMutation.isPending;

    const handleConfirm = () => {
        if (targetId && rejectionReason.trim()) {
            const options = { onSuccess: () => { setRejectionReason(''); onClose(); } };

            if (targetType === 'instructor') rejectMutation.mutate({ id: targetId, reason: rejectionReason }, options);
            else if (targetType === 'student') rejectStudentMutation.mutate({ id: targetId, reason: rejectionReason }, options);
            else if (targetType === 'accepted_instructor') banInstructorMutation.mutate({ id: targetId, reason: rejectionReason }, options);
            else if (targetType === 'mufadala') rejectMufadalaMutation.mutate({ applicationId: targetId, reason: rejectionReason }, options);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" />
                <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl z-[101] relative">
                    <h3 className="text-xl font-black text-slate-800 mb-4">
                        {targetType === 'instructor' ? 'سبب رفض طلب المعلم' : targetType === 'student' ? 'سبب حظر الطالب' : targetType === 'mufadala' ? 'سبب رفض طلب المفاضلة' : 'سبب حظر المعلم'}
                    </h3>
                    <textarea
                        className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-blue-500 transition-colors"
                        rows={4} value={rejectionReason} onChange={(e) => setRejectionReason(e.target.value)}
                        placeholder="اكتب السبب هنا..."
                    />
                    <div className="flex gap-3 mt-6">
                        <Button onClick={handleConfirm} disabled={isRejecting || !rejectionReason.trim()} className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3">
                            {isRejecting ? 'جاري الإرسال...' : 'تأكيد العملية'}
                        </Button>
                        <Button onClick={onClose} className="flex-1 bg-slate-400 text-slate-600 hover:bg-slate-800 py-3">إلغاء</Button>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default RejectModal;