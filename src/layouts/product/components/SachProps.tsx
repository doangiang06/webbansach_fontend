import React, { useEffect, useState } from "react";
import Book from "../../../models/Book";
import SachModel from "../../../models/SachModel";
import HinhAnhModel from "../../../models/HinhAnhModel";
import { layToanBoAnhCuaMotSach } from "../../../api/HinhanhAPI";
import { Link } from "react-router-dom";
import SaoXepHang from "../../utils/SaoXepHang";
interface SachPropsInterface {
  sach: SachModel;
}

const SachProps: React.FC<SachPropsInterface> = (props) => {
  const maSach: number = props.sach.maSach;
  const [danhSachAnh, setDanhSachAnh] = useState<HinhAnhModel[]>([]);
  const [dangTaiDuLieu, setDangTaiDuLieu] = useState(true);
  const [baoLoi, setBaoLoi] = useState(null);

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
  }, [maSach]); // Thêm [maSach] để tránh gọi API liên tục

  if (dangTaiDuLieu) {
    return (
      <div>
        <h1>Đang tải dữ liệu</h1>
      </div>
    );
  }

  if (baoLoi) {
    return (
      <div>
        <h1>Gặp lỗi : {baoLoi}</h1>
      </div>
    );
  }

  // console.log(danhSachAnh[0]);
  let duLieuAnh: string = "";
  // ✅ Đổi danhSachAnh[0] lên trước để kiểm tra xem nó có tồn tại không đã
  if (danhSachAnh[0] && danhSachAnh[0].duLieuAnh) {
    duLieuAnh = danhSachAnh[0].duLieuAnh;
  }

  return (
    <div className="col-md-3 mt-2">
      <div className="card">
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

        <div className="card-body">
          <Link
            to={`/sach/${props.sach.maSach}`}
            style={{ textDecoration: "none" }}
          >
            {" "}
            <h5 className="card-title">{props.sach.tenSach}</h5>
          </Link>

          <div className="price">
            <span className="original-price me-3">
              <del>{props.sach.giaNiemYet?.toLocaleString()}đ</del>
            </span>{" "}
            <span className="discounted-price">
              <strong>{props.sach.giaBan?.toLocaleString()}đ</strong>
            </span>
          </div>

          <div className="row mt-2" role="group">
            <div className="col-6">
              {SaoXepHang(
                props.sach.trungBinhXepHang ? props.sach.trungBinhXepHang : 0,
              )}
            </div>

            <div className="col-6 text-end d-flex justify-content-end gap-2">
              <a href="#" className="btn btn-secondary btn-block me-3">
                <i className="fas fa-heart"></i>
              </a>
              <button className="btn btn-danger btn-block">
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
