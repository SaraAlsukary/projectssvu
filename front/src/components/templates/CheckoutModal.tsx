import { useSubscribe } from '../../hook/useSubscribe'; // تأكد من صحة مسار الـ Hook لديك

export const CheckoutModal = ({ isOpen, onClose, item }:{isOpen:boolean,onClose:any,item:any}) => {
    // استدعاء الـ Mutation الخاص بالدفع الذي قمت ببنائه
    const { mutate: handlePayment, isPending } = useSubscribe();

    if (!isOpen || !item) return null;

    // دالة مساعدة لتحديد نص نوع المنتج بالعربية ونوعه للباك إند
    const getItemTypeLabel = (type: "plan" | "video" | "course" |"file") => {
        switch (type) {
            case 'plan': return 'باقة اشتراك';
            case 'video': return 'فيديو تعليمي';
            case 'course': return 'دورة تدريبية';
            case 'file': return 'ملف تعليمي';
            default: return 'مادة تعليمية';
        }
    };

    const onConfirmPayment = () => {
        // إرسال الطلب للباك إند بنفس الصيغة المطلوبة في الـ CheckoutRequest
        handlePayment({
            type: item.type,
            id: item.id
        });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200" dir="rtl">

            {/* بطاقة النافذة المنبثقة */}
            <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 max-w-md w-full overflow-hidden animate-in zoom-in-95 duration-200">

                {/* الرأس */}
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="text-lg font-black text-gray-800">تأكيد طلب الشراء</h3>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition-colors text-xl font-bold p-1"
                        disabled={isPending}
                    >
                        ✕
                    </button>
                </div>

                {/* المحتوى وتفاصيل الفاتورة المبدئية */}
                <div className="p-6 space-y-6">

                    <div className="text-center">
                        <span className="px-3 py-1 bg-blue-50 text-blue-700 border border-blue-100 rounded-full text-xs font-bold">
                            {getItemTypeLabel(item.type)}
                        </span>
                        <h4 className="text-xl font-black text-gray-900 mt-2 leading-snug">
                            {item.title || item.name}
                        </h4>
                    </div>

                    {/* تفاصيل السند المالي المبدئي */}
                    <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">طريقة الدفع المعتمدة:</span>
                            <span className="font-bold text-gray-800">بوابة شام كاش</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">العملة:</span>
                            <span className="font-bold text-gray-700">الليرة السورية (SYP)</span>
                        </div>

                        <div className="border-t border-gray-200 pt-3 mt-2 flex justify-between items-center">
                            <span className="text-gray-900 font-bold">المبلغ الإجمالي:</span>
                            <strong className="text-2xl font-black text-emerald-600">
                                {Number(item.price).toLocaleString()} ل.س
                            </strong>
                        </div>
                    </div>

                    {/* تنبيه أمني وتوجيهي للمستخدم */}
                    <div className="text-xs text-gray-500 bg-amber-50/50 border border-amber-100 p-3 rounded-xl leading-relaxed text-amber-800">
                        ℹ️ بالضغط على "تأكيد والانتقال للدفع"، سيتم ترحيل هذه العملية محاسبياً وتوجيهك بأمان إلى بوابة الدفع الإلكتروني لإتمام التحويل المالي عبر حسابك.
                    </div>
                </div>

                {/* أزرار التحكم */}
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 grid grid-cols-2 gap-3">
                    <button
                        onClick={onConfirmPayment}
                        disabled={isPending}
                        className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg shadow-emerald-100 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                        {isPending ? (
                            <>
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                <span>جاري التحويل...</span>
                            </>
                        ) : (
                            <span>تأكيد والدفع</span>
                        )}
                    </button>

                    <button
                        onClick={onClose}
                        disabled={isPending}
                        className="w-full py-3 bg-white hover:bg-gray-100 text-gray-700 border border-gray-200 font-bold rounded-xl transition-all disabled:opacity-50"
                    >
                        إلغاء الأمر
                    </button>
                </div>

            </div>
        </div>
    );
};