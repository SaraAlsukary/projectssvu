import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../api/axiosConfig';

export interface Plan {
    id: number;
    name: string;
    price: number;
    duration_in_days: number;
    description: string;
    downloads_quota: number | null;
    views_quota: number | null;
    created_at?: string;
    updated_at?: string;
}

// الأنواع الخاصة بالبيانات المرسلة للـ API (بدون الـ id والتواريخ)
export type CreatePlanInput = Omit<Plan, 'id' | 'created_at' | 'updated_at'>;

const API_URL = '/plans';
const ADMIN_API_URL = '/admin/plans';

// 1. جلب جميع الباقات (Public)
const fetchPlans = async (): Promise<Plan[]> => {
    const response = await api.get(API_URL);
    return response.data;
};

export const usePlans = () => {
    return useQuery<Plan[], Error>({
        queryKey: ['plans'],
        queryFn: fetchPlans,
        staleTime: 1000 * 60 * 5, // 5 دقائق
    });
};

// --- الـ Hooks الجديدة المتبقية ---

// 2. إنشاء باقة جديدة (Admin)
export const useCreatePlan = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (newPlan: CreatePlanInput) => {
            const response = await api.post(ADMIN_API_URL, newPlan);
            return response.data;
        },
        onSuccess: () => {
            // إعادة جلب البيانات تلقائياً لتحديث القائمة في الواجهة
            queryClient.invalidateQueries({ queryKey: ['plans'] });
        },
    });
};

// 3. تحديث باقة موجودة (Admin)
export const useUpdatePlan = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, data }: { id: number; data: CreatePlanInput }) => {
            const response = await api.put(`${ADMIN_API_URL}/${id}`, data);
            return response.data;
        },
        onSuccess: () => {
            // تحديث الكاش تلقائياً
            queryClient.invalidateQueries({ queryKey: ['plans'] });
        },
    });
};

// 4. حذف باقة (Admin)
export const useDeletePlan = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: number) => {
            const response = await api.delete(`${ADMIN_API_URL}/${id}`);
            return response.data;
        },
        onSuccess: () => {
            // تحديث الكاش تلقائياً
            queryClient.invalidateQueries({ queryKey: ['plans'] });
        },
    });
};