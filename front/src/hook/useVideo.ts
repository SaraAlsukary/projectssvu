import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';
import api, { baseURL } from '../api/axiosConfig';
import axios from 'axios';

export interface CourseVideo {
    id: number;
    title: string;
    video_path: string;
    duration?: string;
    is_free: boolean;
    price?: number;
    views: number;
    created_at: string;
}

// إضافة البرامتر الاختياري instructorId للهوك
export const useVideos = (instructorId?: number) => {
    const queryClient = useQueryClient();

    // 1. جلب الفيديوهات (ديناميكي بناءً على وجود instructorId)
    const { data, isLoading, refetch } = useQuery({
        // تغيير الـ queryKey ليتضمن الـ id لضمان عدم تداخل الكاش بين المدرسين والطالب
        queryKey: instructorId ? ['instructorVideos', instructorId] : ['courseVideos'],
        queryFn: async () => {
            // تحديد الرابط بناءً على المرسل
            const url = instructorId
                ? `/instructors/${instructorId}/videos`
                : '/course-videos';

            const response = await api.get(url);
            return response.data as { videos: CourseVideo[], stats: any };
        }
    });

    // 2. رفع فيديو
    const uploadVideo = useMutation({
        mutationFn: async (formData: FormData) => {
            const response = await axios.post(`${baseURL}/course-videos`, formData, {
                withCredentials: true,
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['courseVideos'] });
            toast.success("تم رفع الفيديو بنجاح");
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.message || "حدث خطأ أثناء رفع الفيديو");
        }
    });

    // 3. تحديث فيديو
    const updateVideo = useMutation({
        mutationFn: async ({ id, formData }: { id: number, formData: FormData }) => {
            if (!formData.has('_method')) {
                formData.append('_method', 'PUT');
            }

            const response = await api.post(`/course-videos/${id}`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['courseVideos'] });
            toast.success("تم تحديث الفيديو بنجاح");
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.message || "حدث خطأ أثناء التحديث");
        }
    });

    // 4. حذف فيديو
    const deleteVideo = useMutation({
        mutationFn: async (id: number) => {
            await api.delete(`/course-videos/${id}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['courseVideos'] });
            toast.success("تم حذف الفيديو");
        },
        onError: () => {
            toast.error("فشل حذف الفيديو");
        }
    });

    // 5. جلب رابط المشاهدة (للطالب)
    const watchVideo = useMutation({
        mutationFn: async (id: number) => {
            const response = await api.get(`/course-videos/${id}/watch`);
            return response.data;
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.message || "غير مصرح لك بمشاهدة هذا الفيديو");
        }
    });

    return {
        videos: data?.videos || [],
        stats: data?.stats || { total_videos: 0, total_views: 0 },
        isLoading,
        uploadVideo,
        updateVideo,
        deleteVideo,
        watchVideo,
        refetch
    };
};