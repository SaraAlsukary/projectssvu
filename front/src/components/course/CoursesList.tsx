import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import { useCourses, type Course } from '../../hook/useCourse';
import { CourseCard } from './CourseCard';
import Navbar from '../templates/Navbar';
import Footer from '../templates/Footer';
import { CheckoutModal } from '../templates/CheckoutModal';
import { useState } from 'react';
interface ICourse {
    id: number;
    title: string;
    price: number;
    type: 'plan' | 'video' | 'file' | 'course';
    image_url?: string;
};
const CoursesList = () => {
    // جلب الدورات من السيرفر
    const { data: courses, isLoading } = useCourses();
    const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState<ICourse | null>(null);

    const handleOpenCheckout = (course: ICourse) => {
        setSelectedItem({ id: course.id, title: course.title, price: course.price, type: 'course' });
        setIsCheckoutModalOpen(true);
    };
    if (isLoading) {
        return <div className="text-center p-10">جاري تحميل الدورات المتاحة</div>;
    }

    return (
        <><Navbar />
            <div className="container mx-auto py-20 px-4">
                <div className="flex items-center justify-end gap-3 mb-8">
                    <BookOpen className="text-blue-600" size={32} />
                    <h2 className="text-2xl font-bold text-slate-800">الدورات التعليمية المتاحة</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {courses?.map((course: Course) => (
                        <motion.div
                            key={course.id}
                            whileHover={{ y: -5 }}
                            className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl transition-all"
                        >
                            {/* الصورة */}
                            <CourseCard course={course} key={course.id} onPurchase={() => handleOpenCheckout(course as any)} />
                        </motion.div>
                    ))}
                </div>
                {/* المودال هنا مرة واحدة فقط في الصفحة */}
                <CheckoutModal
                    isOpen={isCheckoutModalOpen}
                    onClose={() => setIsCheckoutModalOpen(false)}
                    item={selectedItem}
                />
            </div>

            <Footer /></>
    );
};

export default CoursesList;