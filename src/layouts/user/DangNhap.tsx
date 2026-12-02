import React, { useState } from "react";

const DangNhap = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const handleLogin = () => {
    const loginRequest = {
      username: username,
      password: password,
    };
    fetch(`http://localhost:8080/tai-khoan/dang-nhap`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(loginRequest),
    })
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          throw new Error("Đăng nhập thất bại");
        }
      })
      .then((data) => {
        const { jwt } = data;
        // lưu jwt vào localStorge hoặc cookie đẻ sử dụng cho các requesst sau này
        localStorage.setItem("token", jwt);
        if (data.error) {
          setError(data.error);
        } else {
          // Handle successful login
          setError("Đăng nhập thành công");
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        setError("Có lỗi xảy ra. Vui lòng thử lại.");
      });
  };
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: "80vh" }}
    >
      <div
        className="card shadow-lg border-0"
        style={{
          width: "420px",
          borderRadius: "16px",
        }}
      >
        <div className="card-body p-4">
          <h2 className="text-center fw-bold mb-2">Đăng nhập</h2>

          <p className="text-center text-muted mb-4">
            Chào mừng bạn quay trở lại
          </p>

          <div className="mb-3">
            <label className="form-label">Tên đăng nhập</label>
            <input
              type="username"
              id="username"
              className="form-control"
              placeholder="Nhập tên đăng nhập"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Mật khẩu</label>
            <input
              type="password"
              id="password"
              className="form-control"
              placeholder="Nhập mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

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

          <button
            className="btn btn-primary w-100 py-2"
            type="button"
            onClick={handleLogin}
          >
            Đăng nhập
          </button>
          {error && <p className="text-danger mt-2">{error}</p>}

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
