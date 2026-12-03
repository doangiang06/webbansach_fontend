import React from "react";
import { useCart } from "../../context/CartContext";
import { Trash, Plus, Dash, ArrowLeft } from "react-bootstrap-icons";
import { Link, useNavigate } from "react-router-dom";

const GioHang = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, clearCart } =
    useCart();
  const navigate = useNavigate();

  // Hàm format tiền tệ VNĐ
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  const handleCheckout = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Vui lòng đăng nhập để tiến hành đặt hàng!");
      navigate("/dang-nhap");
      return;
    }
    // TODO: Chuyển hướng sang trang Thanh toán (sẽ làm ở bài sau)
    alert("Chức năng thanh toán đang được xây dựng!");
  };

  if (cartItems.length === 0) {
    return (
      <div className="container py-5 text-center" style={{ minHeight: "50vh" }}>
        <h3 className="mb-4">Giỏ hàng của bạn đang trống!</h3>
        <Link to="/" className="btn btn-primary px-4 py-2">
          <ArrowLeft className="me-2" /> Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h2 className="mb-4 fw-bold">Giỏ Hàng Của Bạn</h2>

      <div className="row">
        {/* Cột trái: Danh sách sản phẩm */}
        <div className="col-lg-8 mb-4">
          <div className="card shadow-sm border-0">
            <div className="card-body p-0">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th scope="col" className="ps-4">
                      Sản phẩm
                    </th>
                    <th scope="col" className="text-center">
                      Đơn giá
                    </th>
                    <th scope="col" className="text-center">
                      Số lượng
                    </th>
                    <th scope="col" className="text-center">
                      Thành tiền
                    </th>
                    <th scope="col" className="text-center"></th>
                  </tr>
                </thead>
                <tbody>
                  {cartItems.map((item) => (
                    <tr key={item.maSach}>
                      <td className="ps-4">
                        <Link
                          to={`/sach/${item.maSach}`}
                          className="text-decoration-none text-dark fw-semibold"
                        >
                          {item.tenSach}
                        </Link>
                      </td>
                      <td className="text-center">
                        {formatPrice(item.giaBan)}
                      </td>
                      <td>
                        <div className="d-flex justify-content-center align-items-center">
                          <button
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() =>
                              updateQuantity(item.maSach, item.soLuong - 1)
                            }
                            disabled={item.soLuong <= 1}
                          >
                            <Dash size={14} />
                          </button>
                          <span className="mx-3 fw-semibold">
                            {item.soLuong}
                          </span>
                          <button
                            className="btn btn-sm btn-outline-secondary"
                            onClick={() =>
                              updateQuantity(item.maSach, item.soLuong + 1)
                            }
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </td>
                      <td className="text-center text-danger fw-bold">
                        {formatPrice(item.giaBan * item.soLuong)}
                      </td>
                      <td className="text-center">
                        <button
                          className="btn btn-sm btn-outline-danger border-0"
                          onClick={() => removeFromCart(item.maSach)}
                        >
                          <Trash size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="mt-3">
            <Link to="/" className="text-decoration-none fw-medium">
              <ArrowLeft className="me-1" /> Tiếp tục mua sắm
            </Link>
          </div>
        </div>

        {/* Cột phải: Tổng tiền & Thanh toán */}
        <div className="col-lg-4">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h5 className="card-title fw-bold mb-4">Tóm tắt đơn hàng</h5>

              <div className="d-flex justify-content-between mb-3">
                <span className="text-muted">Tạm tính:</span>
                <span className="fw-semibold">{formatPrice(cartTotal)}</span>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span className="text-muted">Phí vận chuyển:</span>
                <span className="fw-semibold text-success">Miễn phí</span>
              </div>

              <hr />

              <div className="d-flex justify-content-between mb-4">
                <span className="fw-bold fs-5">Tổng cộng:</span>
                <span className="fw-bold fs-4 text-danger">
                  {formatPrice(cartTotal)}
                </span>
              </div>

              <div className="d-grid">
                <button
                  className="btn btn-danger btn-lg fw-bold"
                  onClick={handleCheckout}
                >
                  Tiến Hành Đặt Hàng
                </button>
              </div>

              <button
                className="btn btn-link text-muted w-100 mt-2 text-decoration-none"
                onClick={() => {
                  if (window.confirm("Bạn có chắc muốn xóa toàn bộ giỏ hàng?"))
                    clearCart();
                }}
              >
                Xóa toàn bộ giỏ hàng
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GioHang;
