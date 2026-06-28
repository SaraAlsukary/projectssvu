import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';
import api from '../api/axiosConfig';

export interface Plan {
    id: number;
    name: string;
    price: number;
    duration_in_days: number;
    description?: string;
}

// Hook خاص بإدارة الخطط (للآدمن وعرض الخطط)
export const usePlans = () => {
    const queryClient = useQueryClient();

    const { data: plans, isLoading } = useQuery({
        queryKey: ['plans'],
        queryFn: async () => {
            const response = await api.get('/plans');
            return response.data as Plan[];
        }
    });

    const createPlan = useMutation({
        mutationFn: async (data: Partial<Plan>) => {
            const response = await api.post('/admin/plans', data);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['plans'] });
            toast.success("تم إضافة الباقة");
        }
    });

    const updatePlan = useMutation({
        mutationFn: async ({ id, data }: { id: number, data: Partial<Plan> }) => {
            const response = await api.put(`/admin/plans/${id}`, data);
            return response.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['plans'] });
            toast.success("تم تحديث الباقة");
        }
    });

    const deletePlan = useMutation({
        mutationFn: async (id: number) => {
            await api.delete(`/admin/plans/${id}`);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['plans'] });
            toast.success("تم حذف الباقة");
        }
    });

    return { plans, isLoading, createPlan, updatePlan, deletePlan };
};

// Hook خاص بعملية الاشتراك والدفع (للطالب)
export const useSubscriptions = () => {
    const subscribe = useMutation({
        mutationFn: async (plan_id: number) => {
            const response = await api.post('/subscribe', { plan_id });
            return response.data;
        },
        onSuccess: (data) => {
            if (data.payment_url) {
                // إعادة توجيه الطالب إلى بوابة الدفع (شام كاش)
                window.location.href = data.payment_url;
            }
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.message || "حدث خطأ أثناء تحويلك لصفحة الدفع");
        }
    });

    return { subscribe };
};