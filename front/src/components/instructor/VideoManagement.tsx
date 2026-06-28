// src/components/instructor/VideoManagement.tsx
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, Loader2, Trash2, Edit3, PlayCircle, Eye, X } from 'lucide-react';
import { useVideos } from '../../hook/useVideo';
import toast from 'react-hot-toast';
import { baseURL2 } from '../../api/axiosConfig';

const VideoManagement = ({ activeTab, changeTab }: any) => {
    const { videos, isLoading, uploadVideo, updateVideo, deleteVideo } = useVideos();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);

    // تعريف حالات التعديل والعرض محلياً داخل المكون
    const [editingVideo, setEditingVideo] = useState<any>(null);
    const [previewVideo, setPreviewVideo] = useState<any>(null);

    const [formData, setFormData] = useState({ title: '', duration: '', is_free: true, price: '' });

    // تصفير البيانات عند مغادرة التبويبة
    useEffect(() => {
        if (activeTab !== 'uploadVideo') {
            setEditingVideo(null);
            setFormData({ title: '', duration: '', is_free: true, price: '' });
            setSelectedFile(null);
        }
    }, [activeTab]);

    // دالة مخصصة للتعامل مع ضغطة زر التعديل
    // 1. دالة التعديل: تحويل السعر الصادم من الباك إند إلى نص لتجنب مشاكل حقل الإدخال
    const handleEditClick = (video: any) => {
        setEditingVideo(video);
        setFormData({
            title: video.title || '',
            duration: video.duration || '',
            is_free: video.is_free === 1 || video.is_free === true || video.is_free === '1',
            // تحويل السعر إلى نص بشكل صريح لضمان عدم تمرير قيم فارغة غريبة
            price: video.price !== null && video.price !== undefined ? String(video.price) : ''
        });
        changeTab('uploadVideo');
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!editingVideo && !selectedFile) {
            toast.error("يرجى اختيار ملف الفيديو أولاً قبل الرفع!");
            return;
        }

        const data = new FormData();
        data.append('title', formData.title);
        data.append('duration', formData.duration);
        data.append('is_free', formData.is_free ? '1' : '0');

        // الحل الاكيد: إرسال السعر دائماً؛ إذا كان مجاني نرسل '0' ليتعامل معه الباك إند بشكل صحيح
        data.append('price', formData.is_free ? '0' : String(formData.price || '0'));

        if (selectedFile) data.append('video_file', selectedFile);

        const onSuccess = () => {
            setFormData({ title: '', duration: '', is_free: true, price: '' });
            setSelectedFile(null);
            setEditingVideo(null);
            changeTab('myVideos');
        };

        if (editingVideo) {
            data.append('_method', 'PUT');
            updateVideo.mutate({ id: editingVideo.id, formData: data }, { onSuccess });
        } else {
            uploadVideo.mutate(data, { onSuccess });
        }
    };

    if (isLoading) return <div className="flex justify-center text-blue-600"><Loader2 className="animate-spin" size={40} /></div>;

    if (activeTab === 'uploadVideo') {
        return (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto w-full">
                <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-[#0047AB] text-center mb-6">{editingVideo ? 'تعديل بيانات الفيديو' : 'رفع فيديو جديد'}</h2>
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <div>
                            <label className="text-xs font-bold text-gray-500">عنوان الفيديو</label>
                            <input required value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl text-sm outline-none focus:border-blue-400" />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-gray-500">المدة الزمنية (مثال: 12:30)</label>
                            <input value={formData.duration} onChange={e => setFormData({ ...formData, duration: e.target.value })} className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl text-sm outline-none focus:border-blue-400" />
                        </div>

                        <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100">
                            <label className="flex items-center gap-2 cursor-pointer font-bold text-sm">
                                <input type="checkbox" checked={formData.is_free} onChange={e => setFormData({ ...formData, is_free: e.target.checked })} className="w-4 h-4 text-blue-600 rounded" />
                                الفيديو مجاني (متاح للجميع)
                            </label>
                            {!formData.is_free && (
                                <input
                                    type="number"
                                    placeholder="السعر (ل.س)"
                                    required
                                    value={formData.price}
                                    onChange={e => setFormData({ ...formData, price: e.target.value })}
                                    className="bg-white border border-gray-200 p-2 rounded-lg text-sm w-32 outline-none focus:border-blue-400"
                                />
                            )}
                        </div>

                        <div onClick={() => fileInputRef.current?.click()} className={`border-2 border-dashed p-6 text-center cursor-pointer rounded-xl transition-colors ${selectedFile ? 'border-green-400 bg-green-50' : 'border-blue-200 bg-blue-50/50 hover:bg-blue-50'}`}>
                            <UploadCloud size={40} className={`mx-auto mb-2 ${selectedFile ? 'text-green-500' : 'text-blue-400'}`} />
                            <p className="font-bold text-sm text-gray-600">{selectedFile ? selectedFile.name : 'اختر ملف الفيديو (اختياري عند التعديل)'}</p>
                            <input type="file" accept="video/*" ref={fileInputRef} className="hidden" onChange={e => setSelectedFile(e.target.files?.[0] || null)} />
                        </div>

                        <button disabled={uploadVideo.isPending || updateVideo.isPending} className="w-full bg-[#00C853] text-white py-3 rounded-xl font-bold flex justify-center items-center gap-2 hover:shadow-lg transition-all">
                            {(uploadVideo.isPending || updateVideo.isPending) && <Loader2 className="animate-spin" size={20} />}
                            {editingVideo ? 'حفظ التعديلات ✔' : 'رفع الفيديو ✔'}
                        </button>
                    </form>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden relative">
            <div className="overflow-x-auto">
                <table className="w-full text-right text-sm min-w-[600px]">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="p-4 text-gray-500">الفيديو</th>
                            <th className="p-4 text-center text-gray-500">الحالة</th>
                            <th className="p-4 text-center text-gray-500">المدة</th>
                            <th className="p-4 text-center text-gray-500">المشاهدات</th>
                            <th className="p-4 text-gray-500">الإجراءات</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {videos.map((video: any) => (
                            <tr key={video.id} className="hover:bg-gray-50 transition-colors">
                                <td className="p-4 font-bold flex items-center gap-2 text-gray-800">
                                    <PlayCircle className="text-blue-500" size={18} /> {video.title}
                                </td>
                                <td className="p-4 text-center">
                                    <span className={`px-2 py-1 rounded-md text-xs font-bold ${video.is_free ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                        {video.is_free ? 'مجاني' : `${video.price} ل.س`}
                                    </span>
                                </td>
                                <td className="p-4 text-center text-gray-500">{video.duration || '--:--'}</td>
                                <td className="p-4 text-center text-green-600 font-bold">{video.views}</td>
                                <td className="p-4">
                                    <div className="flex gap-3 items-center">
                                        <button onClick={() => { if (window.confirm('تأكيد حذف الفيديو نهائياً؟')) deleteVideo.mutate(video.id) }} className="text-red-400 hover:text-red-600"><Trash2 size={18} /></button>
                                        {/* استخدام دالة handleEditClick الجديدة */}
                                        <button onClick={() => handleEditClick(video)} className="text-blue-400 hover:text-blue-600"><Edit3 size={18} /></button>
                                        <button onClick={() => setPreviewVideo(video)} className="text-green-500 hover:text-green-700"><Eye size={18} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <AnimatePresence>
                {previewVideo && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }}
                            className="bg-black rounded-2xl shadow-2xl w-full max-w-4xl relative overflow-hidden"
                        >
                            <button
                                onClick={() => setPreviewVideo(null)}
                                className="absolute top-4 right-4 z-10 text-white hover:text-red-500 bg-black/50 hover:bg-white/20 rounded-full p-2 transition-all"
                            >
                                <X size={24} />
                            </button>
                            <div className="p-4 absolute top-0 left-0 right-0 bg-gradient-to-b from-black/70 to-transparent pointer-events-none">
                                <h3 className="text-lg font-bold text-white pl-12">{previewVideo.title}</h3>
                            </div>
                            <video
                                controls
                                autoPlay
                                className="w-full h-auto max-h-[80vh] outline-none"
                                src={`${baseURL2}/storage/${previewVideo.video_path}`}
                            >
                                المتصفح الخاص بك لا يدعم تشغيل الفيديو.
                            </video>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default VideoManagement;