import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Dùng để chuyển trang sau khi đăng nhập thành công

const DangNhap = () => {
  // State lưu dữ liệu người dùng nhập vào ô tên đăng nhập
  const [username, setUsername] = useState("");

  // State lưu dữ liệu mật khẩu
  const [password, setPassword] = useState("");

  // State lưu thông báo lỗi
  const [error, setError] = useState("");

  // Hook điều hướng trang trong React Router
  const navigate = useNavigate();

  // Hàm xử lý khi nhấn nút Đăng nhập
  const handleLogin = () => {
    // Tạo object gửi lên backend
    const loginRequest = {
      username: username,
      password: password,
    };

    // Gửi request đăng nhập tới Spring Boot
    fetch("http://localhost:8080/tai-khoan/dang-nhap", {
      method: "POST", // Phương thức gửi dữ liệu
      headers: {
        "Content-Type": "application/json", // Khai báo dữ liệu gửi đi là JSON
      },
      body: JSON.stringify(loginRequest), // Chuyển object thành JSON
    })
      .then((response) => {
        // Nếu đăng nhập thành công (200 OK)
        if (response.ok) {
          return response.json();
        } else {
          // Nếu tài khoản hoặc mật khẩu sai
          throw new Error("Tên đăng nhập hoặc mật khẩu không chính xác!");
        }
      })
      // Tìm đoạn .then((data) => { ... })
      .then((data) => {
        const { jwt, roles } = data; // Lấy thêm roles
        localStorage.setItem("token", jwt);
        localStorage.setItem("username", username);
        localStorage.setItem("roles", roles); // <-- LƯU QUYỀN VÀO ĐÂY

        alert("Đăng nhập thành công!");
        navigate("/");
        window.location.reload();
      })
      .catch((error) => {
        // Hiển thị lỗi ra giao diện
        setError(error.message || "Có lỗi xảy ra. Vui lòng thử lại.");
      });
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "80vh" }}
    >
      {/* Khung đăng nhập */}
      <div
        className="card shadow-lg border-0"
        style={{
          width: "420px",
          borderRadius: "16px",
        }}
      >
        <div className="card-body p-4">
          {/* Tiêu đề */}
          <h2 className="text-center fw-bold mb-2">Đăng nhập</h2>

          {/* Dòng mô tả */}
          <p className="text-center text-muted mb-4">
            Chào mừng bạn quay trở lại
          </p>

          {/* Ô nhập tên đăng nhập */}
          <div className="mb-3">
            <label className="form-label">Tên đăng nhập</label>

            <input
              type="text"
              id="username"
              className="form-control"
              placeholder="Nhập tên đăng nhập"
              // Giá trị hiện tại của ô input
              value={username}
              // Cập nhật state khi người dùng nhập
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          {/* Ô nhập mật khẩu */}
          <div className="mb-3">
            <label className="form-label">Mật khẩu</label>

            <input
              type="password"
              id="password"
              className="form-control"
              placeholder="Nhập mật khẩu"
              // Giá trị hiện tại của ô mật khẩu
              value={password}
              // Cập nhật state khi nhập
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {/* Ghi nhớ đăng nhập và quên mật khẩu */}
          <div className="d-flex justify-content-between mb-4">
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                id="remember"
              />

              <label className="form-check-label" htmlFor="remember">
                Ghi nhớ
              </label>
            </div>

            <a href="/quen-mat-khau" className="text-decoration-none">
              Quên mật khẩu?
            </a>
          </div>

          {/* Nút đăng nhập */}
          <button
            className="btn btn-primary w-100 py-2"
            type="button"
            // Khi bấm sẽ gọi hàm handleLogin
            onClick={handleLogin}
          >
            Đăng nhập
          </button>

          {/* Hiển thị lỗi nếu có */}
          {error && <p className="text-danger mt-2 text-center">{error}</p>}

          {/* Link đăng ký */}
          <div className="text-center mt-4">
            Chưa có tài khoản?{" "}
            <a href="/dang-ky" className="text-decoration-none fw-semibold">
              Đăng ký
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DangNhap;
