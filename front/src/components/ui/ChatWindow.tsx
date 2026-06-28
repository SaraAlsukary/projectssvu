import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { useAuthContext } from '../../context/AuthContext';
import { useChat } from '../../context/ChatContext';


export const ChatWindow = () => {
    const { user } = useAuthContext(); // المستخدم المسجل حالياً (الآدمن)
    const [text, setText] = useState('');
    const { messages, sendMessage } = useChat();

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!text.trim()) return;
        sendMessage(text);
        setText('');
    };

    return (
        <div className="flex flex-col h-full bg-slate-50">
            {/* الرسائل */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 flex flex-col">
                {messages?.map((msg: any) => (
                    <div
                        key={msg.id}
                        className={`max-w-[70%] p-3 rounded-2xl text-sm shadow-sm ${msg.sender_id === user?.id
                            ? 'bg-blue-600 text-white self-end rounded-br-none'
                            : 'bg-white text-slate-700 self-start rounded-bl-none border border-slate-200'
                            }`}
                    >
                        {msg.message}
                        <div className={`text-[10px] mt-1 opacity-70 ${msg.sender_id === user?.id ? 'text-left' : 'text-right'}`}>
                            {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                    </div>
                ))}
            </div>

            {/* منطقة الإدخال */}
            <form onSubmit={handleSend} className="p-4 bg-white border-t border-slate-200 flex gap-2">
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="اكتب ردك هنا..."
                    className="flex-1 bg-slate-100 border-none rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
                <button
                    type="submit"
                    className="bg-blue-600 text-white p-2 rounded-xl hover:bg-blue-700 transition-colors"
                >
                    <Send size={20} />
                </button>
            </form>
        </div>
    );
};