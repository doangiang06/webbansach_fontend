import React, { ChangeEvent, FormEvent, useState } from "react";
import RequireAdmin from "./RequireAdmin";

const SachForm: React.FC = () => {
  const [sach, setSach] = useState({
    maSach: 0,
    tenSach: "",
    giaBan: 0,
    giaNiemYiet: 0,
    moTa: "",
    soLuong: 0,
    tenTacGia: "",
    isbn: "",
    trungBinhXepHang: 0,
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const token = localStorage.getItem("token"); // bân đăng nhâp  lưu token sau khi đnagw hập vào localStorge tồi
    fetch("http://localhost:8080/sach", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`, // Gửi token trong header Authorization
      },
      body: JSON.stringify(sach),
    }).then((response) => {
      if (response.ok) {
        alert("Thêm sách thành công!");
        setSach({
          maSach: 0,
          tenSach: "",
          giaBan: 0,
          giaNiemYiet: 0,
          moTa: "",
          soLuong: 0,
          tenTacGia: "",
          isbn: "",
          trungBinhXepHang: 0,
        });
      } else {
        alert("Có lỗi xảy ra khi thêm sách!");
      }
    });
  };

  return (
    <div className="container py-5">
      <div className="card shadow-lg border-0">
        <div className="card-header bg-primary text-white">
          <h3 className="mb-0">Thêm sách mới</h3>
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <input type="hidden" id="maSach" value={sach.maSach} />

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Tên sách</label>
                <input
                  type="text"
                  className="form-control"
                  value={sach.tenSach}
                  onChange={(e) =>
                    setSach({ ...sach, tenSach: e.target.value })
                  }
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Tác giả</label>
                <input
                  type="text"
                  className="form-control"
                  value={sach.tenTacGia}
                  onChange={(e) =>
                    setSach({ ...sach, tenTacGia: e.target.value })
                  }
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">Giá bán</label>
                <input
                  type="number"
                  className="form-control"
                  value={sach.giaBan}
                  onChange={(e) =>
                    setSach({
                      ...sach,
                      giaBan: e.target.value ? parseFloat(e.target.value) : 0,
                    })
                  }
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">Giá niêm yết</label>
                <input
                  type="number"
                  className="form-control"
                  value={sach.giaNiemYiet}
                  onChange={(e) =>
                    setSach({
                      ...sach,
                      giaNiemYiet: e.target.value
                        ? parseFloat(e.target.value)
                        : 0,
                    })
                  }
                />
              </div>

              <div className="col-md-4 mb-3">
                <label className="form-label">Số lượng</label>
                <input
                  type="number"
                  className="form-control"
                  value={sach.soLuong}
                  onChange={(e) =>
                    setSach({
                      ...sach,
                      soLuong: e.target.value ? parseInt(e.target.value) : 0,
                    })
                  }
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">ISBN</label>
                <input
                  type="text"
                  className="form-control"
                  value={sach.isbn}
                  onChange={(e) => setSach({ ...sach, isbn: e.target.value })}
                />
              </div>

              <div className="col-md-6 mb-3">
                <label className="form-label">Trung bình xếp hạng</label>
                <input
                  type="number"
                  step="0.1"
                  className="form-control"
                  value={sach.trungBinhXepHang}
                  onChange={(e) =>
                    setSach({
                      ...sach,
                      trungBinhXepHang: e.target.value
                        ? parseFloat(e.target.value)
                        : 0,
                    })
                  }
                />
              </div>

              <div className="col-12 mb-4">
                <label className="form-label">Mô tả</label>
                <textarea
                  className="form-control"
                  rows={5}
                  value={sach.moTa}
                  onChange={(e) => setSach({ ...sach, moTa: e.target.value })}
                />
              </div>
            </div>

            <div className="d-flex justify-content-end gap-2">
              <button type="reset" className="btn btn-outline-secondary">
                Làm mới
              </button>

              <button type="submit" className="btn btn-primary px-4">
                Lưu sách
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
const SachFrom_ADMIN = RequireAdmin(SachForm);
export default SachFrom_ADMIN;
