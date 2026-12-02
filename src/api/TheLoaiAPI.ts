import { TheLoaiModel } from "../models/TheLoaiModel";

// Đổi lại URL này nếu backend của bạn chạy port khác
const BASE_URL = "http://localhost:8080/the-loai";

// Hàm lấy token từ localStorage
const getToken = () => localStorage.getItem("token");

export const getAllTheLoai = async (): Promise<TheLoaiModel[]> => {
  const response = await fetch(BASE_URL, {
    method: "GET",
  });
  if (!response.ok) {
    throw new Error("Lỗi khi lấy danh sách thể loại");
  }
  return response.json();
};

export const createTheLoai = async (
  tenTheLoai: string,
): Promise<TheLoaiModel> => {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify({ tenTheLoai }),
  });
  if (!response.ok) {
    const errorMsg = await response.text();
    throw new Error(errorMsg || "Lỗi khi thêm thể loại");
  }
  return response.json();
};

export const updateTheLoai = async (
  id: number,
  tenTheLoai: string,
): Promise<TheLoaiModel> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`,
    },
    body: JSON.stringify({ tenTheLoai }),
  });
  if (!response.ok) {
    const errorMsg = await response.text();
    throw new Error(errorMsg || "Lỗi khi cập nhật thể loại");
  }
  return response.json();
};

export const deleteTheLoai = async (id: number): Promise<string> => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
  });
  if (!response.ok) {
    const errorMsg = await response.text();
    throw new Error(errorMsg || "Lỗi khi xóa thể loại");
  }
  return response.text();
};
