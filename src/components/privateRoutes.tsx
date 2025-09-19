import { Navigate } from "react-router-dom"
import type { ReactNode } from "react"


type Props = {
    children: ReactNode
}


export default function PrivateRoute({ children }: Props) {
    const isAuth = !!localStorage.getItem("token");
    
    return isAuth ? <>{children}</> : <Navigate to="/login" />;
}
