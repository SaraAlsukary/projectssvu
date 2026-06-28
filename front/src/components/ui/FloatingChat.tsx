import React, { useState, useRef, useEffect } from 'react';
import { useChat } from '../../context/ChatContext';
import { MessageCircle, X, Send, Minimize2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const FloatingChat = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { messages, sendMessage, isSending } = useChat();
    const [text, setText] = useState('');
    const scrollRef = useRef<HTMLDivElement>(null);

    // التمرير التلقائي للأسفل عند فتح النافذة أو وصول رسالة
    useEffect(() => {
        if (scrollRef.current && isOpen) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isOpen]);
    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!text.trim() || isSending) return;
        sendMessage(text);
        setText('');
    };

    return (
        <div className="fixed bottom-6 left-1.5 md:left-6 z-[999] font-sans" dir="rtl">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="mb-4 w-[350px] h-[450px] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
                    >
                        {/* رأس النافذة */}
                        <div className="p-4 bg-blue-600 text-white flex justify-between items-center shadow-sm">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                                <span className="font-bold text-sm">الدعم الفني</span>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="hover:bg-blue-700 p-1 rounded-lg transition-colors">
                                <Minimize2 size={18} />
                            </button>
                        </div>

                        {/* منطقة الرسائل */}
                        {/* منطقة الرسائل */}
                        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50 flex flex-col">
                            {messages.map((msg: any, idx: number) => {
                                // نتحقق من أن الرسالة من الآدمن
                                const isAdmin = msg.is_admin === 1 || msg.is_admin === true;
                                return (
                                    <div
                                        key={idx}
                                        className={`flex w-full ${isAdmin ? 'flex-row' : 'flex-row-reverse'}`}
                                    >
                                        <div className={`max-w-[80%] p-3 rounded-2xl text-[13px] shadow-sm ${isAdmin
                                                ? 'bg-white text-slate-700 rounded-tr-none border border-slate-200 ml-auto'
                                                : 'bg-blue-600 text-white rounded-tl-none mr-auto'
                                            }`}
                                        >
                                            {msg.message}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        {/* صندوق الإدخال */}
                        <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-100 flex gap-2">
                            <input
                                value={text}
                                onChange={(e) => setText(e.target.value)}
                                placeholder="اكتب رسالتك..."
                                className="flex-1 bg-slate-100 border-none rounded-xl px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-blue-500"
                            />
                            <button
                                type="submit"
                                disabled={isSending || !text.trim()}
                                className="bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700 disabled:opacity-50 transition-all shadow-md active:scale-95"
                            >
                                <Send size={18} className="rotate-180" />
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* زر الفتح العائم */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-colors ${isOpen ? 'bg-slate-800 text-white' : 'bg-blue-600 text-white'
                    }`}
            >
                {isOpen ? <X size={24} /> : <MessageCircle size={28} />}

                {/* إشعار أحمر بسيط في حال وجود رسائل جديدة لم يفتحها الطالب */}
                {!isOpen && (
                    <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 border-2 border-white rounded-full" />
                )}
            </motion.button>
        </div>
    );
};