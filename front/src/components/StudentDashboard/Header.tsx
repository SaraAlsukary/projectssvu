import { Menu, User as UserIcon } from 'lucide-react';

export const Header = ({ user, setSidebarOpen }: any) => {
    return (
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-6 shrink-0">
            <button className="lg:hidden p-2 text-gray-600" onClick={() => setSidebarOpen(true)}>
                <Menu size={24} />
            </button>

            <div className="flex items-center gap-3 mr-auto">
                <div className="text-left">
                    <p className="text-sm font-black text-gray-800 leading-none">{user?.full_name}</p>
                    <p className="text-[10px] text-gray-400 font-bold mt-1 text-left">طالب مسجل</p>
                </div>
                <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                    <UserIcon size={20} />
                </div>
            </div>
        </header>
    );
};