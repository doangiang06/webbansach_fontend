import "./App.css";
import Navbar from "./layouts/header-footer/Navbar";
import Footer from "./layouts/header-footer/Footers";
import HomePage from "./layouts/homepage/HomePage";
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./layouts/about/About";
import ChiTietSanPham from "./layouts/product/ChiTietSanPham";
import DangKyNguoiDung from "./layouts/user/DangKyNguoiDung";
import KichHoatTaiKhoan from "./layouts/user/KichHoatTaiKhoan";
import DangNhap from "./layouts/user/DangNhap";
import Test from "./layouts/user/Test";
import SachFrom_ADMIN from "./layouts/admin/SachForm";
import QuanLyTheLoai from "./layouts/admin/QuanLyTheLoai";
import GioHang from "./layouts/cart/GioHang"; // <-- Import trang Giỏ Hàng
import { CartProvider } from "./context/CartContext"; // <-- Import Provider

function App() {
  const [tuKhoaTimKiem, setTuKhoaTimKiem] = useState("");

  return (
    <div className="App">
      <CartProvider>
        {" "}
        {/* Bọc Provider ở đây */}
        <BrowserRouter>
          <Navbar
            tuKhoaTimKiem={tuKhoaTimKiem}
            setTuKhoaTimKiem={setTuKhoaTimKiem}
          />
          <Routes>
            <Route
              path="/"
              element={<HomePage tuKhoaTimKiem={tuKhoaTimKiem} />}
            />
            <Route
              path="/:maTheLoai"
              element={<HomePage tuKhoaTimKiem={tuKhoaTimKiem} />}
            />
            <Route path="/about" element={<About />} />
            <Route path="/sach/:maSach" element={<ChiTietSanPham />} />
            <Route path="/dang-ky" element={<DangKyNguoiDung />} />
            <Route
              path="/kich-hoat/:email/:maKichHoat"
              element={<KichHoatTaiKhoan />}
            />
            <Route path="/dang-nhap" element={<DangNhap />} />
            <Route path="/test" element={<Test />} />
            <Route path="/admin/them-sach" element={<SachFrom_ADMIN />} />
            <Route path="/admin/quan-ly-the-loai" element={<QuanLyTheLoai />} />

            {/* Thêm Route Giỏ Hàng */}
            <Route path="/gio-hang" element={<GioHang />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </CartProvider>
    </div>
  );
}

export default App;
