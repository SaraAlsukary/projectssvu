// src/hooks/useAuth.ts
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import api from '../api/axiosConfig';
import { useAuthContext } from '../context/AuthContext';
import { toast } from 'react-hot-toast';

export const useAuth = () => {
    const { login: setAuthContext, clearAuth } = useAuthContext();
    const navigate = useNavigate();

    // 1. Mutation للتسجيل
    const registerMutation = useMutation({
        mutationFn: async (userData: any) => {
            const { data } = await api.post('/register', userData);
            return data;
        },
        onSuccess: (data) => {
            toast.success("تم التسجيل بنجاح، يرجى التحقق من إيميلك");
            // عند النجاح ننتقل لصفحة الـ OTP ونمرر الإيميل المستخدم
            navigate('/verify-otp', { state: { email: data.email } });
        }
    });

    // 2. Mutation لتفعيل الحساب (Verify OTP)
    const verifyOtpMutation = useMutation({
        mutationFn: async (otpData: { email: string, otp: string }) => {
            const { data } = await api.post('/verify-otp', otpData);
            return data;
        },
        onSuccess: (data) => {
            // تخزين التوكن وتوجيه المستخدم للرئيسية
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            setAuthContext(data.user, data.token);

            if (data.user.account_type === 'instructor' && data.user.status === 'pending') {
                toast.success("تم تفعيل الإيميل، طلبك قيد المراجعة");
                navigate('/waiting-approval'); // الصفحة الاحترافية التي صممناها
            } else if (data.user.account_type === 'instructor') {
                navigate('/instructor-dashboard');
            } else if (data.user.account_type === 'admin') {
                navigate('/admin-panel');
            } else {
                navigate('/');
            }
        }
    });

    // 3. Mutation لتسجيل الدخول
    const loginMutation = useMutation({
        mutationFn: async (credentials: any) => {
            const { data } = await api.post('/login', credentials);
            return data;
        },
        onSuccess: (data) => {
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            setAuthContext(data.user, data.token);


            // التوجيه الذكي بناءً على نوع الحساب
            if (data.user.account_type === 'instructor' && data.user?.status === 'active') {
                navigate('/instructor-dashboard');
            } else if (data.user.account_type === 'instructor' && data.user?.status === 'pending') {
                navigate('/waiting-approval');
            } else if (data.user.account_type === 'admin') {
                navigate('/admin-panel');

            } else {
                navigate('/');
            }
        }
    });

    // 4. Mutation لإعادة إرسال الرمز
    const resendOtpMutation = useMutation({
        mutationFn: async (email: string) => {
            const { data } = await api.post('/resend-otp', { email });
            return data;
        }
    });

    // 1. تسجيل الخروج (Logout)
    const logout = useMutation({
        mutationFn: async () => {
            return await api.post('/logout');
        },
        onSuccess: () => {
            clearAuth(); // مسح البيانات من Context و LocalStorage
            toast.success("تم تسجيل الخروج بنجاح");
            navigate('/');
        },
        onError: () => {
            // حتى لو فشل الـ API (مثلاً توكن منتهي)، نخرج المستخدم محلياً
            clearAuth();
            navigate('/');
        }
    });

    // 2. نسيان كلمة المرور (إرسال الإيميل)
    const forgotPassword = useMutation({
        mutationFn: async (email: string) => {
            const { data } = await api.post('/forgot-password', { email });
            return data;
        },
        onSuccess: (data) => {
            toast.success("تم إرسال رمز استعادة كلمة المرور لإيميلك");
            navigate('/verify-reset-code', { state: { email: data.email } });
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.message || "حدث خطأ في إرسال الرمز");
        }
    });

    // 3. التحقق من رمز الاستعادة (Verify Reset Code)
    const verifyResetCode = useMutation({
        mutationFn: async (payload: { email: string; otp: string }) => {
            const { data } = await api.post('/verify-reset-otp', payload);
            return data;
        },
        onSuccess: (data) => {
            toast.success("تم التحقق من الرمز بنجاح");
            navigate('/reset-password', { state: { email: data.email, token: data.token, otp: data.otp } });
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.message || "الرمز غير صحيح");
        }
    });
    // أضيفي هذا داخل useAuth.ts
    const verifyCurrentPassword = useMutation({
        mutationFn: async (password: string) => {
            const { data } = await api.post('/verify-password', { password });
            return data; // سيعيد السيرفر نجاح أو فشل
        }
    });

    // 4. تعيين كلمة المرور الجديدة (Reset Password)
    const resetPassword = useMutation({
        mutationFn: async (passwordData: any) => {
            const { data } = await api.post('/reset-password', passwordData);
            return data;
        },
        onSuccess: () => {
            toast.success("تم تغيير كلمة المرور بنجاح، يمكنك تسجيل الدخول الآن");
            navigate('/login');
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.message || "فشل تغيير كلمة المرور");
        }
    });

    // 5. جلب بيانات الملف الشخصي (Profile)
    const getProfile = useMutation({
        mutationFn: async () => {
            const { data } = await api.get('/profile');
            return data;
        },
        onSuccess: (data) => {
            setAuthContext(data.user, localStorage.getItem('token') || "");
        }
    });
    const changePassword = useMutation({
        mutationFn: async (passwordData: any) => {
            // نرسل الباسورد الحالية، والجديدة، وتأكيد الجديدة
            const { data } = await api.post('/change-password', passwordData);
            return data;
        },
        onSuccess: (data) => {
            toast.success(data.message || "تم تحديث كلمة المرور بنجاح");
        },
        onError: (error: any) => {
            const errorMessage = error.response?.data?.message || "فشل تحديث كلمة المرور";
            toast.error(errorMessage);
        }
    });
    const updateAvatar = useMutation({
        mutationFn: async (file: File) => {
            const formData = new FormData();
            formData.append('avatar', file);
            // if (!formData.has('_method')) {
            //     formData.append('_method', 'PUT');
            // }
            // إرسال الطلب للسيرفر
            const response = await api.post('/update-avatar', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            return response.data;
        },
        onSuccess: (data) => {
            // 1. تحديث بيانات المستخدم في الكاش الخاص بـ React Query

            // 2. إذا كنت تخزن بيانات المستخدم في LocalStorage، قم بتحديثها أيضاً
            const localUser = JSON.parse(localStorage.getItem('user') || '{}');
            localUser.avatar = data.path;
            localStorage.setItem('user', JSON.stringify(localUser));

            toast.success("تم تحديث الصورة الشخصية بنجاح");
        },
        onError: (error: any) => {
            toast.error(error.response?.data?.message || "فشل تحديث الصورة");
        }
    });
    return {
        register: registerMutation,
        verifyOtp: verifyOtpMutation,
        login: loginMutation,
        resendOtp: resendOtpMutation,
        logout,
        forgotPassword,
        verifyResetCode,
        resetPassword,
        getProfile,
        changePassword,
        verifyCurrentPassword,
        updateAvatar,
        // حالات التحميل العامة
        isLoading: verifyCurrentPassword.isPending || changePassword.isPending || getProfile.isPending || resetPassword.isPending || verifyResetCode.isPending || forgotPassword.isPending || registerMutation.isPending || loginMutation.isPending || verifyOtpMutation.isPending
    };
};