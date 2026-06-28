import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X, AlertCircle, CheckCircle, ArrowRight } from 'lucide-react';
import { useMarkAsRead, useNotifications } from '../../hook/useNotification'; // الهوك الذي أنشأناه

export const NotificationIcon= () => {
    const [isOpen, setIsOpen] = useState(false);
    const { data: notifications } = useNotifications();
    const markAsRead = useMarkAsRead();
    return (
        <div className="relative">
            {/* أيقونة الجرس */}
            <button onClick={() => setIsOpen(!isOpen)} className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Bell size={24} className="text-gray-700" />
                {notifications?.length > 0 && (
                    <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                        {notifications.length}
                    </span>
                )}
            </button>

            {/* نافذة الإشعارات */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
                        <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            className="absolute left-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-gray-100 z-50 overflow-hidden"
                        >
                            <div className="p-4 border-b flex justify-between items-center bg-gray-50">
                                <h3 className="font-bold text-gray-800">التنبيهات</h3>
                                <button onClick={() => setIsOpen(false)}><X size={18} /></button>
                            </div>

                            <div className="max-h-96 overflow-y-auto p-2">
                                {notifications?.length > 0 ? (
                                    notifications.map((n: any) => (
                                        <div key={n.id} onClick={() => markAsRead.mutate(n.id)} className="p-3 hover:bg-blue-50 rounded-xl transition-colors mb-2 flex gap-3 items-start">
                                            <div className="mt-1 bg-amber-100 p-1.5 rounded-full text-amber-600">
                                                <AlertCircle size={16} />
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm font-bold text-gray-800">{n.data.message}</p>
                                                <p className="text-xs text-gray-500">باقة: {n.data.plan_name}</p>
                                                <a href={n.data.url} className="text-xs text-blue-600 font-bold flex items-center gap-1 mt-2 hover:underline">
                                                    تجديد الآن <ArrowRight size={12} />
                                                </a>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center py-8 text-gray-400">
                                        <CheckCircle size={40} className="mx-auto mb-2 opacity-50" />
                                        <p>لا توجد تنبيهات جديدة</p>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};