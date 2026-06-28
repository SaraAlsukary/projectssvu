import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAI } from '../hook/useAI'; // استيراد الهوك الجديد

interface Message {
    id: number;
    text: string;
    sender: 'ai' | 'user';
}

const AIConsultation: React.FC = () => {
    const { askAI } = useAI(); // استخدام الميوتايشن
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            text: "أهلاً بك في قسم الاستشارات الذكية لمنصة ProjectsVU! أنا هنا لمساعدتك في بلورة فكرة مشروع تخرجك. اشرح لي فكرتك ببساطة، وسأقوم بتحليلها نظرياً واقتراح أفضل التقنيات لتنفيذها.",
            sender: 'ai',
        },
    ]);
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, askAI.isPending]); // التمرير عند وجود رد جديد أو حالة تحميل

    const handleSend = async () => {
        if (!input.trim() || askAI.isPending) return;

        const userMsg: Message = {
            id: Date.now(),
            text: input,
            sender: 'user',
        };

        setMessages((prev) => [...prev, userMsg]);
        const currentInput = input; // حفظ النص لإرساله
        setInput('');

        // الطلب الحقيقي للـ API عبر Laravel
        askAI.mutate(currentInput, {
            onSuccess: (data) => {
                const aiResponse: Message = {
                    id: Date.now() + 1,
                    text: data.reply,
                    sender: 'ai',
                };
                setMessages((prev) => [...prev, aiResponse]);
            },
            onError: () => {
                const errorMsg: Message = {
                    id: Date.now() + 2,
                    text: "عذراً، واجهت مشكلة في الاتصال بالسيرفر. يرجى المحاولة مرة أخرى.",
                    sender: 'ai',
                };
                setMessages((prev) => [...prev, errorMsg]);
            }
        });
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className="h-screen bg-[#F4F7F6] flex flex-col font-cairo overflow-hidden" dir="rtl">
            {/* Header */}
            <header className="bg-white/95 p-4 shadow-sm flex justify-between items-center px-[8%] flex-shrink-0">
                <div className="font-bold text-[#0047AB] text-xl">ProjectsVU</div>
                <nav className="hidden md:flex gap-8">
                    <a href="/" className="text-gray-700 hover:text-[#007BFF] font-semibold">الرئيسية</a>
                    <a href="/projects" className="text-[#007BFF] font-bold border-b-2 border-[#007BFF]">المشاريع</a>
                </nav>
            </header>

            {/* شاشة الشات */}
            <div className="flex-grow flex flex-col max-w-4xl mx-auto w-full p-4 md:p-6 overflow-hidden">
                <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl flex-grow flex flex-col overflow-hidden border border-gray-100">

                    {/* منطقة الرسائل */}
                    <div className="flex-grow overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-gray-300">
                        <AnimatePresence>
                            {messages.map((msg) => (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div className={`max-w-[85%] p-4 rounded-2xl shadow-sm relative ${msg.sender === 'user'
                                        ? 'bg-[#0047AB] text-white rounded-bl-none'
                                        : 'bg-gray-100 text-gray-800 rounded-br-none border border-gray-200'
                                        }`}>
                                        <div className="flex items-start gap-3">
                                            {msg.sender === 'ai' && <Bot size={20} className="mt-1 text-[#0047AB]" />}
                                            <div className="text-sm leading-relaxed whitespace-pre-wrap">
                                                {msg.text}
                                                {/* عرض زر الواتساب فقط في رسائل الـ AI (باستثناء الرسالة الترحيبية الأولى) */}
                                                {msg.sender === 'ai' && msg.id !== 1 && (
                                                    <div className="mt-4">
                                                        <a href="https://wa.me/message/HQQBCKVFAFCDA1" target="_blank" rel="noreferrer" className="inline-block bg-[#00C853] text-white px-4 py-2 rounded-full text-xs font-bold hover:scale-105 transition-transform">
                                                            تواصل مع الدعم للبدء 💬
                                                        </a>
                                                    </div>
                                                )}
                                            </div>
                                            {msg.sender === 'user' && <User size={20} className="mt-1 text-blue-200" />}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        {/* حالة التحميل الحقيقية */}
                        {askAI.isPending && (
                            <div className="flex justify-start">
                                <div className="bg-gray-100 px-4 py-2 rounded-full text-xs text-gray-500 flex items-center gap-2">
                                    <Loader2 size={14} className="animate-spin text-[#0047AB]" />
                                    Rilo يحلل فكرتك الآن...
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* منطقة الإدخال */}
                    <div className="p-4 bg-white border-t border-gray-100 flex gap-3 items-center">
                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyPress}
                            disabled={askAI.isPending}
                            placeholder={askAI.isPending ? "يرجى الانتظار..." : "اكتب فكرة مشروعك هنا..."}
                            className="flex-grow bg-gray-50 border-2 border-gray-100 rounded-2xl p-3 text-sm focus:border-[#0047AB] focus:bg-white outline-none transition-all resize-none h-[56px] disabled:opacity-50"
                        />
                        <button
                            onClick={handleSend}
                            disabled={askAI.isPending || !input.trim()}
                            className="bg-[#0047AB] text-white w-[56px] h-[56px] rounded-2xl flex items-center justify-center hover:bg-[#007BFF] hover:scale-105 transition-all shadow-lg shadow-blue-200 disabled:bg-gray-400 disabled:shadow-none"
                        >
                            {askAI.isPending ? (
                                <Loader2 className="animate-spin" size={24} />
                            ) : (
                                <Send size={24} className="transform rotate-180" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            <footer className="bg-white py-3 text-center text-xs text-gray-400 border-t border-gray-100">
                جميع الحقوق محفوظة &copy; 2026 | فريق TechMind
            </footer>
        </div>
    );
};

export default AIConsultation;