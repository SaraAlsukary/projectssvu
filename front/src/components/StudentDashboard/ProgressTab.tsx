import { useCurrentSubscription } from '../../hook/useSubscribe'; // قم بتعديل مسار الاستيراد حسب مجلداتك

export const ProgressTab = () => {
    // استدعاء البيانات الحقيقية عبر React Query
    const { data: subscriptionData, isLoading, isError, error } = useCurrentSubscription();

    if (isLoading) {
        return (
            <div className="flex justify-center items-center py-12 flex-col gap-3">
                <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-gray-500 font-medium animate-pulse">جاري تحميل إحصائيات الاستهلاك...</p>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="bg-red-50 p-6 rounded-2xl border border-red-100 text-center">
                <h3 className="text-lg font-bold text-red-800 mb-1">حدث خطأ أثناء جلب البيانات</h3>
                <p className="text-red-600 text-sm">{error?.message || 'يرجى المحاولة لاحقاً'}</p>
            </div>
        );
    }

    // التحقق مما إذا كان لدى المستخدم اشتراك فعال
    if (!subscriptionData || !subscriptionData.has_active_subscription || !subscriptionData.quota_stats) {
        return (
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center animate-in fade-in slide-in-from-bottom-4">
                <div className="w-16 h-16 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">!</div>
                <h2 className="text-xl font-bold text-gray-800 mb-2">لا يوجد اشتراك فعال حالياً</h2>
                <p className="text-gray-500 max-w-md mx-auto text-sm leading-relaxed">
                    يبدو أنك غير مشترك في أي باقة أو أن اشتراكك السابق قد انتهى. اشترك الآن للاستفادة من الفيديوهات والملفات التعليمية.
                </p>
            </div>
        );
    }

    const { quota_stats } = subscriptionData;

    // دالة مساعدة لرسم شريط التقدم بمرونة تامة
    const renderProgressBar = (title: string, stat: { used: number, total: number, remaining: string }, colorType: string) => {
        const isUnlimited = stat.remaining === 'unlimited';

        // حساب النسبة المئوية للاستهلاك الحقيقي
        const percentage = isUnlimited ? 0 : Math.min((stat.used / stat.total) * 100, 100);

        // يتغير لون الشريط تلقائياً للأحمر كتحذير إذا استهلك الطالب أكثر من 80% من حصته
        const isDanger = percentage >= 80;
        const barColor = isDanger ? 'bg-red-500' : (colorType === 'blue' ? 'bg-blue-500' : 'bg-emerald-500');
        const bgColor = isDanger ? 'bg-red-100' : (colorType === 'blue' ? 'bg-blue-100' : 'bg-emerald-100');

        return (
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4 transition-all duration-300 hover:shadow-md">
                <div className="flex justify-between items-center">
                    <h3 className="text-lg font-bold text-gray-800">{title}</h3>
                    {isUnlimited ? (
                        <span className="px-3 py-1 bg-green-50 text-green-700 border border-green-200 rounded-full text-xs font-bold animate-pulse">
                            مفتوح / لامحدود
                        </span>
                    ) : (
                        <span className="text-sm font-medium text-gray-500">
                            المتبقي: <strong className={`text-base font-black ${isDanger ? 'text-red-600' : 'text-gray-800'}`}>{stat.remaining}</strong>
                        </span>
                    )}
                </div>

                {!isUnlimited ? (
                    <div>
                        {/* شريط التقدم المرئي المتحرك */}
                        <div className={`w-full h-3 rounded-full ${bgColor} overflow-hidden`}>
                            <div
                                className={`h-full ${barColor} transition-all duration-1000 ease-out`}
                                style={{ width: `${percentage}%` }}
                            ></div>
                        </div>

                        <div className="flex justify-between items-center mt-3 text-xs font-medium text-gray-500">
                            <span>المستهلك: <strong className="text-gray-700">{stat.used}</strong></span>
                            <span>الإجمالي المتاح: <strong className="text-gray-700">{stat.total}</strong></span>
                        </div>
                    </div>
                ) : (
                    <div className="text-xs font-medium text-gray-500 mt-2 bg-gray-50 p-3 rounded-xl border border-gray-100">
                        لقد استهلكت حتى الآن <strong className="text-gray-800 text-sm">{stat.used}</strong> وحدة، ويمكنك تصفح المزيد دون قيود.
                    </div>
                )}
            </div>
        );
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
            <div className="border-b border-gray-100 pb-4">
                <h2 className="text-2xl font-black text-gray-800">معدل استهلاك الباقة الحالية</h2>
                <p className="text-gray-500 text-sm mt-1">تابع حصتك المتبقية من المشاهدات وتحميل الملفات لضمان عدم انقطاع الخدمة.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {renderProgressBar('رصيد تحميل الملفات', quota_stats.downloads as any, 'blue')}
                {renderProgressBar('رصيد مشاهدة الفيديوهات', quota_stats.views as any, 'emerald')}
            </div>
        </div>
    );
};