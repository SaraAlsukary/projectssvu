import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';
import api from '../api/axiosConfig';

export interface CourseFile {
    id: number;
    title: string;
    department: string;
    file_type: 'Summary' | 'Exam' | 'Lecture';
    downloads: number;
    file_path: string;
    link: string;
    created_at: string;
    description?: string;
    is_free: boolean;
    price?: number;
    is_purchased?: boolean; // ✅ إضافة هذا الحقل
}

export const useCourseFile = (instructorId?: number) => {
    const queryClient = useQueryClient();

    const { data, isLoading, refetch } = useQuery({
        // ✅ فصل التخزين المؤقت
        queryKey: instructorId ? ['courseFiles', instructorId] : ['courseFiles'],
        queryFn: async () => {
            // ✅ توجيه الرابط بناءً على وجود معرف المدرس
            const url = instructorId
                ? `/instructors/${instructorId}/files`
                : '/course-files';

            const response = await api.get(url);
            return response.data as { files: CourseFile[], stats: any };
        }
    });

    const uploadFile = useMutation({
        mutationFn: async (formData: FormData) => {
            const response = await api.post('/course-files', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['courseFiles'] });
            toast.success("تم رفع الملف بنجاح");
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.message || "حدث خطأ أثناء الرفع");
        }
    });

    const updateFile = useMutation({
        mutationFn: async ({ id, formData }: { id: number, formData: FormData }) => {
            formData.append('_method', 'PATCH');
            const response = await api.post(`/course-files/${id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['courseFiles'] });
            toast.success("تم تحديث الملف بنجاح");
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.message || "حدث خطأ أثناء التحديث");
        }
    });

    const deleteFile = useMutation({
        mutationFn: async (id: number) => {
            await api.delete(`/course-files/${id}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['courseFiles'] });
            toast.success("تم حذف الملف");
        },
        onError: () => {
            toast.error("فشل حذف الملف");
        }
    });

    return {
        files: data?.files || [],
        stats: data?.stats || { total_files: 0, total_downloads: 0 },
        isLoading,
        uploadFile,
        updateFile,
        deleteFile,
        refetch
    };
};