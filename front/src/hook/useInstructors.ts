// src/hooks/useInstructors.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/axiosConfig';

export const useInstructors = () => {
    const queryClient = useQueryClient();

    // جلب المدرسين
    const { data, isLoading, error } = useQuery({
        queryKey: ['instructors'],
        queryFn: async () => {
            const response = await api.get('/instructors');
            // تأكد أننا نعيد مصفوفة دائماً
            return Array.isArray(response.data) ? response.data : [];
        }
    });

    // إرسال تقييم جديد
    const addRatingMutation = useMutation({
        mutationFn: async ({ instructorId, rating }: { instructorId: number, rating: number }) => {
            const response = await api.post(`/instructors/rate`, { rating, instructor_id:instructorId });
            return response.data;
        },
        onSuccess: () => {
            // تحديث البيانات تلقائياً بعد التقييم
            queryClient.invalidateQueries({ queryKey: ['instructors'] });
        }
    });

    return {
        instructors: data,
        error,
        isLoading,
        addRating: addRatingMutation,
        isRating: addRatingMutation.isPending
    };
};