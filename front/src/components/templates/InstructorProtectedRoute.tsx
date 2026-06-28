import { Navigate } from "react-router-dom";
import { useAuthContext } from "../../context/AuthContext";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, isLoading } = useAuthContext();

  // 1. إذا كان التطبيق ما زال يقرأ البيانات من localStorage
  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#F4F7F6]">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-blue-600"></div>
      </div>
    );
  }

  // 2. الآن بعد انتهاء التحميل، نتحقق من المستخدم ونوعه
  if (!user || user.account_type !== 'instructor') {
    // نستخدم replace لمنع المستخدم من العودة للخلف لهذه الصفحة بعد الطرد
    return <Navigate to="/login" replace />;
  }

  // 3. إذا مر من الشروط، فهو معلم مسجل دخول
  return <>{children}</>;
};

export default ProtectedRoute;