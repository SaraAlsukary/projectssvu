// hooks/useNotifications.ts
import { useQuery } from '@tanstack/react-query';
import api from '../api/axiosConfig';

export const useNotifications = () => {
    return useQuery({
        queryKey: ['notifications'],
        queryFn: async () => {
            const response = await api.get('/notifications');
            return response.data; // مصفوفة الإشعارات
        },
        refetchInterval: 60000, // تحديث الإشعارات كل دقيقة تلقائياً
    });
};
import { useMutation, useQueryClient } from '@tanstack/react-query';

export const useMarkAsRead = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (id: string) => {
            await api.patch(`/notifications/${id}/read`);
        },
        onSuccess: () => {
            // تحديث قائمة الإشعارات فوراً بعد تمييز واحد كمقروء
            queryClient.invalidateQueries({ queryKey: ['notifications'] });
        }
    });
};