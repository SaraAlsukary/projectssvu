import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, LogOut, LayoutDashboard, Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { useAuthContext } from '../../context/AuthContext';
import { useAuth } from '../../hook/useAuth';
import { NotificationIcon } from '../ui/NotificationIcon';

const Navbar: React.FC = () => {
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false); // حالة القائمة للجوال

    const { user, isAuthenticated } = useAuthContext();
    const { logout } = useAuth();

    const handleLogout = () => {
        logout.mutate();
        navigate('/');
        setIsMenuOpen(false);
    };

    return (
        <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md px-[5%] md:px-[8%] py-4 flex justify-between items-center shadow-sm" dir="rtl">
            {/* الشعار */}
            <div className="w-[150px] md:w-[180px]">
                <h2 className="text-xl md:text-2xl font-black text-[#0047AB]">
                    Projects<span className="text-[#007BFF]">VU</span>
                </h2>
            </div>

            {/* القائمة الرئيسية - مخفية في الجوال وتظهر في الشاشات المتوسطة */}
            <nav className="hidden md:block">
                <ul className="flex gap-8 list-none">
                    <li><Link to="/" className="text-[#0047AB] font-bold hover:text-[#007BFF] transition-colors">الرئيسية</Link></li>
                    <li><Link to="/instructors" className="text-gray-600 font-semibold hover:text-[#007BFF] transition-colors">مكتبة الملفات</Link></li>
                    <li><Link to="/plans" className="text-gray-600 font-semibold hover:text-[#007BFF] transition-colors">باقات المنصة</Link></li>
                    <li><Link to="/courses" className="text-gray-600 font-semibold hover:text-[#007BFF] transition-colors">دوراتنا</Link></li>
                    {user && <li><Link to="/projects" className="text-gray-600 font-semibold hover:text-[#007BFF] transition-colors">المشاريع</Link></li>}
                </ul>
            </nav>

            {/* منطقة الأزرار - سطح المكتب */}
            <div className="hidden md:flex gap-4 items-center">
                {isAuthenticated ? (
                    <div className="flex items-center gap-3">
                        <Button
                            variant="accent"
                            onClick={() => navigate(user?.account_type === 'instructor' && user?.status === 'active' ? '/instructor-dashboard' : user?.account_type === 'instructor' && user?.status === 'pending' ? '/waiting-approval' : user?.account_type === 'student' ? '/student-dashboard' : '/admin-panel')}
                            className="flex items-center gap-2"
                        >
                            <LayoutDashboard size={18} />
                            <span>لوحة التحكم</span>
                        </Button>
                        <NotificationIcon />
                        <div className="flex items-center gap-2 mr-2 bg-gray-50 px-3 py-1 rounded-full border border-gray-100">
                            <div className="bg-blue-100 text-blue-600 p-1.5 rounded-full cursor-pointer">
                                <User size={16} />
                            </div>
                            <span className="text-sm font-bold text-gray-700 max-w-[100px] truncate">
                                {user?.full_name?.split(' ')[0]}
                            </span>
                            <button onClick={handleLogout} className="text-red-500 hover:text-red-700 transition-colors mr-2 p-1">
                                <LogOut size={18} />
                            </button>
                        </div>
                    </div>
                ) : (
                    <>
                        {/* {user && <Button variant="accent" onClick={() => navigate('/registration')}>المفاضلة</Button>} */}
                        <Button variant="accent" onClick={() => navigate('/login')}>تسجيل دخول</Button>
                    </>
                )}
            </div>

            {/* زر القائمة للجوال فقط */}
            <div className="md:hidden flex items-center">
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-[#0047AB]">
                    {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* القائمة المنسدلة للجوال - تظهر فقط عند الضغط على الزر */}
            {isMenuOpen && (
                <div className="absolute top-full left-0 w-full bg-white border-b border-gray-100 p-5 flex flex-col gap-4 shadow-lg md:hidden">
                    <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-[#0047AB] font-bold py-2">الرئيسية</Link>
                    <Link to="/instructors" onClick={() => setIsMenuOpen(false)} className="text-gray-600 font-semibold py-2">مكتبة الملفات</Link>
                    <Link to="/courses" className="text-gray-600 font-semibold hover:text-[#007BFF] transition-colors">دوراتنا</Link>
                    <Link to="/plans" className="text-gray-600 font-semibold hover:text-[#007BFF] transition-colors">باقات المنصة</Link>

                    {user && <Link to="/projects" onClick={() => setIsMenuOpen(false)} className="text-gray-600 font-semibold py-2">المشاريع</Link>}
                    <hr />
                    <div className="flex flex-col gap-3">
                        {isAuthenticated ? (
                            <>
                                <Button onClick={() => { navigate('/dashboard'); setIsMenuOpen(false); }} className="w-full justify-center">لوحة التحكم</Button>
                                <button onClick={handleLogout} className="text-red-500 font-bold py-2">تسجيل الخروج</button>
                            </>
                        ) : (
                            <>
                                <Button variant="primary" onClick={() => { navigate('/login'); setIsMenuOpen(false); }} className="w-full justify-center">تسجيل دخول</Button>
                                {user && <Button variant="accent" onClick={() => { navigate('/registration'); setIsMenuOpen(false); }} className="w-full justify-center">المفاضلة</Button>}
                            </>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;