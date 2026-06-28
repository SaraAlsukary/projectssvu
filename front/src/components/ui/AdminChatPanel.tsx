import React, { useState, useRef, useEffect } from 'react';
import { useChat } from '../../context/ChatContext';
import { useAdmin } from '../../hook/useAdmin';
import { Send, User as UserIcon, Loader2, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

export const AdminChatPanel = () => {
    const { messages, sendMessage, isSending, selectedStudent, setSelectedStudent } = useChat();
    const { useChattingStudents } = useAdmin();
    const { data: students, isLoading: loadingStudents } = useChattingStudents();
    const [newMessage, setNewMessage] = useState('');
    const scrollRef = useRef<HTMLDivElement>(null);

    // التمرير لأسفل عند وصول رسائل جديدة
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTo({
                top: scrollRef.current.scrollHeight,
                behavior: 'smooth'
            });
        }
    }, [messages]);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || isSending) return;

        try {
            await sendMessage(newMessage);
            setNewMessage('');
        } catch (error) {
            console.error("Failed to send message", error);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex h-[600px] max-h-[80vh] bg-white rounded-3xl border overflow-hidden shadow-md"
        >
            {/* قائمة الطلاب - عرض ثابت */}
            <div className="w-1/3 border-l flex flex-col bg-slate-50/50">
                <div className="p-4 border-b bg-white font-bold text-sm text-slate-800 shrink-0">
                    المحادثات النشطة
                </div>
                <div className="flex-1 overflow-y-auto custom-scrollbar">
                    {loadingStudents ? (
                        <div className="p-10 flex justify-center"><Loader2 className="animate-spin text-blue-500" /></div>
                    ) : (
                        students?.map((student: any) => (
                            <button
                                key={student.id}
                                onClick={() => setSelectedStudent(student)}
                                className={`w-full p-4 flex items-center gap-3 border-b transition-all text-right ${selectedStudent?.id === student.id
                                    ? 'bg-blue-50 border-r-4 border-r-blue-500'
                                    : 'hover:bg-white'
                                    }`}
                            >
                                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 shrink-0">
                                    <UserIcon size={20} />
                                </div>
                                <div className="min-w-0">
                                    <p className="font-bold text-sm text-slate-800 truncate">{student.full_name}</p>
                                    <p className="text-[10px] text-slate-400">اضغط للمراسلة</p>
                                </div>
                            </button>
                        ))
                    )}
                </div>
            </div>

            {/* منطقة الشات - Flex Grow لتعبئة المساحة */}
            <div className="flex-1 flex flex-col bg-white min-w-0">
                {selectedStudent ? (
                    <>
                        {/* Header */}
                        <div className="p-4 border-b flex items-center gap-3 bg-white font-bold text-slate-700 shrink-0">
                            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs">
                                {selectedStudent.full_name.charAt(0)}
                            </div>
                            <span className="truncate">{selectedStudent.full_name}</span>
                        </div>

                        {/* Messages Area */}
                        <div
                            ref={scrollRef}
                            className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/30 custom-scrollbar"
                        >
                            {messages.length === 0 && (
                                <div className="text-center text-slate-400 text-xs mt-10">لا توجد رسائل سابقة</div>
                            )}
                            {messages.map((msg: any, idx: number) => {
                                // التأكد من حالة الآدمن (قد تأتي 1/0 أو true/false من لارافيل)
                                const isFromAdmin = msg.is_admin === 1 || msg.is_admin === true;

                                return (
                                    <div
                                        key={idx}
                                        className={`flex w-full ${isFromAdmin ? 'justify-start' : 'justify-end'}`}
                                    >
                                        <div className={`max-w-[75%] p-3 rounded-2xl text-sm shadow-sm ${isFromAdmin
                                                ? 'bg-blue-600 text-white rounded-br-none' // رسالة الآدمن (أنت) - يمين (بداية الـ RTL)
                                                : 'bg-white border border-slate-200 text-slate-700 rounded-bl-none' // رسالة الطالب - يسار
                                            }`}
                                        >
                                            {msg.message}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Input Form - تأكد أنه دائماً في الأسفل عبر shrink-0 */}
                        <form onSubmit={handleSend} className="p-4 border-t bg-white flex gap-2 shrink-0">
                            <input
                                value={newMessage}
                                onChange={e => setNewMessage(e.target.value)}
                                placeholder="اكتب ردك هنا..."
                                className="flex-1 bg-slate-100 border-none rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                            />
                            <button
                                type="submit"
                                disabled={isSending || !newMessage.trim()}
                                className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:grayscale transition-all shadow-md active:scale-95"
                            >
                                {isSending ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} className="rotate-180" />}
                            </button>
                        </form>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
                        <MessageSquare size={48} className="mb-2 opacity-5" />
                        <p className="text-sm font-medium">اختر طالباً من القائمة للبدء</p>
                    </div>
                )}
            </div>
        </motion.div>
    );
};