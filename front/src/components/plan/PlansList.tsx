import React, { useState } from 'react';
import { usePlans } from '../../hook/usePlan';
import { useSubscribe } from '../../hook/useSubscribe';
import { CalendarDays, Download, MonitorPlay } from 'lucide-react';
import { CheckoutModal } from '../templates/CheckoutModal'; // ✅ استيراد المودال المجهز سابقاً

// تعريف واجهة مخصصة لكائن الشراء الممرر للمودال
interface SelectedItem {
    id: number;
    title: string;
    price: number;
    type: 'plan' | 'video' | 'file' | 'course';
}

const PlansList: React.FC = () => {
    const { data: plans, isLoading: plansLoading, isError, error } = usePlans();
    const { isPending: isSubscribing, variables } = useSubscribe();

    // ✅ الحالات الخاصة بالتحكم في فتح وإغلاق المودال وتخزين بيانات الباقة المحددة
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
    const [selectedItem, setSelectedItem] = useState<SelectedItem | null>(null);

    const handleOpenCheckout = (plan: any) => {
        // تجهيز البيانات بالصيغة الموحدة التي يفهمها المودال
        setSelectedItem({
            id: plan.id,
            title: plan.name,
            price: plan.price,
            type: 'plan' // هنا قمنا بتثبيت النوع كـ plan
        });
        setIsModalOpen(true);
    };

    if (plansLoading) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-slate-50">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="flex justify-center items-center min-h-screen bg-slate-50">
                <div className="bg-red-100 text-red-700 p-6 rounded-lg shadow-md text-center" dir="rtl">
                    <h2 className="text-2xl font-bold mb-2">عذراً، حدث خطأ أثناء جلب الباقات!</h2>
                    <p>{error?.message}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="py-16 bg-slate-50 min-h-screen" dir="rtl">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold text-blue-900 mb-4">اختر الباقة الأنسب لنجاحك</h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        نوفر لك خططاً مرنة تلبي احتياجاتك الأكاديمية. اشترك الآن عبر بوابة شام كاش واستمتع بالوصول الفوري.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans?.map((plan) => {
                        // التحقق مما إذا كانت هذه الباقة المعينة تخضع للمعالجة المالية الفورية بالخلفية
                        const isThisPlanLoading = isSubscribing && variables?.id === plan.id;

                        return (
                            <div
                                key={plan.id}
                                className={`bg-white rounded-2xl shadow-lg border-2 hover:-translate-y-2 transition-transform duration-300 overflow-hidden flex flex-col ${plan.name === 'الباقة الذهبية' ? 'border-blue-500 relative' : 'border-slate-100'
                                    }`}
                            >
                                {plan.name === 'الباقة الذهبية' && (
                                    <div className="bg-blue-500 text-white text-center py-2 text-sm font-bold">
                                        الأكثر طلباً للطلاب
                                    </div>
                                )}

                                <div className="p-8 flex-grow">
                                    <h3 className="text-2xl font-bold text-blue-900 mb-4">{plan.name}</h3>
                                    <div className="flex items-baseline text-blue-600 mb-6">
                                        <span className="text-4xl font-extrabold">
                                            {new Intl.NumberFormat('ar-SY').format(plan.price)}
                                        </span>
                                        <span className="text-lg font-medium mr-2">ل.س</span>
                                    </div>
                                    <p className="text-slate-600 mb-6 leading-relaxed">{plan.description}</p>

                                    <ul className="space-y-4 mb-8">
                                        <li className="flex items-center text-slate-700">
                                            <CalendarDays className="w-5 h-5 text-blue-500 ml-3" />
                                            <span>المدة: <strong>{plan.duration_in_days} يوم</strong></span>
                                        </li>
                                        <li className="flex items-center text-slate-700">
                                            <Download className="w-5 h-5 text-blue-500 ml-3" />
                                            <span>تحميل الملفات: <strong>{plan.downloads_quota === null ? 'لامحدود' : plan.downloads_quota}</strong></span>
                                        </li>
                                        <li className="flex items-center text-slate-700">
                                            <MonitorPlay className="w-5 h-5 text-blue-500 ml-3" />
                                            <span>مشاهدة الفيديوهات: <strong>{plan.views_quota === null ? 'لامحدود' : plan.views_quota}</strong></span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="p-8 pt-0 mt-auto">
                                    <button
                                        // ✅ استدعاء دالة فتح المودال بدلاً من دالة الـ Mutation المباشرة
                                        onClick={() => handleOpenCheckout(plan)}
                                        disabled={isSubscribing}
                                        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-3 px-6 rounded-xl transition-colors duration-200 flex justify-center items-center gap-2"
                                    >
                                        {isThisPlanLoading ? (
                                            <div className="w-5 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        ) : (
                                            <span>اشترك الآن</span>
                                        )}
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* ✅ تضمين المودال الموحد أسفل الصفحة واستدعائه بناءً على حالة التحكم */}
            <CheckoutModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                item={selectedItem}
            />
        </div>
    );
};

export default PlansList;