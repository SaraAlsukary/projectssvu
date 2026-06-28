import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAnnouncement } from '../../hook/usePublic';
import { Megaphone, X } from 'lucide-react';

const AnnouncementBar = () => {
    const { data: announcement, isLoading } = useAnnouncement();
    const [isVisible, setIsVisible] = React.useState(true);
    // إذا لم يوجد إعلان أو تم إغلاقه، لا تعرض شيئاً
    if (isLoading || !announcement || !isVisible) return;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -50, opacity: 0 }}
                dir='rtl'
                className="bg-gradient-to-r from-blue-600 to-indigo-700 fixed text-white p-3 shadow-md relative z-50 "
            >
                <div className="container mx-auto flex items-center justify-center gap-3 px-8">
                    <Megaphone size={18} className="animate-bounce" />
                    <div className="flex flex-col md:flex-row md:gap-4 items-center">
                        <span className="font-black text-sm uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded">
                            {announcement.title}
                        </span>
                        <p className="text-sm font-medium text-blue-50">
                            {announcement.message}
                        </p>
                    </div>

                    {/* زر الإغلاق */}
                    <button
                        onClick={() => setIsVisible(false)}
                        className="absolute right-4 hover:bg-white/10 p-1 rounded-full transition-colors"
                    >
                        <X size={18} />
                    </button>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default AnnouncementBar;