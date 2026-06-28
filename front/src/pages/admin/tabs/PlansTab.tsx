import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Edit, Trash2, Plus, Package, X, Loader2 } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { usePlans, useDeletePlan, useCreatePlan, useUpdatePlan, type Plan, type CreatePlanInput } from '../../../hook/usePlan';

const PlansTab = () => {
    // حالة حذف الباقة
    const [actionId, setActionId] = useState<number | null>(null);

    // حالات إدارة نافذة الإضافة/التعديل (Modal)
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPlan, setEditingPlan] = useState<Plan | null>(null);

    // حالة النموذج (Form State)
    const [formData, setFormData] = useState<CreatePlanInput>({
        name: '',
        price: 0,
        duration_in_days: 30,
        description: '',
        downloads_quota: null,
        views_quota: null,
    });

    // الـ Hooks الخاصة بالـ API
    const { data: plansList, isLoading: isPlansLoading } = usePlans();
    const deletePlanMutation = useDeletePlan();
    const createPlanMutation = useCreatePlan();
    const updatePlanMutation = useUpdatePlan();

    // تحديث بيانات النموذج عند فتح المودال للتعديل أو الإضافة
    useEffect(() => {
        if (editingPlan) {
            setFormData({
                name: editingPlan.name,
                price: editingPlan.price,
                duration_in_days: editingPlan.duration_in_days,
                description: editingPlan.description || '',
                downloads_quota: editingPlan.downloads_quota,
                views_quota: editingPlan.views_quota,
            });
        } else {
            setFormData({
                name: '',
                price: 0,
                duration_in_days: 30,
                description: '',
                downloads_quota: null,
                views_quota: null,
            });
        }
    }, [editingPlan, isModalOpen]);

    // معالجة تغييرات المدخلات
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;

        let parsedValue: any = value;
        if (type === 'number') {
            // السماح بترك الحقل فارغاً (null) للتحميلات والمشاهدات
            parsedValue = value === '' ? null : Number(value);
        }

        setFormData(prev => ({ ...prev, [name]: parsedValue }));
    };

    // معالجة إرسال النموذج (Submit)
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (editingPlan) {
            updatePlanMutation.mutate(
                { id: editingPlan.id, data: formData },
                { onSuccess: closePlanModal }
            );
        } else {
            createPlanMutation.mutate(
                formData,
                { onSuccess: closePlanModal }
            );
        }
    };

    const openPlanModal = (plan?: Plan) => {
        setEditingPlan(plan || null);
        setIsModalOpen(true);
    };

    const closePlanModal = () => {
        setIsModalOpen(false);
        setEditingPlan(null);
    };

    const handleDelete = (id: number) => {
        if (window.confirm('هل أنت متأكد من حذف هذه الباقة نهائياً؟')) {
            setActionId(id);
            deletePlanMutation.mutate(id);
        }
    };

    const isSubmitting = createPlanMutation.isPending || updatePlanMutation.isPending;

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="space-y-6 relative">

            {/* شريط التحكم العلوي */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border shadow-sm mb-6">
                <div className="text-slate-800 font-bold flex items-center gap-2">
                    <Package className="text-blue-600" size={24} />
                    <h3>إدارة الباقات والاشتراكات</h3>
                </div>
                <Button onClick={() => openPlanModal()} className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2 shadow-lg shadow-blue-600/20 px-6">
                    <Plus size={18} /> إضافة باقة جديدة
                </Button>
            </div>

            {/* قائمة الباقات */}
            {isPlansLoading ? (
                <div className="text-center p-20 animate-pulse text-slate-400">جاري تحميل الباقات...</div>
            ) : plansList?.length === 0 ? (
                <div className="text-center p-20 text-slate-500">لا توجد باقات متاحة حالياً. أضف باقة جديدة للبدء.</div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {plansList?.map((plan: Plan) => (
                        <div key={plan.id} className="bg-white p-5 rounded-2xl border flex flex-col justify-between gap-4 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex gap-4 items-start w-full">
                                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 font-bold shrink-0">
                                    {plan.price > 0 ? '$' : 'مجاني'}
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <h3 className="font-bold text-slate-800 text-lg">{plan.name}</h3>
                                        <span className="text-lg font-black text-blue-600">
                                            {plan.price > 0 ? `${plan.price}$` : 'مجاناً'}
                                        </span>
                                    </div>
                                    <p className="text-sm text-slate-500 mt-1 line-clamp-2">{plan.description}</p>

                                    <div className="flex flex-wrap gap-2 mt-3">
                                        <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">المدة: <strong className="text-slate-800">{plan.duration_in_days} يوم</strong></span>
                                        <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">التحميلات: <strong className="text-slate-800">{plan.downloads_quota ?? 'غير محدود'}</strong></span>
                                        <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">المشاهدات: <strong className="text-slate-800">{plan.views_quota ?? 'غير محدود'}</strong></span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center justify-end gap-2 mt-2 pt-4 border-t border-slate-100">
                                <Button onClick={() => openPlanModal(plan)} className="bg-amber-700 text-white hover:bg-amber-900 px-4 text-xs flex items-center gap-1">
                                    <Edit size={14} /> تعديل
                                </Button>
                                <Button onClick={() => handleDelete(plan.id)} disabled={deletePlanMutation.isPending && actionId === plan.id} className="bg-red-600   hover:bg-red-900 text-white px-4 text-xs flex items-center gap-1 transition-colors">
                                    <Trash2 size={14} /> {deletePlanMutation.isPending && actionId === plan.id ? 'جاري...' : 'حذف'}
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* نافذة (Modal) الإضافة / التعديل */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={!isSubmitting ? closePlanModal : undefined} className="absolute inset-0 bg-black/50" />

                        <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative bg-white rounded-2xl w-full max-w-2xl p-6 shadow-xl z-10 max-h-[90vh] overflow-y-auto custom-scrollbar">
                            <div className="flex items-center justify-between mb-6 border-b pb-3">
                                <h2 className="text-xl font-bold text-slate-800">
                                    {editingPlan ? 'تعديل الباقة' : 'إضافة باقة جديدة'}
                                </h2>
                                <button onClick={closePlanModal} disabled={isSubmitting} className="text-slate-400 hover:text-slate-600 disabled:opacity-50">
                                    <X size={24} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {/* اسم الباقة */}
                                    <div className="space-y-1">
                                        <label className="text-sm font-bold text-slate-700">اسم الباقة <span className="text-red-500">*</span></label>
                                        <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full p-2.5 bg-slate-50 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="مثال: الباقة الذهبية" />
                                    </div>

                                    {/* السعر */}
                                    <div className="space-y-1">
                                        <label className="text-sm font-bold text-slate-700">السعر بالدولار ($) <span className="text-red-500">*</span></label>
                                        <input required type="number" min="0" step="0.01" name="price" value={formData.price ?? ''} onChange={handleChange} className="w-full p-2.5 bg-slate-50 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="0 للمجاني" />
                                    </div>

                                    {/* المدة الزمنية */}
                                    <div className="space-y-1">
                                        <label className="text-sm font-bold text-slate-700">المدة (بالأيام) <span className="text-red-500">*</span></label>
                                        <input required type="number" min="1" name="duration_in_days" value={formData.duration_in_days ?? ''} onChange={handleChange} className="w-full p-2.5 bg-slate-50 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="مثال: 30" />
                                    </div>

                                    {/* حد التحميلات */}
                                    <div className="space-y-1">
                                        <label className="text-sm font-bold text-slate-700">حد التحميلات (اتركه فارغاً لللامحدود)</label>
                                        <input type="number" min="0" name="downloads_quota" value={formData.downloads_quota ?? ''} onChange={handleChange} className="w-full p-2.5 bg-slate-50 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="لامحدود" />
                                    </div>

                                    {/* حد المشاهدات */}
                                    <div className="space-y-1">
                                        <label className="text-sm font-bold text-slate-700">حد المشاهدات (اتركه فارغاً لللامحدود)</label>
                                        <input type="number" min="0" name="views_quota" value={formData.views_quota ?? ''} onChange={handleChange} className="w-full p-2.5 bg-slate-50 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all" placeholder="لامحدود" />
                                    </div>
                                </div>

                                {/* الوصف */}
                                <div className="space-y-1">
                                    <label className="text-sm font-bold text-slate-700">وصف الباقة <span className="text-red-500">*</span></label>
                                    <textarea required rows={3} name="description" value={formData.description} onChange={handleChange} className="w-full p-2.5 bg-slate-50 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none" placeholder="اكتب وصفاً مفصلاً لمميزات هذه الباقة..." />
                                </div>

                                {/* أزرار التحكم */}
                                <div className="flex justify-end gap-3 pt-6 border-t mt-6">
                                    <Button type="button" onClick={closePlanModal} disabled={isSubmitting} className="bg-slate-200 text-slate-700 hover:bg-slate-300">
                                        إلغاء
                                    </Button>
                                    <Button type="submit" disabled={isSubmitting} className="bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-2 min-w-[120px] justify-center">
                                        {isSubmitting ? <Loader2 size={18} className="animate-spin" /> : (editingPlan ? 'حفظ التعديلات' : 'إضافة الباقة')}
                                    </Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default PlansTab;