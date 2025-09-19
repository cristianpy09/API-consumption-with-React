import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";

type Props = {
    children: ReactNode;
};

export default function PublicRoute({ children }: Props) {
    const isAuth = !!localStorage.getItem("token"); // o "user", si no usas token

    return !isAuth ? <>{children}</> : <Navigate to="/dashboard" replace />;

}
