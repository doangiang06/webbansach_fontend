import React, { useEffect, useState } from "react";
import { TheLoaiModel } from "../../models/TheLoaiModel";
import {
  getAllTheLoai,
  createTheLoai,
  updateTheLoai,
  deleteTheLoai,
} from "../../api/TheLoaiAPI";

const QuanLyTheLoai: React.FC = () => {
  const [danhSach, setDanhSach] = useState<TheLoaiModel[]>([]);
  const [tenTheLoai, setTenTheLoai] = useState<string>("");
  const [maTheLoaiDangSua, setMaTheLoaiDangSua] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState<string>("");

  // Load dữ liệu khi mở trang
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const data = await getAllTheLoai();
      setDanhSach(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Xử lý Thêm hoặc Sửa
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Chặn reload trang
    setError("");
    setSuccess("");
    if (!tenTheLoai.trim()) {
      setError("Vui lòng nhập tên thể loại!");
      return;
    }

    try {
      if (maTheLoaiDangSua !== null) {
        // Đang sửa
        await updateTheLoai(maTheLoaiDangSua, tenTheLoai);
        setSuccess("Cập nhật thành công!");
      } else {
        // Đang thêm mới
        await createTheLoai(tenTheLoai);
        setSuccess("Thêm mới thành công!");
      }
      setTenTheLoai(""); // Reset form
      setMaTheLoaiDangSua(null);
      fetchData(); // Load lại bảng
    } catch (err: any) {
      setError(err.message);
    }
  };

  // Đưa dữ liệu lên form để sửa
  const handleEditClick = (tl: TheLoaiModel) => {
    setMaTheLoaiDangSua(tl.maTheLoai);
    setTenTheLoai(tl.tenTheLoai);
    setError("");
    setSuccess("");
  };

  // Hủy chế độ sửa
  const handleCancelEdit = () => {
    setMaTheLoaiDangSua(null);
    setTenTheLoai("");
  };

  // Xử lý Xóa
  const handleDeleteClick = async (id: number) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa thể loại này?")) return;
    setError("");
    setSuccess("");
    try {
      await deleteTheLoai(id);
      setSuccess("Xóa thành công!");
      fetchData();
    } catch (err: any) {
      setError(err.message); // Hiển thị lỗi nếu thể loại đang có sách
    }
  };

  return (
    <div className="container mt-4">
      <h2>Quản Lý Thể Loại</h2>

      {/* Form Thêm / Sửa */}
      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">
            {maTheLoaiDangSua !== null ? "Sửa Thể Loại" : "Thêm Thể Loại Mới"}
          </h5>

          {error && <div className="alert alert-danger">{error}</div>}
          {success && <div className="alert alert-success">{success}</div>}

          <form onSubmit={handleSubmit} className="d-flex gap-2">
            <input
              type="text"
              className="form-control"
              placeholder="Nhập tên thể loại (VD: Trinh thám...)"
              value={tenTheLoai}
              onChange={(e) => setTenTheLoai(e.target.value)}
            />
            <button
              type="submit"
              className="btn btn-primary"
              style={{ minWidth: "100px" }}
            >
              {maTheLoaiDangSua !== null ? "Lưu" : "Thêm"}
            </button>
            {maTheLoaiDangSua !== null && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleCancelEdit}
              >
                Hủy
              </button>
            )}
          </form>
        </div>
      </div>

      {/* Bảng Danh Sách */}
      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>Mã Thể Loại</th>
            <th>Tên Thể Loại</th>
            <th>Hành Động</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={3} className="text-center">
                Đang tải...
              </td>
            </tr>
          ) : danhSach.length === 0 ? (
            <tr>
              <td colSpan={3} className="text-center">
                Chưa có thể loại nào.
              </td>
            </tr>
          ) : (
            danhSach.map((tl) => (
              <tr key={tl.maTheLoai}>
                <td>{tl.maTheLoai}</td>
                <td>{tl.tenTheLoai}</td>
                <td>
                  <button
                    className="btn btn-sm btn-warning me-2"
                    onClick={() => handleEditClick(tl)}
                  >
                    Sửa
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDeleteClick(tl.maTheLoai)}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default QuanLyTheLoai;
