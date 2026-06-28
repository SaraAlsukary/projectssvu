// src/components/instructor/Sidebar.tsx
import  { useRef, useState } from 'react';
import { LayoutDashboard, FilePlus, FolderEdit, Settings, Camera, X, Video, Film } from 'lucide-react';
import { useAuth } from '../../hook/useAuth';

const Sidebar = ({ activeTab, changeTab, user, isMobile, onClose }: any) => {
    const { updateAvatar } = useAuth();
    const avatarInputRef = useRef<HTMLInputElement>(null);
    const [avatarURL, setAvatarURL] = useState('');

    const handleUpdateAvatar = () => {
        if (avatarInputRef.current?.files?.[0]) {
            setAvatarURL(URL.createObjectURL(avatarInputRef.current.files[0]));
            updateAvatar.mutate(avatarInputRef.current?.files?.[0]);
        }
    };
    
    const menuItems = [
        { id: 'dashboard', label: 'نظرة عامة', icon: <LayoutDashboard size={20} /> },
        { id: 'uploadFile', label: 'رفع مادة علمية', icon: <FilePlus size={20} /> },
        { id: 'myFiles', label: 'إدارة الملفات', icon: <FolderEdit size={20} /> },
        { id: 'uploadVideo', label: 'رفع فيديو جديد', icon: <Video size={20} /> },
        { id: 'myVideos', label: 'إدارة الفيديوهات', icon: <Film size={20} /> },
        { id: 'settings', label: 'تغيير كلمة المرور', icon: <Settings size={20} /> },
    ];

    return (
        <>
            {isMobile && (
                <div className="flex justify-end p-4">
                    <button onClick={onClose} className="p-2 text-gray-500"><X /></button>
                </div>
            )}
            <div className="p-8 text-center border-b border-gray-100 relative">
                <div className="relative group w-24 h-24 mx-auto mb-4 cursor-pointer">
                    <div className="w-full h-full bg-blue-50 rounded-full flex items-center justify-center text-4xl border-2 border-white shadow-sm overflow-hidden">
                        {avatarURL || user?.avatar ? (
                            <img src={avatarURL || user?.avatar} alt="Avatar" className="w-full h-full object-cover" />
                        ) : (
                            <span>👨‍🏫</span>
                        )}
                    </div>
                    <div onClick={() => avatarInputRef.current?.click()} className="absolute inset-0 bg-blue-600/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-[10px] font-bold">
                        <Camera size={16} />
                        <div>تغيير الصورة</div>
                        <input ref={avatarInputRef} type="file" onChange={handleUpdateAvatar} className='hidden' />
                    </div>
                </div>
                <h3 className="text-[#0047AB] font-bold text-lg leading-tight">{user?.full_name}</h3>
                <p className="text-gray-400 text-xs mt-1">{user?.specialization}</p>
            </div>

            <nav className="flex-grow mt-4 overflow-y-auto">
                <ul className="space-y-1 px-2">
                    {menuItems.map((item) => (
                        <li
                            key={item.id}
                            onClick={() => changeTab(item.id)}
                            className={`flex items-center gap-3 px-6 py-4 rounded-xl cursor-pointer transition-all ${activeTab === item.id ? 'bg-blue-50 text-[#0047AB] font-bold' : 'text-gray-500 hover:bg-gray-50'
                                }`}
                        >
                            {item.icon}
                            <span className="text-sm">{item.label}</span>
                        </li>
                    ))}
                </ul>
            </nav>
        </>
    );
};

export default Sidebar;