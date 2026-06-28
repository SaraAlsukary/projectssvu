// أيقونات واجهة المستخدم من Lucide
import { Mail, Phone } from 'lucide-react';
// أيقونات العلامات التجارية من FontAwesome (react-icons)
import { FaFacebookF, FaInstagram, FaTelegram } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-slate-950 text-slate-300 border-t border-slate-900 py-16 px-[6%] md:px-[8%] font-sans" dir="rtl">
            <div className="max-w-7xl mx-auto">

                {/* القسم العلوي: شبكة المحتوى */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 pb-12 border-b border-slate-800/60">

                    {/* عمود التعريف بالمنصة */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <span className="text-2xl font-black text-white tracking-wide bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
                                ProjectsVU
                            </span>
                        </div>
                        <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
                            نحن هنا لنجعل الحياة الجامعية أسهل وأكثر كفاءة لطلابنا في سورية وخارجها، عبر تقديم حلول برمجية وخدمات تعليمية متكاملة.
                        </p>

                        {/* أيقونات التواصل الاجتماعي */}
                        <div className="flex items-center gap-3 pt-2">
                            <a href="https://www.facebook.com/share/17ip98KC5Q/" target='_blank' className="w-9 h-9 bg-slate-900 hover:bg-blue-600 text-slate-400 hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 shadow-sm">
                                <FaFacebookF size={16} />
                            </a>
                            <a href="https://t.me/techmindarabic" target='_blank' className="w-9 h-9 bg-slate-900 hover:bg-blue-400 text-slate-400 hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 shadow-sm">
                                <FaTelegram size={16} />
                            </a>
                            <a href="https://www.instagram.com/techmind_ar?igsh=MXRqejBvc243engxaw==" target='_blank' className="w-9 h-9 bg-slate-900 hover:bg-pink-600 text-slate-400 hover:text-white rounded-xl flex items-center justify-center transition-all duration-300 shadow-sm">
                                <FaInstagram size={18} />
                            </a>

                        </div>
                    </div>

                    {/* عمود الروابط السريعة */}
                    <div className="space-y-4 md:pr-8 lg:pr-16">
                        <h4 className="font-bold text-white text-base tracking-wide border-r-2 border-blue-500 pr-2">
                            روابط سريعة
                        </h4>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link to="/about" className="flex items-center gap-1.5 text-slate-400 hover:text-blue-400 transition-all duration-200 transform hover:translate-x-[-4px]">
                                    <span>عن المنصة</span>
                                </Link>
                            </li>
                            <li>
                                <Link to="/faq" className="flex items-center gap-1.5 text-slate-400 hover:text-blue-400 transition-all duration-200 transform hover:translate-x-[-4px]">
                                    <span>الالأسئلة الشائعة</span>
                                </Link>
                            </li>
                            <li>
                                <Link to="/privacy-policy" className="flex items-center gap-1.5 text-slate-400 hover:text-blue-400 transition-all duration-200 transform hover:translate-x-[-4px]">
                                    <span>سياسة الخصوصية</span>
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* عمود معلومات الاتصال */}
                    <div className="space-y-4">
                        <h4 className="font-bold text-white text-base tracking-wide border-r-2 border-blue-500 pr-2">
                            تواصل معنا
                        </h4>
                        <ul className="space-y-3 text-sm">
                            <li className="flex items-center gap-3 text-slate-400 hover:text-slate-200 transition-colors">
                                <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-slate-500">
                                    <Phone size={16} />
                                </div>
                                <span className="tracking-wider select-all font-mono text-right w-full block" dir="ltr">
                                    +963 951 749 557
                                </span>
                            </li>
                            <li className="flex items-center gap-3 text-slate-400 hover:text-slate-200 transition-colors">
                                <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-slate-500">
                                    <Mail size={16} />
                                </div>
                                <a href="mailto:projectssvu@gmail.com" className="hover:text-blue-400 transition-colors select-all">
                                    projectssvu@gmail.com
                                </a>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* القسم السفلي: الحقوق */}
                <div className="flex flex-col sm:flex-row items-center justify-between mt-8 text-xs text-slate-500 gap-4">
                    <p className="text-center sm:text-right">
                        جميع الحقوق محفوظة © {new Date().getFullYear()}{' '}
                        <span className="font-bold text-slate-400">ProjectsVU</span>
                    </p>
                    <div className="flex items-center gap-4">
                        <Link to="/terms" className="hover:text-slate-400 cursor-pointer transition-colors">شروط الاستخدام</Link>
                        <span className="w-1 h-1 bg-slate-800 rounded-full" />
                        <Link to="/support" className="hover:text-slate-400 cursor-pointer transition-colors">الدعم الفني</Link>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;