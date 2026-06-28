import { ShoppingCart, Calendar } from 'lucide-react';
import { Button } from '../../components/ui/Button';

interface CourseCardProps {
    course: {
        id: number;
        title: string;
        description: string;
        price: number;
        start_date: string;
        image_url?: string;
    };
    onPurchase: () => void
}

export const CourseCard = ({ course, onPurchase }: CourseCardProps & { onPurchase: () => void }) => {
    // حالة للتحكم في المودال

    return (
        <div className="group bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">

            {/* قسم الصورة والسعر */}
            <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                <img
                    src={course.image_url || '/placeholder-course.jpg'}
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-xl font-black text-blue-600 shadow-sm flex items-center gap-1 z-10">
                    {course.price}$
                </div>
            </div>

            {/* قسم المحتوى */}
            <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 bg-blue-50 w-fit px-3 py-1.5 rounded-lg mb-4">
                    <Calendar size={14} />
                    <span>تبدأ في: {course.start_date || 'قريباً'}</span>
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {course.title}
                </h3>
                <p className="text-sm text-slate-500 line-clamp-3 mb-6 flex-1 leading-relaxed">
                    {course.description}
                </p>

                {/* زر الإجراء */}
                <div className="mt-auto pt-5 border-t border-slate-100">
                    <Button
                        // ✅ عند النقر، نفتح المودال بدلاً من دفع العملية فوراً
                        onClick={onPurchase}
                        className="w-full bg-slate-900 hover:bg-blue-600 text-white font-medium py-3.5 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 shadow-md"
                    >
                        <ShoppingCart size={18} />
                        <span>اشترك الآن</span>
                    </Button>
                </div>
            </div>

         
        </div>
    );
};