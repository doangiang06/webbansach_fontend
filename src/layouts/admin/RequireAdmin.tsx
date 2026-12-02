import React from "react";
import { Navigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

interface JwtPayload {
  isAdmin: boolean;
  isStaff: boolean;
  isUser: boolean;
}

const RequireAdmin = <P extends object>(
  WrappedComponent: React.ComponentType<P>,
) => {
  const WithAdminCheck: React.FC<P> = (props) => {
    const token = localStorage.getItem("token");

    if (!token) {
      return <Navigate to="/dang-nhap" replace />;
    }

    try {
      const decodedToken = jwtDecode<JwtPayload>(token);

      if (!decodedToken.isAdmin) {
        return <Navigate to="/bao-loi-403" replace />;
      }

      return <WrappedComponent {...props} />;
    } catch {
      return <Navigate to="/dang-nhap" replace />;
    }
  };

  return WithAdminCheck;
};

export default RequireAdmin;
