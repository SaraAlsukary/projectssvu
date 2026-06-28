import { Navigate } from "react-router-dom";
import { useAuthContext } from "../../context/AuthContext";

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, } = useAuthContext();


  // 3. التحقق النهائي من النوع
  if (!user || user.account_type !== 'admin') {
    console.warn("Access Denied: User is not an instructor or not logged in");
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;