import React from "react";
import { Navigate } from "react-router-dom";

const RequireAdmin = <P extends object>(
  WrappedComponent: React.ComponentType<P>,
) => {
  const WithAdminCheck: React.FC<P> = (props) => {
    const token = localStorage.getItem("token");
    const roles = localStorage.getItem("roles"); // Lấy quyền từ localStorage

    // 1. Nếu chưa đăng nhập -> Về trang đăng nhập
    if (!token) {
      return <Navigate to="/dang-nhap" replace />;
    }

    // 2. Nếu đã đăng nhập nhưng không phải ADMIN -> Chặn lại
    if (!roles || !roles.includes("ADMIN")) {
      alert("Bạn không có quyền truy cập vào trang quản trị!"); // Thông báo cho người dùng biết
      return <Navigate to="/" replace />; // Đá về trang chủ
    }

    // 3. Nếu là ADMIN -> Cho phép vào
    return <WrappedComponent {...props} />;
  };

  return WithAdminCheck;
};

export default RequireAdmin;
