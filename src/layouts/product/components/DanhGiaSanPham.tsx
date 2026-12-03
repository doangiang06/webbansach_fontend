import React, { useEffect, useState } from "react";
import { lay1DanhGiaCuaMotSach } from "../../../api/DanhGiaAPI";
import DanhGiaModel from "../../../models/DanhGiaModel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import SaoXepHang from "../../utils/SaoXepHang";

interface DanhGiaSanPhamProps {
  maSach: number;
}

const DanhGiaSanPham: React.FC<DanhGiaSanPhamProps> = ({ maSach }) => {
  const [danhSachDanhGia, setDanhSachDanhGia] = useState<DanhGiaModel[]>([]);
  const [dangTaiDuLieu, setDangTaiDuLieu] = useState(true);
  const [baoLoi, setBaoLoi] = useState<string | null>(null);

  useEffect(() => {
    lay1DanhGiaCuaMotSach(maSach)
      .then((danhSach) => {
        setDanhSachDanhGia(danhSach);
        setDangTaiDuLieu(false);
      })
      .catch((error) => {
        setBaoLoi(error.message);
        setDangTaiDuLieu(false);
      });
  }, [maSach]); // Thêm maSach vào dependency array để load lại nếu đổi sách

  if (dangTaiDuLieu) return <h5 className="mt-3">Đang tải đánh giá...</h5>;
  if (baoLoi) return <h5 className="text-danger mt-3">Gặp lỗi: {baoLoi}</h5>;

  if (danhSachDanhGia.length === 0) {
    return (
      <div className="container mt-3 mb-3">
        <h4>Đánh Giá Sản Phẩm</h4>
        <p className="text-muted">Chưa có đánh giá nào cho sản phẩm này.</p>
      </div>
    );
  }

  return (
    <div className="container mt-3 mb-3">
      <h4>Đánh Giá Sản Phẩm</h4>
      {danhSachDanhGia.map((danhGia, index) => (
        // Thêm key={index} và sửa lại cấu trúc thẻ div
        <div className="row mb-3 border-bottom pb-2" key={index}>
          <div className="col-4 text-end">
            {SaoXepHang(danhGia.diemXepHang ? danhGia.diemXepHang : 0)}
          </div>
          <div className="col-8">
            <p className="mb-0">{danhGia.nhanXet}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DanhGiaSanPham;
