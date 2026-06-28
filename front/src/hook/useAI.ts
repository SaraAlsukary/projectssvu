import { useMutation } from '@tanstack/react-query';
import api from '../api/axiosConfig';

export const useAI = () => {
    const askAI = useMutation({
        mutationFn: async (message: string) => {
            // تأكد من ضبط الـ Base URL في إعدادات axios الخاصة بك
            const response = await api.post('/ai/consult', { message });
            return response.data; // سيعيد { reply: "..." }
        }
    });

    return { askAI };
};