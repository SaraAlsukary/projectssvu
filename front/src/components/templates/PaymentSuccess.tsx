import { useSearchParams, Link } from 'react-router-dom';
import { useCheckPaymentStatus } from '../../hook/useSubscribe'; // عدل المسار حسب مشروعك

const PaymentSuccess = () => {
    const [searchParams] = useSearchParams();
    const transactionId = searchParams.get('transaction_id');

    // استدعاء الـ API للتأكيد الأمني للعملية
    const { data, isLoading, isError } = useCheckPaymentStatus(transactionId);

    if (isLoading) {
        return (
            <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 gap-3" dir="rtl">
                <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-gray-600 font-bold">جاري ترحيل وتأكيد عملية الدفع محاسبياً...</p>
            </div>
        );
    }

    // حماية: إذا كانت العملية غير ناجحة في الباك إند أو حدث خطأ
    if (isError || !data || (data.status !== 'active' && data.status !== 'completed')) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4" dir="rtl">
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-red-100 max-w-md w-full text-center">
                    <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">✕</div>
                    <h2 className="text-xl font-bold text-gray-800 mb-2">فشل تأكيد العملية</h2>
                    <p className="text-gray-500 text-sm mb-6">نعتذر، لم نتمكن من التحقق من صحة هذه العملية الممالية في سيرفراتنا.</p>
                    <Link to="/dashboard" className="block w-full py-3 bg-gray-800 text-white rounded-xl font-bold hover:bg-gray-700 transition-colors">العودة للوحة التحكم</Link>
                </div>
            </div>
        );
    }

    const { details } = data;

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4 md:p-8" dir="rtl">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 max-w-xl w-full p-6 md:p-8 animate-in fade-in zoom-in-95 duration-300">

                {/* أيقونة النجاح */}
                <div className="text-center mb-6">
                    <div className="w-20 h-20 bg-emerald-50 border-4 border-emerald-500 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl animate-bounce">
                        ✓
                    </div>
                    <h1 className="text-2xl font-black text-gray-900">تم تأكيد الدفع بنجاح!</h1>
                    <p className="text-gray-500 text-sm mt-1">تم تفعيل المادة التعليمية وإصدار السند المحاسبي بنجاح.</p>
                </div>

                {/* تفاصيل السند المالي المعتمد (التي طلبها مديرك) */}
                <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 space-y-4 mb-8">
                    <h3 className="text-sm font-bold text-gray-400 border-b border-gray-200 pb-2 mb-3">تفاصيل حركة الحساب</h3>

                    <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">رقم العملية (Transaction ID):</span>
                        <strong className="text-gray-800 font-mono tracking-wider text-base">{transactionId}</strong>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">المنتج / الباقة:</span>
                        <strong className="text-gray-800">{details.name}</strong>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">حساب / طريقة الدفع:</span>
                        <span className="px-3 py-1 bg-blue-50 text-blue-700 border border-blue-100 rounded-lg text-xs font-bold">
                            {details.channel || 'شام كاش'}
                        </span>
                    </div>

                    <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">توقيت التأكيد الفعلي:</span>
                        <strong className="text-gray-700 text-xs" dir="ltr">
                            {new Date(details.confirmed_at).toLocaleString('ar-EG')}
                        </strong>
                    </div>

                    <div className="border-t border-gray-200 pt-3 mt-2 flex justify-between items-center">
                        <span className="text-gray-900 font-bold">المبلغ المدفوع:</span>
                        <strong className="text-xl font-black text-emerald-600">{Number(details.amount).toLocaleString()} ل.س</strong>
                    </div>
                </div>

                {/* أزرار التوجيه */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Link
                        to="/dashboard"
                        className="py-3 px-4 bg-emerald-600 text-white text-center rounded-xl font-bold hover:bg-emerald-700 shadow-lg shadow-emerald-100 transition-all"
                    >
                        ابدأ الدراسة الآن
                    </Link>
                    <Link
                        to="/dashboard?tab=progress" // سيوجه المستخدم لتاب الإحصائيات الجديد الذي بنيناه!
                        className="py-3 px-4 bg-gray-100 text-gray-700 text-center rounded-xl font-bold hover:bg-gray-200 transition-all"
                    >
                        عرض رصيد الباقة
                    </Link>
                </div>

            </div>
        </div>
    );
};
export default PaymentSuccess