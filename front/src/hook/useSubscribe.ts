import { useMutation, useQuery } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import api from '../api/axiosConfig'; // استخدام نسختك المجهزة بدلاً من axios الخام
import type { Plan } from './usePlan';

// 1. تصحيح الواجهة لتطابق شروط الباك إند
export interface CheckoutRequest {
    type: 'plan' | 'video' | 'file'|'course';
    id: number;
}

export interface CheckoutResponse {
    success: boolean;
    payment_url: string;
}

const subscribeToPlan = async (data: CheckoutRequest): Promise<CheckoutResponse> => {
    // 2. استخدام api يغنيك عن كتابة الـ headers والـ baseURL يدوياً في كل مرة
    const response = await api.post('/payment/checkout', data);
    return response.data;
};

export const useSubscribe = () => {
    return useMutation<CheckoutResponse, Error, CheckoutRequest>({
        mutationFn: subscribeToPlan,
        onSuccess: (data) => {
            if (data.success && data.payment_url) {
                // إظهار رسالة نجاح قبل التوجيه يعطي تجربة مستخدم (UX) أفضل
                toast.success('تم تجهيز الدفع، جاري تحويلك...');
                window.location.href = data.payment_url;
            }
        },
        onError: (error: any) => {
            toast.error(error?.response?.data?.message || 'فشل في الاتصال ببوابة الدفع، يرجى المحاولة لاحقاً');
        }
    });
};
// تعريف واجهة المستخدم (تأكد من مطابقتها لما يرجعه الباك إند)
export interface User {
    id: number;
    name?: string;
    full_name?: string;
    email: string;
}

// تعريف واجهة الاشتراك بناءً على الـ Migration
export interface Subscription {
    id: number;
    user_id: number;
    plan_id: number;
    status: 'active' | 'pending' | 'expired';
    starts_at: string | null;
    expires_at: string | null;
    downloads_used: number;
    views_used: number;
    created_at?: string;
    updated_at?: string;

    // العلاقات (يجب أن يقوم الباك إند بإرجاعها باستخدام with(['user', 'plan']))
    user?: User;
    plan?: Plan;
}

const ADMIN_SUBSCRIPTIONS_API = '/admin/subscriptions';

const fetchSubscriptions = async (): Promise<Subscription[]> => {
    const response = await api.get(ADMIN_SUBSCRIPTIONS_API);
    // نفترض أن الباك إند يرجع مصفوفة من الاشتراكات
    return response.data;
};

export const useSubscriptions = () => {
    return useQuery<Subscription[], Error>({
        queryKey: ['admin-subscriptions'],
        queryFn: fetchSubscriptions,
        staleTime: 1000 * 60 * 5, // 5 دقائق
    });
};
export interface QuotaStatDetail {
    total: number | null;
    used: number;
    remaining: number | 'unlimited';
}

export interface CurrentSubscriptionResponse {
    has_active_subscription: boolean;
    subscription: Subscription | null;
    quota_stats: {
        downloads: QuotaStatDetail;
        views: QuotaStatDetail;
    } | null;
}

const CURRENT_SUBSCRIPTION_API = '/user/subscription'; // تأكد من مطابقة المسار في الـ Routes لديك

const fetchCurrentSubscription = async (): Promise<CurrentSubscriptionResponse> => {
    const response = await api.get(CURRENT_SUBSCRIPTION_API);
    return response.data;
};

// الـ Hook المخصص لجلب رصيد الطالب الحالي والاستهلاك
export const useCurrentSubscription = () => {
    return useQuery<CurrentSubscriptionResponse, Error>({
        queryKey: ['current-subscription'],
        queryFn: fetchCurrentSubscription,
        staleTime: 1000 * 60 * 2, // دقيقتان (لإبقاء البيانات محدثة نسبياً عند التحميل/المشاهدة)
    });
};
export interface PaymentStatusResponse {
    success: boolean;
    status: 'active' | 'completed' | 'pending' | 'failed';
    type: 'plan' | 'item';
    details: {
        name: string;
        amount: number;
        confirmed_at: string;
        channel: string;
    };
}

export const useCheckPaymentStatus = (transactionId: string | null) => {
    return useQuery<PaymentStatusResponse, Error>({
        queryKey: ['payment-status', transactionId],
        queryFn: async () => {
            const response = await api.get(`/payment/status/${transactionId}`);
            return response.data;
        },
        enabled: !!transactionId, // لا يعمل الطلب إلا إذا كان رقم العملية موجوداً في الرابط
        staleTime: 0, // نريد التأكد من البيانات الحية دائماً
    });
};