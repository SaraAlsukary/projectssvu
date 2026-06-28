// src/components/instructor/FileManagement.tsx
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, Loader2, Trash2, Edit3, Download, Eye, X } from 'lucide-react';
import { useCourseFile } from '../../hook/useCourseFile';

const FileManagement = ({ activeTab, changeTab }: any) => {
    const { files, isLoading, uploadFile, updateFile, deleteFile } = useCourseFile();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    // تعريف حالات التعديل والعرض محلياً داخل المكون
    const [editingFile, setEditingFile] = useState<any>(null);
    const [previewFile, setPreviewFile] = useState<any>(null);

    const [formData, setFormData] = useState({
        title: '', department: '', file_type: 'Summary', description: '', is_free: true, price: ''
    });

    // تصفير البيانات تماماً عند مغادرة التبويبة (لضمان أن خيار "إضافة جديد" يعمل دائماً بشكل نظيف)
    useEffect(() => {
        if (activeTab !== 'uploadFile') {
            setEditingFile(null);
            setFormData({ title: '', department: '', file_type: 'Summary', description: '', is_free: true, price: '' });
            setSelectedFile(null);
        }
    }, [activeTab]);

    // دالة مخصصة للتعامل مع ضغطة زر التعديل
    const handleEditClick = (file: any) => {
        setEditingFile(file);
        // تعبئة البيانات فوراً في نفس اللحظة
        setFormData({
            title: file.title || '',
            department: file.department || '',
            file_type: file.file_type || 'Summary',
            description: file.description || '',
            is_free: file.is_free === 1 || file.is_free === true || file.is_free === '1',
            price: file.price || ''
        });
        changeTab('uploadFile');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const data = new FormData();
        data.append('title', formData.title);
        data.append('department', formData.department);
        data.append('file_type', formData.file_type);
        data.append('description', formData.description);
        data.append('is_free', formData.is_free ? '1' : '0');

        if (!formData.is_free && formData.price) {
            data.append('price', formData.price);
        }

        if (selectedFile) data.append('course_file', selectedFile);

        const onSuccessParams = {
            onSuccess: () => {
                setFormData({ title: '', department: '', file_type: 'Summary', description: '', is_free: true, price: '' });
                setSelectedFile(null);
                setEditingFile(null);
                changeTab('myFiles');
            }
        };

        if (editingFile) {
            data.append('_method', 'PUT');
            updateFile.mutate({ id: editingFile.id, formData: data }, onSuccessParams);
        } else {
            uploadFile.mutate(data, onSuccessParams);
        }
    };

    if (isLoading) return <div className="flex justify-center text-blue-600"><Loader2 className="animate-spin" size={40} /></div>;

    if (activeTab === 'uploadFile') {
        return (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto w-full">
                <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-[#0047AB] text-center mb-6">{editingFile ? 'تعديل الملف' : 'رفع ملف جديد'}</h2>
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs font-bold text-gray-500">عنوان الملف</label>
                                <input required value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl text-sm" />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-500">الاختصاص</label>
                                <select required value={formData.department} onChange={e => setFormData({ ...formData, department: e.target.value })} className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl text-sm outline-none focus:border-blue-400">
                                    <option value="" disabled>اختر التخصص...</option>
                                    <optgroup label="كلية المعلوماتية والاتصالات">
                                        <option value="ITE">الهندسة المعلوماتية (ITE)</option>
                                        <option value="BAIT">تقانة المعلومات (BAIT)</option>
                                        <option value="BACT">تقانة الاتصالات (BACT)</option>
                                        <option value="BIT">ماجستير تقانة المعلومات (BIT)</option>
                                    </optgroup>
                                    <optgroup label="كلية العلوم الإدارية">
                                        <option value="BSCM">العلوم الإدارية (BSCM)</option>
                                        <option value="BHRM">إدارة الموارد البشرية (BHRM)</option>
                                        <option value="BTHM">السياحة وإدارة الفنادق (BTHM)</option>
                                    </optgroup>
                                    <optgroup label="كلية العلوم الإنسانية">
                                        <option value="BL">الحقوق (BL)</option>
                                        <option value="BMC">الإعلام والاتصال (BMC)</option>
                                        <option value="EDUC">دبلوم التأهيل التربوي (EDUC)</option>
                                    </optgroup>
                                    <optgroup label="المعاهد التقانية">
                                        <option value="TIC">المعهد التقاني للحاسوب (TIC)</option>
                                        <option value="TIBA">المعهد التقاني لإدارة الأعمال (TIBA)</option>
                                        <option value="TITH">المعهد التقاني للعلوم السياحية والفندقية (TITH)</option>
                                    </optgroup>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-bold text-gray-500">وصف الملف (اختياري)</label>
                            <textarea value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl text-sm h-24" />
                        </div>

                        <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl">
                            <label className="flex items-center gap-2 cursor-pointer font-bold text-sm">
                                <input type="checkbox" checked={formData.is_free} onChange={e => setFormData({ ...formData, is_free: e.target.checked })} className="w-4 h-4 text-blue-600" />
                                الملف مجاني
                            </label>
                            {!formData.is_free && (
                                <input type="number" placeholder="السعر (ل.س)" required value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} className="bg-white border border-gray-200 p-2 rounded-lg text-sm w-32" />
                            )}
                        </div>

                        <div onClick={() => fileInputRef.current?.click()} className={`border-2 border-dashed p-6 text-center cursor-pointer rounded-xl ${selectedFile ? 'border-green-400 bg-green-50' : 'border-blue-200 bg-blue-50'}`}>
                            <UploadCloud size={40} className={`mx-auto mb-2 ${selectedFile ? 'text-green-500' : 'text-blue-400'}`} />
                            <p className="font-bold text-sm">{selectedFile ? selectedFile.name : 'اضغط لاختيار الملف (اختياري عند التعديل)'}</p>
                            <input type="file" ref={fileInputRef} className="hidden" onChange={e => setSelectedFile(e.target.files?.[0] || null)} />
                        </div>

                        <button disabled={uploadFile.isPending || updateFile.isPending} className="w-full bg-[#00C853] text-white py-3 rounded-xl font-bold flex justify-center items-center gap-2">
                            {(uploadFile.isPending || updateFile.isPending) && <Loader2 className="animate-spin" size={20} />}
                            {editingFile ? 'حفظ التعديلات ✔' : 'رفع الملف ✔'}
                        </button>
                    </form>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden relative">
            <table className="w-full text-right text-sm">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="p-4">الملف</th>
                        <th className="p-4">الحالة</th>
                        <th className="p-4 text-center">التحميلات</th>
                        <th className="p-4">الإجراءات</th>
                    </tr>
                </thead>
                <tbody>
                    {files.map((file: any) => (
                        <tr key={file.id} className="border-t hover:bg-gray-50">
                            <td className="p-4 font-bold">{file.title}</td>
                            <td className="p-4">
                                <span className={`px-2 py-1 rounded text-xs ${file.is_free ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                    {file.is_free ? 'مجاني' : 'مدفوع'}
                                </span>
                            </td>
                            <td className="p-4 text-center text-green-600 font-bold">{file.downloads}</td>
                            <td className="p-4 flex gap-3">
                                <button onClick={() => deleteFile.mutate(file.id)} className="text-red-400 hover:text-red-600"><Trash2 size={18} /></button>
                                {/* استخدام دالة handleEditClick الجديدة */}
                                <button onClick={() => handleEditClick(file)} className="text-blue-400 hover:text-blue-600"><Edit3 size={18} /></button>
                                <button onClick={() => setPreviewFile(file)} className="text-green-500 hover:text-green-700"><Eye size={18} /></button>
                                <a href={file.link} target="_blank" rel="noreferrer" className="text-gray-400 hover:text-gray-600"><Download size={18} /></a>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <AnimatePresence>
                {previewFile && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
                            className="bg-white rounded-2xl shadow-xl w-full max-w-4xl h-[85vh] flex flex-col overflow-hidden relative"
                        >
                            <div className="flex justify-between items-center p-4 border-b">
                                <h3 className="text-lg font-bold text-gray-800">{previewFile.title}</h3>
                                <button onClick={() => setPreviewFile(null)} className="text-gray-400 hover:text-red-500 bg-gray-100 rounded-full p-2 transition-colors">
                                    <X size={20} />
                                </button>
                            </div>
                            <div className="flex-1 bg-gray-100 p-2">
                                <iframe src={previewFile.link} className="w-full h-full rounded-xl border border-gray-200 bg-white" title={previewFile.title}></iframe>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default FileManagement;