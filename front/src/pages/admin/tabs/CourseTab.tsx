import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Edit, Trash2, Plus, X, Loader2, BookOpen, Upload, Calendar, Tag, Image as ImageIcon, AlertTriangle } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { useCourses, useCreateCourse, useUpdateCourse, useDeleteCourse, type Course } from '../../../hook/useCourse';

const CoursesTab = () => {
    // حالات مودال الإضافة والتعديل
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCourse, setEditingCourse] = useState<Course | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    // حالات مودال الحذف
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [courseToDelete, setCourseToDelete] = useState<Course | null>(null);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        start_date: '',
    });

    const { data: coursesList, isLoading: isCoursesLoading } = useCourses();
    const createCourseMutation = useCreateCourse();
    const updateCourseMutation = useUpdateCourse();
    const deleteCourseMutation = useDeleteCourse();

    // ----------------- دوال مودال الإضافة والتعديل -----------------
    const openModal = (course?: Course) => {
        if (course) {
            setEditingCourse(course);
            setFormData({
                title: course.title,
                description: course.description,
                price: course.price.toString(),
                start_date: course.start_date || ''
            });
            setImagePreview(course.image_url || null);
        } else {
            setEditingCourse(null);
            setFormData({ title: '', description: '', price: '', start_date: '' });
            setImagePreview(null);
        }
        setImageFile(null);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setImageFile(null);
        setImagePreview(null);
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const data = new FormData();
        data.append('title', formData.title);
        data.append('description', formData.description);
        data.append('price', formData.price);
        data.append('start_date', formData.start_date);

        if (imageFile) {
            data.append('image', imageFile);
        }

        if (editingCourse) {
            data.append('_method', 'PUT');
            updateCourseMutation.mutate({ id: editingCourse.id, formData: data }, { onSuccess: closeModal });
        } else {
            createCourseMutation.mutate(data, { onSuccess: closeModal });
        }
    };

    const isSubmitting = createCourseMutation.isPending || updateCourseMutation.isPending;

    // ----------------- دوال مودال الحذف -----------------
    const openDeleteModal = (course: Course) => {
        setCourseToDelete(course);
        setIsDeleteModalOpen(true);
    };

    const closeDeleteModal = () => {
        setIsDeleteModalOpen(false);
        setTimeout(() => setCourseToDelete(null), 200); // تأخير بسيط لإنهاء الحركة (Animation)
    };

    const confirmDelete = () => {
        if (courseToDelete) {
            deleteCourseMutation.mutate(courseToDelete.id, {
                onSuccess: closeDeleteModal
            });
        }
    };

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">

            {/* الترويسة العلوية */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-white p-5 rounded-2xl border border-slate-100 shadow-sm gap-4">
                <div>
                    <div className="flex items-center gap-2 font-bold text-xl text-slate-800">
                        <BookOpen className="text-blue-600" size={24} />
                        <h2>إدارة الدورات التدريبية</h2>
                    </div>
                    <p className="text-sm text-slate-500 mt-1">أضف، عدل، أو احذف الدورات المتاحة للطلاب.</p>
                </div>
                <Button onClick={() => openModal()} className="bg-blue-600 hover:bg-blue-700 text-white shadow-md transition-all flex items-center gap-2 px-5 py-2.5 rounded-xl">
                    <Plus size={18} />
                    <span>إضافة دورة جديدة</span>
                </Button>
            </div>

            {/* حالة التحميل */}
            {isCoursesLoading && (
                <div className="flex justify-center items-center py-20">
                    <Loader2 className="animate-spin text-blue-600" size={40} />
                </div>
            )}

            {/* حالة عدم وجود دورات */}
            {!isCoursesLoading && coursesList?.length === 0 && (
                <div className="text-center py-16 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                    <BookOpen className="mx-auto text-slate-300 mb-3" size={48} />
                    <h3 className="text-lg font-semibold text-slate-700">لا توجد دورات حالياً</h3>
                    <p className="text-slate-500 mt-1 mb-4">ابدأ بإنشاء أول دورة تدريبية لك الآن.</p>
                    <Button onClick={() => openModal()} className="bg-black border text-blue-600 hover:bg-slate-400">
                        إضافة دورة
                    </Button>
                </div>
            )}

            {/* شبكة عرض الدورات */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {coursesList?.map((course) => (
                    <motion.div
                        layout
                        key={course.id}
                        className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col"
                    >
                        {/* صورة الدورة */}
                        <div className="relative h-48 overflow-hidden bg-slate-100">
                            {course.image_url ? (
                                <img
                                    src={course.image_url}
                                    alt={course.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-slate-300">
                                    <ImageIcon size={48} />
                                </div>
                            )}
                            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold text-blue-600 shadow-sm flex items-center gap-1">
                                <Tag size={14} />
                                {course.price} $
                            </div>
                        </div>

                        {/* تفاصيل الدورة */}
                        <div className="p-5 flex-1 flex flex-col">
                            <h4 className="font-bold text-lg text-slate-800 mb-2 line-clamp-1" title={course.title}>
                                {course.title}
                            </h4>
                            <p className="text-sm text-slate-500 mb-4 line-clamp-2 flex-1">
                                {course.description}
                            </p>

                            <div className="flex items-center gap-2 text-sm text-slate-600 bg-slate-50 p-2.5 rounded-lg mb-4">
                                <Calendar size={16} className="text-slate-400" />
                                <span>تبدأ في: <strong className="text-slate-700">{course.start_date}</strong></span>
                            </div>

                            {/* أزرار التحكم */}
                            <div className="flex justify-center gap-3 pt-4 border-t border-slate-100 mt-auto">
                                <Button
                                    onClick={() => openModal(course)}
                                    className="flex-1 bg-blue-600   text-white  hover:bg-blue-800 transition-colors flex justify-center items-center gap-1"
                                >
                                    <span>تعديل</span>
                                    <Edit size={16} />
                                </Button>
                                <Button
                                    onClick={() => openDeleteModal(course)} // <--- تم التعديل هنا
                                    className="px-3 flex items-center gap-1 bg-red-600   text-white hover:bg-red-800 transition-colors"
                                >
                                    <span>حذف</span>
                                    <Trash2 size={18} />
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* نافذة الإضافة / التعديل (Modal) */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[50] flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm overflow-y-auto">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl my-auto"
                        >
                            {/* رأس المودال */}
                            <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-slate-50/50">
                                <h3 className="font-bold text-xl text-slate-800">
                                    {editingCourse ? 'تعديل بيانات الدورة' : 'إضافة دورة جديدة'}
                                </h3>
                                <button onClick={closeModal} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
                                    <X size={20} />
                                </button>
                            </div>

                            {/* نموذج البيانات */}
                            <form onSubmit={handleSubmit} className="p-6 space-y-5">
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-slate-700">اسم الدورة</label>
                                    <input
                                        type="text"
                                        placeholder="مثال: دورة تطوير تطبيقات الويب"
                                        value={formData.title}
                                        onChange={e => setFormData({ ...formData, title: e.target.value })}
                                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                        required
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-slate-700">وصف شامل للدورة</label>
                                    <textarea
                                        placeholder="اكتب تفاصيل الدورة وماذا سيتعلم الطالب..."
                                        value={formData.description}
                                        onChange={e => setFormData({ ...formData, description: e.target.value })}
                                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all min-h-[100px] resize-y"
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div className="space-y-1">
                                        <label className="text-sm font-medium text-slate-700">السعر ($)</label>
                                        <input
                                            type="number"
                                            step="0.01"
                                            placeholder="0.00"
                                            value={formData.price}
                                            onChange={e => setFormData({ ...formData, price: e.target.value })}
                                            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                                            required
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-sm font-medium text-slate-700">تاريخ البداية</label>
                                        <input
                                            type="date"
                                            value={formData.start_date}
                                            onChange={e => setFormData({ ...formData, start_date: e.target.value })}
                                            className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-slate-700"
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2 pt-2">
                                    <label className="text-sm font-medium text-slate-700">صورة الغلاف</label>
                                    <div
                                        className={`relative flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${imagePreview ? 'border-blue-400 bg-blue-50/50' : 'border-slate-300 bg-slate-50 hover:bg-slate-100 hover:border-slate-400'}`}
                                        onClick={() => fileInputRef.current?.click()}
                                    >
                                        {imagePreview ? (
                                            <div className="relative w-full max-h-40 rounded-lg overflow-hidden flex justify-center">
                                                <img src={imagePreview} alt="Preview" className="h-40 object-contain rounded-lg shadow-sm" />
                                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity rounded-lg">
                                                    <span className="text-white font-medium flex items-center gap-2"><Edit size={16} /> تغيير الصورة</span>
                                                </div>
                                            </div>
                                        ) : (
                                            <>
                                                <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mb-3">
                                                    <Upload className="text-blue-500" size={24} />
                                                </div>
                                                <p className="text-sm font-medium text-slate-700 mb-1">اضغط هنا لاختيار صورة</p>
                                                <p className="text-xs text-slate-400">يدعم صيغ JPG, PNG (الحد الأقصى 2MB)</p>
                                            </>
                                        )}
                                        <input type="file" accept="image/*" ref={fileInputRef} className="hidden" onChange={handleImageChange} />
                                    </div>
                                </div>

                                <div className="flex gap-3 pt-4 border-t border-slate-100 mt-6">
                                    <Button
                                        type="button"
                                        onClick={closeModal}
                                        className="flex-1 bg-slate-700 text-white text-slate-900 py-3 rounded-xl"
                                    >
                                        إلغاء
                                    </Button>
                                    <Button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="flex-[2] bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl shadow-md transition-all flex justify-center items-center gap-2"
                                    >
                                        {isSubmitting ? (
                                            <><Loader2 size={18} className="animate-spin" /> جاري الحفظ...</>
                                        ) : (
                                            'حفظ الدورة'
                                        )}
                                    </Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* ------------------ مودال تأكيد الحذف ------------------ */}
            <AnimatePresence>
                {isDeleteModalOpen && courseToDelete && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl p-6 text-center"
                        >
                            <div className="w-16 h-16 bg-red-600 text-white
                             rounded-full flex items-center justify-center mx-auto mb-4  ">
                                <AlertTriangle size={32} />
                            </div>

                            <h3 className="text-xl font-bold text-slate-800 mb-2">تأكيد الحذف</h3>

                            <p className="text-slate-500 mb-6 text-sm leading-relaxed">
                                هل أنت متأكد من رغبتك في حذف الدورة <br />
                                <span className="font-bold text-slate-800">"{courseToDelete.title}"</span>؟
                                <br /> لا يمكن التراجع عن هذا الإجراء لاحقاً.
                            </p>

                            <div className="flex gap-3">
                                <Button
                                    onClick={closeDeleteModal}
                                    className="flex-1 bg-slate-700 text-white hover:bg-slate-600 py-3 rounded-xl"
                                >
                                    تراجع
                                </Button>
                                <Button
                                    onClick={confirmDelete}
                                    disabled={deleteCourseMutation.isPending}
                                    className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl shadow-md flex justify-center items-center gap-2"
                                >
                                    {deleteCourseMutation.isPending ? (
                                        <Loader2 size={18} className="animate-spin" />
                                    ) : (
                                        'نعم، احذف'
                                    )}
                                </Button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

        </motion.div>
    );
};

export default CoursesTab;