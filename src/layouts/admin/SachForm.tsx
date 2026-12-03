import React, { FormEvent, useEffect, useState } from "react";
import RequireAdmin from "./RequireAdmin";
import { TheLoaiModel } from "../../models/TheLoaiModel"; // Đảm bảo đường dẫn này đúng

const SachForm: React.FC = () => {
  const [sach, setSach] = useState({
    maSach: 0,
    tenSach: "",
    giaBan: 0,
    giaNiemYet: 0, // Đã sửa lại chính tả cho giống Backend
    moTa: "",
    soLuong: 0,
    tenTacGia: "",
    isbn: "",
    trungBinhXepHang: 0,
  });

  // --- STATE CHO THỂ LOẠI ---
  const [tatCaTheLoai, setTatCaTheLoai] = useState<TheLoaiModel[]>([]);
  const [theLoaiDuocChon, setTheLoaiDuocChon] = useState<number[]>([]);

  // Load danh sách thể loại từ DB khi mở form
  useEffect(() => {
    fetch("http://localhost:8080/the-loai")
      .then((res) => res.json())
      .then((data) => setTatCaTheLoai(data))
      .catch((err) => console.error("Lỗi lấy thể loại:", err));
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const token = localStorage.getItem("token");

    // Tạo payload bao gồm cả thông tin sách và mảng thể loại đã chọn
    const payload = {
      ...sach,
      // Map mảng ID thành mảng Object đúng chuẩn Entity TheLoai bên Backend
      danhSachTheLoai: theLoaiDuocChon.map((id) => ({ maTheLoai: id })),
    };

    fetch("http://localhost:8080/sach", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload), // Gửi payload mới
    }).then(async (response) => {
      if (response.ok) {
        alert("Thêm sách thành công!");
        // Reset form
        setSach({
          maSach: 0,
          tenSach: "",
          giaBan: 0,
          giaNiemYet: 0,
          moTa: "",
          soLuong: 0,
          tenTacGia: "",
          isbn: "",
          trungBinhXepHang: 0,
        });
        setTheLoaiDuocChon([]); // Bỏ tích tất cả thể loại
      } else {
        const errorText = await response.text();
        alert("Có lỗi xảy ra: " + errorText);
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
                  value={sach.giaNiemYet}
                  onChange={(e) =>
                    setSach({
                      ...sach,
                      giaNiemYet: e.target.value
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

              {/* === PHẦN CHỌN THỂ LOẠI MỚI === */}
              <div className="col-12 mb-3">
                <label className="form-label fw-bold">
                  Thể loại sách (Chọn 1 hoặc nhiều)
                </label>
                <div className="d-flex flex-wrap gap-4 p-3 border rounded bg-light">
                  {tatCaTheLoai.length === 0 ? (
                    <span className="text-muted">Đang tải thể loại...</span>
                  ) : (
                    tatCaTheLoai.map((tl) => (
                      <div key={tl.maTheLoai} className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id={`theloai-${tl.maTheLoai}`}
                          value={tl.maTheLoai}
                          checked={theLoaiDuocChon.includes(tl.maTheLoai)}
                          onChange={(e) => {
                            const maTL = Number(e.target.value);
                            if (e.target.checked) {
                              setTheLoaiDuocChon([...theLoaiDuocChon, maTL]);
                            } else {
                              setTheLoaiDuocChon(
                                theLoaiDuocChon.filter((id) => id !== maTL),
                              );
                            }
                          }}
                        />
                        <label
                          className="form-check-label"
                          htmlFor={`theloai-${tl.maTheLoai}`}
                        >
                          {tl.tenTheLoai}
                        </label>
                      </div>
                    ))
                  )}
                </div>
              </div>
              {/* =============================== */}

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
