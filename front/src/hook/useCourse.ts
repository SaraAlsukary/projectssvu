import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/axiosConfig';

export interface Course {
    id: number;
    title: string;
    description: string;
    start_date: string;
    price: number;
    image_path: string;
    image_url?: string; // رابط الصورة الكامل
    created_at?: string;
}

const API_URL = '/courses';
const ADMIN_API_URL = '/admin/courses';

// 1. جلب الدورات (للطلاب)
const fetchCourses = async (): Promise<Course[]> => {
    const response = await api.get(API_URL);
    return response.data;
};

export const useCourses = () => {
    return useQuery<Course[], Error>({
        queryKey: ['courses'],
        queryFn: fetchCourses,
        staleTime: 1000 * 60 * 5,
    });
};

// 2. إنشاء دورة جديدة (Admin)
export const useCreateCourse = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (formData: FormData) => {
            // نرسل FormData مباشرة والـ axiosConfig الخاص بك سيتكفل بالهيدرز
            const response = await api.post(ADMIN_API_URL, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['courses'] });
        },
    });
};

// 3. تحديث دورة (Admin)
export const useUpdateCourse = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, formData }: { id: number; formData: FormData }) => {
            // نستخدم api.post وليس put لأننا أرسلنا _method='PUT' داخل الـ FormData
            const response = await api.post(`${ADMIN_API_URL}/${id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['courses'] });
        },
    });
};

// 4. حذف دورة (Admin)
export const useDeleteCourse = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: number) => {
            const response = await api.delete(`${ADMIN_API_URL}/${id}`);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['courses'] });
        },
    });
};