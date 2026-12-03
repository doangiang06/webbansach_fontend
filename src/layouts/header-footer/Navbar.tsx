import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  Search,
  Cart,
  PersonCircle,
  BoxArrowRight,
} from "react-bootstrap-icons";
import { useCart } from "../../context/CartContext"; // <-- Import useCart

interface NavbarProps {
  tuKhoaTimKiem: string;
  setTuKhoaTimKiem: (tuKhoa: string) => void;
}

function Navbar({ tuKhoaTimKiem, setTuKhoaTimKiem }: NavbarProps) {
  const [tuKhoaTamThoi, setTuKhoaTamThoi] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const { cartCount } = useCart(); // <-- Lấy số lượng giỏ hàng

  const roles = localStorage.getItem("roles");
  const isAdmin = roles ? roles.includes("ADMIN") : false;

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
      setUsername(localStorage.getItem("username") || "User");
    } else {
      setIsLoggedIn(false);
      setUsername("");
    }
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("roles");
    setIsLoggedIn(false);
    navigate("/");
    window.location.reload();
  };

  const onSearchInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTuKhoaTamThoi(e.target.value);
  };

  const handleSearch = () => {
    setTuKhoaTimKiem(tuKhoaTamThoi);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm sticky-top py-2">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4 text-uppercase" to="/">
          GiangKMA
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 fw-medium gap-2 mt-3 mt-lg-0">
            <li className="nav-item">
              <NavLink className="nav-link text-nowrap px-3" to="/">
                Trang chủ
              </NavLink>
            </li>
            {/* ... (Dropdown thể loại giữ nguyên) ... */}
          </ul>

          <div className="d-flex flex-column flex-lg-row align-items-lg-center gap-3 mt-3 mt-lg-0">
            <div
              className="input-group input-group-sm"
              style={{ width: "280px" }}
            >
              <input
                className="form-control border-0"
                type="search"
                placeholder="Tìm kiếm sách, tác giả..."
                onChange={onSearchInputChange}
                value={tuKhoaTamThoi}
              />
              <button
                className="btn btn-primary px-3"
                type="button"
                onClick={handleSearch}
              >
                <Search />
              </button>
            </div>

            {/* Icon Giỏ hàng */}
            <NavLink
              to="/gio-hang"
              className="btn btn-outline-light border-0 position-relative d-flex align-items-center"
            >
              <Cart size={20} />
              {/* Hiển thị số lượng thật */}
              {cartCount > 0 && (
                <span
                  className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                  style={{ fontSize: "0.65rem" }}
                >
                  {cartCount}
                </span>
              )}
            </NavLink>

            {/* Phần Đăng Nhập / Đăng Xuất */}
            {isLoggedIn ? (
              <div className="dropdown">
                {/* ... (Phần Dropdown user giữ nguyên) ... */}
                <button
                  className="btn btn-outline-light border-0 dropdown-toggle d-flex align-items-center gap-2 fw-medium"
                  type="button"
                  data-bs-toggle="dropdown"
                >
                  <PersonCircle size={20} />
                  <span className="d-none d-lg-block">{username}</span>
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow border-0 mt-2">
                  {isAdmin && (
                    <>
                      <li>
                        <Link
                          className="dropdown-item py-2"
                          to="/admin/them-sach"
                        >
                          Thêm Sách Mới
                        </Link>
                      </li>
                      <li>
                        <Link
                          className="dropdown-item py-2"
                          to="/admin/quan-ly-the-loai"
                        >
                          Quản Lý Thể Loại
                        </Link>
                      </li>
                      <li>
                        <hr className="dropdown-divider" />
                      </li>
                    </>
                  )}
                  <li>
                    <button
                      className="dropdown-item text-danger fw-medium py-2 d-flex align-items-center gap-2"
                      onClick={handleLogout}
                    >
                      <BoxArrowRight /> Đăng xuất
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <NavLink
                className="btn btn-primary fw-bold px-4 py-2"
                to="/dang-nhap"
              >
                Đăng nhập
              </NavLink>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
