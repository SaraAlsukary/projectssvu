import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../../../components/ui/Button';
import { useAdmin } from '../../../hook/useAdmin';

const BroadcastTab = () => {
    const { useBroadcast } = useAdmin();
    const broadcastMutation = useBroadcast();
    const [broadcastForm, setBroadcastForm] = useState({ title: '', message: '' });

    const handleBroadcastSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        broadcastMutation.mutate(broadcastForm, {
            onSuccess: () => setBroadcastForm({ title: '', message: '' })
        });
    };

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="max-w-2xl bg-white p-8 rounded-3xl border shadow-sm mx-auto mt-10">
            <h2 className="text-xl font-bold text-slate-800 mb-6">إرسال إعلان للجميع</h2>
            <form onSubmit={handleBroadcastSubmit} className="space-y-5">
                <input
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
                    placeholder="عنوان الإعلان"
                    value={broadcastForm.title}
                    onChange={e => setBroadcastForm({ ...broadcastForm, title: e.target.value })}
                    required
                />
                <textarea
                    rows={5}
                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all resize-none"
                    placeholder="محتوى الإعلان..."
                    value={broadcastForm.message}
                    onChange={e => setBroadcastForm({ ...broadcastForm, message: e.target.value })}
                    required
                />
                <Button
                    type="submit"
                    disabled={broadcastMutation.isPending || !broadcastForm.title.trim() || !broadcastForm.message.trim()}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 font-black"
                >
                    {broadcastMutation.isPending ? 'جاري النشر...' : 'نشر الإعلان الآن'}
                </Button>
            </form>
        </motion.div>
    );
};

export default BroadcastTab;