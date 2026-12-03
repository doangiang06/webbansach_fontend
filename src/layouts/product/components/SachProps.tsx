import React, { useEffect, useState } from "react";
import SachModel from "../../../models/SachModel";
import HinhAnhModel from "../../../models/HinhAnhModel";
import { layToanBoAnhCuaMotSach } from "../../../api/HinhanhAPI";
import { Link, useNavigate } from "react-router-dom"; // Thêm useNavigate
import SaoXepHang from "../../utils/SaoXepHang";
import { useCart } from "../../../context/CartContext"; // Import giỏ hàng

interface SachPropsInterface {
  sach: SachModel;
}

const SachProps: React.FC<SachPropsInterface> = (props) => {
  const maSach: number = props.sach.maSach;
  const [danhSachAnh, setDanhSachAnh] = useState<HinhAnhModel[]>([]);
  const [dangTaiDuLieu, setDangTaiDuLieu] = useState(true);
  const [baoLoi, setBaoLoi] = useState(null);

  const { addToCart } = useCart(); // Lấy hàm thêm vào giỏ
  const navigate = useNavigate();

  useEffect(() => {
    layToanBoAnhCuaMotSach(maSach)
      .then((hinhAnhData) => {
        setDanhSachAnh(hinhAnhData);
        setDangTaiDuLieu(false);
      })
      .catch((error) => {
        setBaoLoi(error.message);
        setDangTaiDuLieu(false);
      });
  }, [maSach]);

  if (dangTaiDuLieu) {
    return (
      <div className="col-md-3 mt-2">
        <div className="card h-100">
          <h5 className="text-center mt-5">Đang tải...</h5>
        </div>
      </div>
    );
  }

  if (baoLoi) {
    return (
      <div className="col-md-3 mt-2">
        <div className="card h-100 text-danger">
          <h5 className="text-center mt-5">Lỗi ảnh!</h5>
        </div>
      </div>
    );
  }

  let duLieuAnh: string = "";
  if (danhSachAnh[0] && danhSachAnh[0].duLieuAnh) {
    duLieuAnh = danhSachAnh[0].duLieuAnh;
  }

  // Hàm xử lý khi bấm nút Thêm vào giỏ trên Card
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault(); // Ngăn chặn sự kiện click lan ra thẻ Link bao ngoài
    addToCart({
      maSach: props.sach.maSach,
      tenSach: props.sach.tenSach || "",
      giaBan: props.sach.giaBan || 0,
      soLuong: 1,
    });
    alert("Đã thêm vào giỏ hàng!");
  };

  return (
    <div className="col-md-3 mt-2 mb-4">
      {" "}
      {/* Thêm mb-4 để tạo khoảng cách hàng dưới */}
      {/* 1. Thêm h-100 và border-0 shadow-sm cho Card */}
      <div className="card h-100 border-0 shadow-sm">
        <Link
          to={`/sach/${props.sach.maSach}`}
          style={{ textDecoration: "none" }}
        >
          {duLieuAnh ? (
            <img
              src={`data:image/jpeg;base64,${duLieuAnh}`}
              className="card-img-top"
              alt={props.sach.tenSach}
              style={{ height: "200px", objectFit: "cover" }}
            />
          ) : (
            <div
              className="card-img-top d-flex align-items-center justify-content-center bg-light text-muted"
              style={{ height: "200px" }}
            >
              <span>Chưa có hình ảnh</span>
            </div>
          )}
        </Link>

        {/* 2. Thêm d-flex flex-column để chuẩn bị đẩy nội dung xuống đáy */}
        <div className="card-body d-flex flex-column">
          <Link
            to={`/sach/${props.sach.maSach}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            {/* 3. Giới hạn tên sách tối đa 2 dòng, nếu dài quá sẽ hiện dấu ... */}
            <h5
              className="card-title fw-semibold"
              style={{
                minHeight: "48px",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
              }}
            >
              {props.sach.tenSach}
            </h5>
          </Link>

          <div className="price mt-2">
            <span className="original-price me-3 text-muted">
              <del>{props.sach.giaNiemYet?.toLocaleString()}đ</del>
            </span>{" "}
            <span className="discounted-price text-danger fs-5">
              <strong>{props.sach.giaBan?.toLocaleString()}đ</strong>
            </span>
          </div>

          {/* 4. Thêm mt-auto để cụm nút bấm và sao luôn nằm sát đáy Card */}
          <div className="row mt-auto pt-3" role="group">
            <div className="col-6 d-flex align-items-center">
              {SaoXepHang(
                props.sach.trungBinhXepHang ? props.sach.trungBinhXepHang : 0,
              )}
            </div>

            <div className="col-6 text-end d-flex justify-content-end gap-2">
              <button
                className="btn btn-outline-secondary btn-sm"
                title="Yêu thích"
              >
                <i className="fas fa-heart"></i>
              </button>
              {/* Gắn hàm handleAddToCart vào nút này */}
              <button
                className="btn btn-danger btn-sm"
                onClick={handleAddToCart}
                title="Thêm vào giỏ"
              >
                <i className="fas fa-shopping-cart"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SachProps;
