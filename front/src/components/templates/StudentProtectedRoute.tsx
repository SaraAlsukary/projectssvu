import { Navigate } from "react-router-dom";
import { useAuthContext } from "../../context/AuthContext";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  // ProtectedRoute.tsx (أو المكون المسؤول عن حماية المسارات)
  const { user, isLoading } = useAuthContext();

  // 1. انتظار جلب البيانات (ضروري لمنع التحويل الخاطئ عند عمل Refresh)
  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#F4F7F6]">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-blue-600"></div>
      </div>
    );
  }
  if (user?.account_type !== 'student') {
    // إذا حاول دخول لوحة التحكم وهو لا يزال pending، حوله لصفحة الانتظار
    return <Navigate to="/login" replace />;
  }
  return (
    <>
      {children}
    </>
  )
}

export default ProtectedRoute