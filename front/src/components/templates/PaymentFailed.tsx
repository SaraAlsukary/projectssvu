import { useSearchParams, Link } from 'react-router-dom';
import { useCheckPaymentStatus } from '../../hook/useSubscribe'; // نفس الـ Hook المستخدم في صفحة النجاح

 const PaymentFailed = () => {
    const [searchParams] = useSearchParams();
    const transactionId = searchParams.get('transaction_id');

    // الاستعلام عن حالة العملية من الباك إند للتأكيد الأمني والمحاسبي
    const { data, isLoading } = useCheckPaymentStatus(transactionId);

    if (isLoading) {
        return (
            <div className="min-h-screen flex flex-col justify-center items-center bg-gray-50 gap-3" dir="rtl">
                <div className="w-12 h-12 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-gray-600 font-bold">جاري التحقق من تفاصيل العملية المالية...</p>
            </div>
        );
    }

    const details = data?.details;

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4 md:p-8" dir="rtl">
            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 max-w-xl w-full p-6 md:p-8 animate-in fade-in zoom-in-95 duration-300">

                {/* أيقونة الفشل */}
                <div className="text-center mb-6">
                    <div className="w-20 h-20 bg-red-50 border-4 border-red-500 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl font-light">
                        ✕
                    </div>
                    <h1 className="text-2xl font-black text-gray-900">لم تكتمل عملية الدفع!</h1>
                    <p className="text-gray-500 text-sm mt-1">نأسف، رفضت بوابة الدفع "شام كاش" معالجة الطلب.</p>
                </div>

                {/* تفاصيل العملية المرفوضة للحسابات */}
                {transactionId && (
                    <div className="bg-red-50/50 rounded-2xl p-5 border border-red-100 space-y-4 mb-6">
                        <h3 className="text-sm font-bold text-red-400 border-b border-red-100 pb-2 mb-3">تفاصيل الحركة المالية المرفوضة</h3>

                        <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-500">رقم العملية (Transaction ID):</span>
                            <strong className="text-gray-800 font-mono tracking-wider">{transactionId}</strong>
                        </div>

                        {details && (
                            <>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-500">المادة المحاول شراؤها:</span>
                                    <strong className="text-gray-800">{details.name}</strong>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-500">حساب / طريقة الدفع:</span>
                                    <span className="text-gray-700 font-bold">{details.channel || 'شام كاش'}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-500">المبلغ المطلوب:</span>
                                    <strong className="text-red-600 font-bold">{Number(details.amount).toLocaleString()} ل.س</strong>
                                </div>
                            </>
                        )}
                    </div>
                )}

                {/* صندوق النصائح والإرشاد للطالب */}
                <div className="bg-amber-50/60 border border-amber-100 rounded-2xl p-4 mb-8 text-sm text-amber-800 space-y-2">
                    <h4 className="font-bold flex items-center gap-2">
                        💡 أسباب شائعة لفشل الدفع:
                    </h4>
                    <ul className="list-disc list-inside space-y-1 text-xs text-amber-700 pr-2">
                        <li>عدم كفاية الرصيد في حسابك المالي (سيريتل كاش / إم تي إن كاش).</li>
                        <li>تأخرت في كتابة رمز التأكيد وانتهت مهلة الجلسة (Timeout).</li>
                        <li>مشكلة مؤقتة في شبكة الاتصالات أو سيرفرات بوابة الدفع.</li>
                    </ul>
                </div>

                {/* أزرار التوجيه وإعادة المحاولة */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Link
                        to="/dashboard" // يوجه الطالب للوحة التحكم لإعادة المحاولة من صفحة الباقات أو الكورسات
                        className="py-3 px-4 bg-gray-900 text-white text-center rounded-xl font-bold hover:bg-gray-800 shadow-lg transition-all"
                    >
                        إعادة محاولة الدفع
                    </Link>
                    <a
                        href="https://t.me/your_support_bot" // يمكنك وضع رابط بوت الدعم الفني الخاص بكم هنا
                        target="_blank"
                        rel="noreferrer"
                        className="py-3 px-4 bg-white text-gray-700 border border-gray-200 text-center rounded-xl font-bold hover:bg-gray-50 transition-all"
                    >
                        التواصل مع الدعم التقني
                    </a>
                </div>

            </div>
        </div>
    );
};
export default PaymentFailed