import { useQuery } from "@tanstack/react-query";
import api from "../api/axiosConfig";

export const useAnnouncement = () => {
    return useQuery({
        queryKey: ['active-broadcast'],
        queryFn: async () => {
            const { data } = await api.get('/broadcast');
            return data;
        },
        // تحديث كل 60 ثانية (دقيقة) بدلاً من 10 ثوانٍ لتخفيف الضغط
        refetchInterval: 1000 * 60,
        // جلب البيانات عند العودة للنافذة فقط إذا مر وقت طويل على آخر تحديث
        refetchOnWindowFocus: true,
        // نعتبر البيانات "طازجة" لمدة 30 ثانية، فلا نعيد جلبها إذا ركز المستخدم على النافذة خلال هذه المدة
        staleTime: 1000 * 30,
    });
};