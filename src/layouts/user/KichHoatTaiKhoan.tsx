import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function KichHoatTaiKhoan() {
  const { email, maKichHoat } = useParams<{
    email: string;
    maKichHoat: string;
  }>();
  const [daKichHoat, setDaKichHoat] = useState(false);
  const [thongBao, setThongBao] = useState("");
  const [dangXuLy, setDangXuLy] = useState(false);

  useEffect(() => {
    const kichHoat = async () => {
      if (!email || !maKichHoat) {
        setThongBao("Thiếu email hoặc mã kích hoạt trong đường dẫn.");
        return;
      }

      setDangXuLy(true);
      setThongBao("Đang kích hoạt tài khoản...");

      try {
        const url = `http://localhost:8080/tai-khoan/kich-hoat?email=${encodeURIComponent(
          email,
        )}&maKichHoat=${encodeURIComponent(maKichHoat)}`;

        const response = await fetch(url, { method: "GET" });
        const rawText = await response.text();

        let message = rawText;
        try {
          const data = JSON.parse(rawText);
          message = data.noiDung || data.message || rawText;
        } catch {
          // Plain text response
        }

        if (response.ok) {
          setDaKichHoat(true);
          setThongBao(message || "Tài khoản đã kích hoạt thành công.");
        } else {
          setDaKichHoat(false);
          setThongBao(message || "Kích hoạt tài khoản thất bại.");
        }
      } catch (error) {
        console.error("Lỗi kích hoạt:", error);
        setDaKichHoat(false);
        setThongBao("Không thể kết nối tới máy chủ. Vui lòng thử lại sau.");
      } finally {
        setDangXuLy(false);
      }
    };

    kichHoat();
  }, [email, maKichHoat]);

  return (
    <div>
      <h1>Kích hoạt tài khoản</h1>
      {dangXuLy ? (
        <p>Đang xác thực mã kích hoạt...</p>
      ) : daKichHoat ? (
        <p>
          Tài khoản đã kích hoạt thành công, bạn hãy đăng nhập để tiếp tục sử
          dụng dịch vụ
        </p>
      ) : (
        <p>{thongBao}</p>
      )}
    </div>
  );
}

export default KichHoatTaiKhoan;
