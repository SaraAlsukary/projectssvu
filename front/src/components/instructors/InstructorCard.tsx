import { motion } from 'framer-motion';
import { Download, Star, PlayCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const InstructorCard = ({ instructor }: { instructor: any }) => {
    const navigate = useNavigate();

    // حساب إجمالي التحميلات لكل معلم
    const getTotalDownloads = (files: any[]) => {
        return files?.reduce((acc, file) => acc + (file.downloads || 0), 0) || 0;
    };

    return (
        <motion.div
            whileHover={{ y: -8 }}
            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center hover:shadow-2xl hover:shadow-[#0047AB]/10 transition-all cursor-pointer flex flex-col h-full"
            onClick={() => navigate(`/instructors/${instructor.id}`)}
        >
            <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center text-4xl mx-auto mb-4 overflow-hidden border border-gray-100">
                {instructor?.avatar ? (
                    <img src={`${instructor.avatar}`} alt={instructor.name} className="w-full h-full object-cover" />
                ) : (
                    <span>👨‍🏫</span>
                )}
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-1">{instructor?.name}</h3>
            <span className="inline-block bg-blue-50 text-blue-700 text-xs font-black px-3 py-1 rounded-full mb-4">
                {instructor?.specialization}
            </span>

            <div className="mt-auto">
                <div className="flex justify-center items-center gap-4 text-gray-500 text-xs mb-3">
                    <div className="flex items-center gap-1">
                        <Download size={14} />
                        {/* استخدام دالة إجمالي التحميلات لعرض الرقم الفعلي */}
                        <span>التحميلات: {getTotalDownloads(instructor.files)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <PlayCircle size={14} />
                        {/* نعتمد على ما يجلبه الـ API الرئيسي من عدد الفيديوهات */}
                        <span>الفيديوهات: {instructor.videos?.length || 0}</span>
                    </div>
                </div>

                <div className="flex justify-center items-center gap-1 text-amber-500 mb-6 font-bold">
                    <Star size={16} fill="currentColor" />
                    <span className="text-sm text-gray-600">{instructor?.rating || 0}</span>
                </div>

                <button className="w-full bg-[#0047AB] text-white py-3 rounded-xl font-bold hover:bg-[#007BFF] transition-colors">
                    زيارة الصفحة الشخصية
                </button>
            </div>
        </motion.div>
    );
};

export default InstructorCard;