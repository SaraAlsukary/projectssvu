import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Star, PlayCircle, Eye, ArrowRight, FileText, Loader2, X, Lock } from 'lucide-react';
import { useInstructors } from '../hook/useInstructors';
import { useAuthContext } from '../context/AuthContext';
import toast from 'react-hot-toast';
import api from '../api/axiosConfig';
import { useVideos } from '../hook/useVideo'; 
import { CheckoutModal } from '../components/templates/CheckoutModal';
import { useCourseFile } from '../hook/useCourseFile';

const InstructorProfile = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { instructors, isLoading, addRating } = useInstructors();
    const { user } = useAuthContext();
    const { videos } = useVideos(Number(id));
    const { files } = useCourseFile(Number(id));
    const [instructor, setInstructor] = useState<any>(null);
    const [activeTab, setActiveTab] = useState<'files' | 'videos'>('files');
    const [hoverRating, setHoverRating] = useState(0);

    // حالات العرض (Modals)
    const [previewFile, setPreviewFile] = useState<any>(null);
    const [previewVideo, setPreviewVideo] = useState<string | null>(null);

    // حالة التحميل لمنع تحميل كل الأزرار
    const [loadingVideoId, setLoadingVideoId] = useState<number | null>(null);
    const [loadingFileId, setLoadingFileId] = useState<number | null>(null);
    const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
    const [itemToPurchase, setItemToPurchase] = useState<any>(null);

    useEffect(() => {
        if (instructors && id) {
            const found = instructors.find((ins: any) => ins.id === Number(id));
            if (found) setInstructor(found);
            else navigate('/instructors');
        }
    }, [instructors, id, navigate]);

    const handleRate = (rateValue: number) => {
        if (!user) {
            toast.error('يجب أن تقوم بتسجيل الدخول أولاً');
            return;
        }
        addRating.mutate({ instructorId: Number(id), rating: rateValue });
    };

    const handlePurchase = (itemId: number, type: 'file' | 'video' | 'plan', title: string, price: number) => {
        if (!user) {
            toast.error('يجب تسجيل الدخول لإتمام عملية الشراء');
            return;
        }

        // تجهيز البيانات للمودال
        setItemToPurchase({
            id: itemId,
            type: type,
            title: title,
            price: price
        });

        setIsCheckoutModalOpen(true);
    };

    const handleDownload = async (fileId: number, fileName: string) => {
        setLoadingFileId(fileId); // تشغيل التحميل لهذا الملف فقط
        const loadingToast = toast.loading('جاري تجهيز الملف...');

        try {
            const response = await api.get(`/course-files/${fileId}/download`, {
                responseType: 'blob',
            });

            const contentType = (response.headers['content-type'] as string) || 'application/pdf';
            const blob = new Blob([response.data], { type: contentType });

            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', fileName);

            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);

            toast.success('تم التحميل بنجاح', { id: loadingToast });
        } catch (error: any) {
            if (error.response?.status === 403) {
                toast.error('يجب عليك شراء هذا الملف أولاً', { id: loadingToast });
            } else {
                toast.error('حدث خطأ أثناء تحميل الملف', { id: loadingToast });
            }
        } finally {
            setLoadingFileId(null); // إيقاف التحميل
        }
    };

    const handleWatchVideo = async (videoId: number) => {
        if (!user) {
            toast.error('يجب أن تقوم بتسجيل الدخول للمشاهدة');
            return;
        }

        setLoadingVideoId(videoId);
        try {
            const response = await api.get(`/course-videos/${videoId}/watch`);
            if (response.data.success) {
                console.log(response.data.video_url)
                setPreviewVideo(response.data.video_url);
            }
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'غير مصرح لك بالمشاهدة');
        } finally {
            setLoadingVideoId(null);
        }
    };

    const closeVideo = () => {
        setPreviewVideo(null);
    };

    // دالة مساعدة للتأكد من حالة "المجاني" (لأن Laravel قد يرسلها 1 أو true)
    const checkIsFree = (isFreeValue: any) => {
        return isFreeValue === 1 || isFreeValue === true || isFreeValue === '1';
    };

    // دالة مساعدة لعرض السعر بشكل صحيح ومنع ظهور كلمة null
    const renderPrice = (isFree: boolean, price: any) => {
        if (isFree) {
            return <span className="text-green-500 font-bold">مجاني</span>;
        }
        if (price === null || price === undefined || price === 0 || price === 'null') {
            return <span className="text-gray-500 font-bold">غير محدد</span>;
        }
        return `${price} ل.س`;
    };

    if (isLoading || !instructor) {
        return <div className="min-h-screen flex items-center justify-center bg-[#F4F7F6]"><Loader2 className="animate-spin text-[#0047AB]" size={40} /></div>;
    }

    return (
        <div className="min-h-screen bg-[#F4F7F6] font-cairo" dir="rtl">
            <header className="bg-white p-4 shadow-sm flex items-center gap-4 px-[8%] sticky top-0 z-40">
                <button onClick={() => navigate('/instructors')} className="text-gray-500 hover:text-[#0047AB] transition-colors p-2 bg-gray-50 rounded-full">
                    <ArrowRight size={24} />
                </button>
                <h1 className="font-bold text-gray-800 text-lg">العودة لقائمة المدرسين</h1>
            </header>

            <main className="max-w-5xl mx-auto px-4 py-8">
                {/* رأس الملف الشخصي */}
                <div className="bg-white rounded-3xl p-8 shadow-sm flex flex-col md:flex-row items-center md:items-start gap-8 mb-8 border border-gray-100 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-[#0047AB]/5 rounded-bl-[100px] pointer-events-none" />
                    <div className="w-32 h-32 bg-blue-50 rounded-full flex items-center justify-center text-6xl flex-shrink-0 overflow-hidden border-4 border-white shadow-lg z-10">
                        {instructor.avatar ? <img src={instructor.avatar} alt="" className="w-full h-full object-cover" /> : <span>👨‍🏫</span>}
                    </div>
                    <div className="flex-1 text-center md:text-right z-10">
                        <h2 className="text-3xl font-black text-[#0047AB] mb-2">{instructor.name}</h2>
                        <span className="inline-block bg-blue-50 text-blue-700 text-sm font-bold px-4 py-1.5 rounded-full mb-4">
                            {instructor.specialization}
                        </span>
                        <div className="bg-gray-50 p-4 rounded-2xl w-full max-w-sm mx-auto md:mx-0 flex flex-col items-center md:items-start">
                            <p className="text-xs text-gray-500 mb-2 font-bold">تقييمك للمدرس</p>
                            <div className="flex gap-1" onMouseLeave={() => setHoverRating(0)}>
                                {[1, 2, 3, 4, 5].map((star) => (
                                    <button
                                        key={star}
                                        onMouseEnter={() => setHoverRating(star)}
                                        onClick={() => handleRate(star)}
                                        disabled={addRating.isPending}
                                        className={`transform transition-transform hover:scale-125 ${addRating.isPending ? 'opacity-50' : ''}`}
                                    >
                                        <Star size={24} fill={(hoverRating || Math.round(instructor.rating)) >= star ? "#f59e0b" : "none"} className={(hoverRating || Math.round(instructor.rating)) >= star ? "text-amber-500" : "text-gray-300"} />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* أزرار التبديل - تم التعديل لقراءة الطول من المصفوفات المرجعة من الهوكس مباشرة */}
                <div className="flex gap-4 mb-6">
                    <button onClick={() => setActiveTab('files')} className={`flex-1 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${activeTab === 'files' ? 'bg-[#0047AB] text-white shadow-lg' : 'bg-white text-gray-500 hover:bg-gray-50'}`}>
                        <FileText size={20} /> الملفات ({files?.length || 0})
                    </button>
                    <button onClick={() => setActiveTab('videos')} className={`flex-1 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${activeTab === 'videos' ? 'bg-[#0047AB] text-white shadow-lg' : 'bg-white text-gray-500 hover:bg-gray-50'}`}>
                        <PlayCircle size={20} /> الفيديوهات ({videos?.length || 0})
                    </button>
                </div>

                <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 min-h-[400px]">
                    <AnimatePresence mode="wait">
                        <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="grid gap-4">

                            {/* تبويب الملفات - تم التعديل للاعتماد الكامل على مصفوفة files */}
                            {activeTab === 'files' && (
                                files && files.length > 0 ? files.map((file: any) => {
                                    const isFree = checkIsFree(file.is_free);
                                    const canAccess = isFree || file.is_purchased;

                                    return (
                                        <div key={file.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:border-blue-200 transition-all">
                                            <div className="flex items-center gap-4">
                                                <div className="bg-white p-3 rounded-xl text-blue-600 shadow-sm"><FileText size={24} /></div>
                                                <div>
                                                    <h4 className="font-bold text-gray-800 text-sm md:text-base">{file.title}</h4>
                                                    <div className="flex gap-4 mt-1 text-xs text-gray-500">
                                                        <span>النوع: {file.file_type || 'PDF'}</span>
                                                        <span>• السعر: {renderPrice(isFree, file.price)}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                {canAccess ? (
                                                    <>
                                                        <button onClick={() => setPreviewFile(file)} className="p-2 text-blue-500 bg-blue-50 rounded-lg hover:bg-blue-100"><Eye size={20} /></button>
                                                        <button onClick={() => handleDownload(file.id, file.title + '.pdf')} disabled={loadingFileId === file.id} className="p-2 text-green-500 bg-green-50 rounded-lg hover:bg-green-100 disabled:opacity-50">
                                                            {loadingFileId === file.id ? <Loader2 size={20} className="animate-spin" /> : <Download size={20} />}
                                                        </button>
                                                    </>
                                                ) : (
                                                    <button
                                                        onClick={() => handlePurchase(file.id, 'file', file.title, file.price)}
                                                        className="px-4 py-2 bg-amber-50 text-amber-600 rounded-lg font-bold hover:bg-amber-500 hover:text-white transition-all flex items-center gap-2"
                                                    >
                                                        <Lock size={18} /> شراء
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    )
                                }) : <p className="text-center text-gray-400 py-10 font-bold">لا توجد ملفات متاحة حالياً</p>
                            )}

                            {/* تبويب الفيديوهات - تم التعديل للاعتماد الكامل على مصفوفة videos */}
                            {activeTab === 'videos' && (
                                videos && videos.length > 0 ? videos.map((video: any) => {
                                    const isFree = checkIsFree(video.is_free);
                                    const canAccess = isFree || video.is_purchased;

                                    return (
                                        <div key={video.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:border-blue-200 transition-all">
                                            <div className="flex items-center gap-4">
                                                <div className="bg-white p-3 rounded-xl text-red-500 shadow-sm"><PlayCircle size={24} /></div>
                                                <div>
                                                    <h4 className="font-bold text-gray-800 text-sm md:text-base">{video.title}</h4>
                                                    <div className="flex gap-4 mt-1 text-xs text-gray-500">
                                                        <span>المدة: {video.duration || '--:--'}</span>
                                                        <span>• السعر: {renderPrice(isFree, video.price)}</span>
                                                    </div>
                                                </div>
                                            </div>

                                            {canAccess ? (
                                                <button
                                                    onClick={() => handleWatchVideo(video.id)}
                                                    disabled={loadingVideoId === video.id}
                                                    className="px-4 py-2 bg-red-50 text-red-600 rounded-lg font-bold hover:bg-red-500 hover:text-white transition-all flex items-center gap-2 disabled:opacity-50"
                                                >
                                                    {loadingVideoId === video.id ? <Loader2 size={18} className="animate-spin" /> : <PlayCircle size={18} />}
                                                    مشاهدة
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => handlePurchase(video.id, 'video', video.title, video.price)}
                                                    className="px-4 py-2 bg-amber-50 text-amber-600 rounded-lg font-bold hover:bg-amber-500 hover:text-white transition-all flex items-center gap-2"
                                                >
                                                    <Lock size={18} /> شراء
                                                </button>
                                            )}
                                        </div>
                                    )
                                }) : <p className="text-center text-gray-400 py-10 font-bold">لا توجد فيديوهات متاحة حالياً</p>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>

            {/* نافذة استعراض الملف */}
            <AnimatePresence>
                {previewFile && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
                        <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="bg-white rounded-2xl w-full max-w-4xl h-[85vh] flex flex-col overflow-hidden relative">
                            <div className="flex justify-between items-center p-4 border-b">
                                <h3 className="font-bold">{previewFile.title}</h3>
                                <button onClick={() => setPreviewFile(null)} className="p-2 bg-gray-100 rounded-full hover:bg-red-100 hover:text-red-500"><X size={20} /></button>
                            </div>
                            <iframe src={previewFile.link} className="w-full flex-1 bg-gray-100" title={previewFile.title} />
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* نافذة استعراض الفيديو */}
            <AnimatePresence>
                {previewVideo && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4">
                        <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} exit={{ scale: 0.95 }} className="bg-black rounded-2xl w-full max-w-4xl overflow-hidden relative shadow-2xl">
                            <button onClick={closeVideo} className="absolute top-4 right-4 z-10 p-2 bg-black/50 text-white rounded-full hover:bg-red-500 transition-colors"><X size={24} /></button>
                            <video controls autoPlay className="w-full h-auto max-h-[85vh] outline-none" src={previewVideo}>
                                متصفحك لا يدعم مشغل الفيديو.
                            </video>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <CheckoutModal
                isOpen={isCheckoutModalOpen}
                onClose={() => setIsCheckoutModalOpen(false)}
                item={itemToPurchase}
            />
        </div>
    );
};

export default InstructorProfile;