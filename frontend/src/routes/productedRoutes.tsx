import { Navigate, Outlet } from "react-router-dom";

import { useAppSelector } from "../redux/store/hooks";
interface Props {
    name?: string;
    
}
export function ProtectedRoute({ name }: Props) {
    const { user, token } = useAppSelector((state) => state.auth);
    if (!token || !user) {
        return <Navigate to="/login" replace />;
    }
    const requiredName = name
    if (requiredName && user.name !== requiredName) {
        return <Navigate to="/" replace />;
    }
    return <Outlet />;
}