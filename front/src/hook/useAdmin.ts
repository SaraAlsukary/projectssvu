import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-hot-toast';
import api from '../api/axiosConfig';

// تعريف واجهة بيانات طلب المفاضلة
export interface MufadalaApplication {
    id: number;
    student_id: number;
    student_name: string;
    total_score: number;
    chosen_specialization: string;
    status: 'pending' | 'accepted' | 'rejected';
    created_at: string;
}

// تعريف واجهة إحصائيات المفاضلة
export interface MufadalaStats {
    total_applications: number;
    pending_applications: number;
    accepted_applications: number;
    rejected_applications: number;
}

// تعريف واجهة البيانات للمعلم
export interface Instructor {
    id: number;
    full_name: string;
    email: string;
    specialization: string;
    status: string;
    created_at: string;
    avatar:string
}

// تعريف واجهة البيانات للطالب
export interface Student {
    id: number;
    full_name: string;
    email: string;
    status: string;
    created_at: string;
}

// تعريف واجهة الإحصائيات العامة
export interface DashboardStats {
    total_students: number;
    total_instructors: number;
    pending_instructors: number;
    total_admins: number;
}

export const useAdmin = () => {
    const queryClient = useQueryClient();

    // ==========================================
    // 📊 الإحصائيات
    // ==========================================
    const useDashboardStats = () => {
        return useQuery<DashboardStats>({
            queryKey: ['admin-stats'],
            queryFn: async () => {
                const { data } = await api.get('/admin/stats');
                return data;
            },
        });
    };

    // ==========================================
    // 👥 جلب القوائم
    // ==========================================
    const usePendingInstructors = () => {
        return useQuery<Instructor[]>({
            queryKey: ['pending-instructors'],
            queryFn: async () => {
                const { data } = await api.get('/admin/pending-instructors');
                return data;
            },
        });
    };

    const useAdmins = () => {
        return useQuery({
            queryKey: ['admins'],
            queryFn: async () => {
                const { data } = await api.get('/admin/list');
                return data;
            }
        });
    };

    const useInstructors = (page = 1, search = '') => {
        return useQuery<Instructor[]>({
            queryKey: ['instructors', page, search],
            queryFn: async () => {
                const { data } = await api.get(`/admin/instructors?page=${page}&search=${search}`);
                return data;
            },
        });
    };

    const useStudents = (page = 1, search = '') => {
        return useQuery<Student[]>({
            queryKey: ['students', page, search],
            queryFn: async () => {
                const { data } = await api.get(`/admin/students?page=${page}&search=${search}`);
                return data;
            },
        });
    };

    const useChattingStudents = () => {
        return useQuery({
            queryKey: ['chattingStudents'],
            queryFn: async () => {
                const { data } = await api.get('/admin/chat/students');
                return data;
            },
            refetchOnWindowFocus: false,
        });
    };


    const useMufadalaApplications = ({ page = 1, status = 'all', program_name = 'all' } = {}) => {
        return useQuery({
            // نضع الفلاتر في الـ queryKey لكي يتم إعادة الجلب تلقائياً عند تغيير الفلتر
            queryKey: ['mufadala-applications', page, status, program_name],
            queryFn: async () => {
                const { data } = await api.get('/admin/mufadalas', {
                    params: {
                        page: page,
                        status: status,
                        program_name: program_name
                    }
                });
                console.log(data?.data?.data)
                return data?.data?.data || [];
            },
        });
    };
    // 2. تفعيل وإيقاف المفاضلة بشكل عام (مطابق لمسار POST /admin/mufadala/toggle)
    const useToggleMufadalaStatus = () => {
        return useMutation({
            mutationFn: async () => {
                const { data } = await api.post(`/admin/mufadala/toggle`);
                return data;
            },
            onSuccess: () => {
                toast.success('تم تغيير حالة فتح/إغلاق المفاضلة بنجاح');
                queryClient.invalidateQueries({ queryKey: ['mufadalaStatus'] });
            },
            onError: (error: any) => {
                toast.error(error.response?.data?.message || 'فشل تغيير حالة المفاضلة');
            }
        });
    };

    // 3. قبول طلب المفاضلة (يحتاج مسار في Laravel)
    const useAcceptMufadala = () => {
        return useMutation({
            mutationFn: async (applicationId: number) => {
                const { data } = await api.post(`/admin/mufadala/accept/${applicationId}`);
                return data;
            },
            onSuccess: (data) => {
                toast.success(data.message || 'تم قبول طلب المفاضلة بنجاح');
                queryClient.invalidateQueries({ queryKey: ['mufadala-applications'] });
                queryClient.invalidateQueries({ queryKey: ['mufadala-stats'] });
            },
            onError: (error: any) => {
                toast.error(error.response?.data?.message || 'فشلت عملية القبول');
            }
        });
    };

    // 4. رفض طلب مفاضلة (يحتاج مسار في Laravel)
    const useRejectMufadala = () => {
        return useMutation({
            mutationFn: async ({ applicationId, reason }: { applicationId: number; reason: string }) => {
                const { data } = await api.post(`/admin/mufadala/reject/${applicationId}`, { reason });
                return data;
            },
            
            onSuccess: (data) => {
                toast.success(data.message || 'تم رفض طلب المفاضلة');
                queryClient.invalidateQueries({ queryKey: ['mufadala-applications'] });
                queryClient.invalidateQueries({ queryKey: ['mufadala-stats'] });
            },
            onError: (error: any) => {
                toast.error(error.response?.data?.message || 'فشلت عملية الرفض');
            }
        });
    };

    // 5. جلب إحصائيات المفاضلة (يحتاج مسار في Laravel إذا أردت استخدامه)
    const useMufadalaStatus = () => {
        return useQuery({
            queryKey: ['mufadalaStatus'], // مفتاح فريد لكي يقوم React Query بتخزين النتيجة مؤقتاً (Caching)
            queryFn: async () => {
                // تأكد من أن المسار هنا يطابق المسار المعرف في routes/api.php لديك
                const { data } = await api.get(`/admin/mufadalas/status`);
                // نُرجع قيمة is_open (true أو false) مباشرة ليسهل استخدامها
                return data.is_open;
            },
            // يمكنك إضافة خيارات إضافية هنا، مثل إعادة جلب البيانات عند التركيز على النافذة
            refetchOnWindowFocus: true,
        });
    };

    // ==========================================
    // ⚙️ إدارة الصلاحيات (الترقية والإلغاء)
    // ==========================================
    const useDemoteAdmin = () => {
        return useMutation({
            mutationFn: ({ id, new_role }: { id: number; new_role: 'instructor' }) => {
                return api.post(`/admin/demote/${id}`, { new_role });
            },
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: ['admins'] });
                queryClient.invalidateQueries({ queryKey: ['instructors'] });
                toast.success('تم تغيير الصلاحية بنجاح');
            },
            onError: () => toast.error('فشل في تغيير الصلاحية')
        });
    };

    const useDemoteAdminStudent = () => {
        return useMutation({
            mutationFn: ({ id, new_role }: { id: number; new_role: 'student' }) => {
                return api.post(`/admin/demote/${id}`, { new_role });
            },
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: ['admins'] });
                queryClient.invalidateQueries({ queryKey: ['students'] });
                toast.success('تم سحب صلاحيات الإدارة بنجاح');
            },
            onError: () => toast.error('فشل في تغيير الصلاحية')
        });
    };

    const useMakeAdmin = () => {
        return useMutation({
            mutationFn: (id: number) => api.post(`/admin/make-admin/${id}`),
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: ['instructors'] });
                queryClient.invalidateQueries({ queryKey: ['admins'] });
                toast.success('تمت الترقية إلى مدير بنجاح');
            },
            onError: () => toast.error('فشلت الترقية')
        });
    };

    const useMakeAdminStudent = () => {
        return useMutation({
            mutationFn: (id: number) => api.post(`/admin/make-admin/${id}`),
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: ['students'] });
                queryClient.invalidateQueries({ queryKey: ['admins'] });
                toast.success('تمت الترقية إلى مدير بنجاح');
            },
            onError: () => toast.error('فشلت الترقية')
        });
    };

    // ==========================================
    // 🛡️ الموافقة، الرفض، وإلغاء الرفض
    // ==========================================
    const useApproveInstructor = () => {
        return useMutation({
            mutationFn: async (id: number) => {
                const { data } = await api.post(`/admin/approve-instructor/${id}`);
                return data;
            },
            onSuccess: (data) => {
                toast.success(data.message || "تمت الموافقة بنجاح");
                queryClient.invalidateQueries({ queryKey: ['pending-instructors'] });
                queryClient.invalidateQueries({ queryKey: ['instructors'] });
                queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
            },
            onError: (error: any) => {
                toast.error(error.response?.data?.message || "فشلت عملية الموافقة");
            }
        });
    };

    const useRejectInstructor = () => {
        return useMutation({
            mutationFn: async ({ id, reason }: { id: number; reason: string }) => {
                const { data } = await api.post(`/admin/reject-instructor/${id}`, { reason });
                return data;
            },
            
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: ['pending-instructors'] });
                toast.success('تم رفض الطلب بنجاح');
            },
            onError: (error: any) => toast.error(error.response?.data?.message || "فشلت عملية الرفض")
        });
    };

    const useBanInstructor = () => {
        return useMutation({
            mutationFn: async ({ id, reason }: { id: number; reason: string }) => {
                const { data } = await api.post(`/admin/reject-instructor-accepted/${id}`, { reason });
                return data;
            },
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: ['instructors'] });
                toast.success('تم حظر المعلم بنجاح');
            },
            onError: (error: any) => toast.error(error.response?.data?.message || "فشلت عملية الحظر")
        });
    };

    const useRejectStudent = () => {
        return useMutation({
            mutationFn: async ({ id, reason }: { id: number; reason: string }) => {
                const { data } = await api.post(`/admin/reject-student/${id}`, { reason });
                return data;
            },
            onSuccess: () => {
                queryClient.invalidateQueries({ queryKey: ['students'] });
                toast.success('تم حظر الطالب بنجاح');
            },
            onError: (error: any) => toast.error(error.response?.data?.message || "فشلت عملية الحظر")
        });
    };

    const useUnbanUser = () => {
        return useMutation({
            mutationFn: async ({ id, type }: { id: number; type: 'student' | 'instructor' }) => {
                const { data } = await api.post(`/admin/unban-user/${id}`, { type });
                return data;
            },
            onSuccess: (_, variables) => {
                queryClient.invalidateQueries({ queryKey: [variables.type === 'student' ? 'students' : 'instructors'] });
                toast.success('تم رفع الحظر بنجاح');
            },
            onError: () => toast.error('فشل في رفع الحظر')
        });
    };

    const useDeleteUser = () => {
        return useMutation({
            mutationFn: async ({ id, type }: { id: number; type: 'student' | 'instructor' }) => {
                const { data } = await api.delete(`/admin/delete-user/${id}?type=${type}`);
                return data;
            },
            onSuccess: (_, variables) => {
                queryClient.invalidateQueries({ queryKey: [variables.type === 'student' ? 'students' : 'instructors'] });
                queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
                toast.success('تم الحذف بنجاح');
            },
            onError: () => toast.error('فشلت عملية الحذف')
        });
    };

    // ==========================================
    // 📢 الإعلانات
    // ==========================================
    const useBroadcast = () => {
        return useMutation({
            mutationFn: async (payload: { title: string, message: string }) => {
                const { data } = await api.post('/admin/broadcast', payload);
                return data;
            },
            onSuccess: () => toast.success("تم إرسال الإعلان العام بنجاح"),
            onError: () => toast.error("فشل إرسال الإعلان العام")
        });
    };

    return {
        useDashboardStats,
        usePendingInstructors,
        useAdmins,
        useInstructors,
        useStudents,
        useChattingStudents,
        useMakeAdmin,
        useMakeAdminStudent,
        useDemoteAdmin,
        useDemoteAdminStudent,
        useApproveInstructor,
        useRejectInstructor,
        useBanInstructor,
        useRejectStudent,
        useUnbanUser,
        useDeleteUser,
        useBroadcast,

        // مسارات المفاضلة (Mufadala) المحدثة:
        useMufadalaApplications,
        useToggleMufadalaStatus,
        useAcceptMufadala,
        useRejectMufadala,
        useMufadalaStatus
    };
};