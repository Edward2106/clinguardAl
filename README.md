# ClinGuard AI — Trợ lý ghi bệnh án và cảnh báo an toàn kê đơn

> **Lắng nghe – Chuẩn hóa – Bảo vệ.**  
> Ứng dụng web Single Page Application (SPA) mô phỏng hệ thống trợ lý lâm sàng vận hành theo kiến trúc **Offline (LAN nội bộ · Zero-Data-Egress)**, chuẩn hóa theo **29 Mẫu bệnh án Bộ Y tế** và **Lá chắn an toàn kê đơn xác định 3 cấp độ**.

---

## Tính năng cốt lõi

1. **Ghi nhận hội thoại cục bộ (PhoWhisper Local ASR):**
   - Bắt buộc xác nhận sự đồng ý của bệnh nhân trước khi thu âm (cam kết tự hủy tệp âm thanh tạm sau khi bác sĩ ký số).
   - Tự động phân tách lời thoại `[Bác sĩ]` – `[Bệnh nhân]` theo mốc thời gian thực.

2. **Chuẩn hóa 29 Mẫu bệnh án chuyên khoa Bộ Y tế:**
   - Hỗ trợ chuyển đổi linh hoạt các biểu mẫu chuẩn Bộ Y tế (*Mẫu 05/BV - Tai Mũi Họng*, *Mẫu 01/BV - Nội khoa*, *Mẫu 02/BV - Nhi khoa*, *Mẫu 10/BV - Ngoại khoa*, *Mẫu 12/BV - Sản khoa*...).
   - Cấu trúc đầy đủ 5 mục chuẩn hành chính y khoa (Lý do vào viện, Quá trình bệnh lý, Tiền sử & Dị ứng, Khám lâm sàng, Chẩn đoán ICD-10).
   - Gắn **chip bằng chứng âm thanh 5 giây** đối chiếu trực tiếp với đoạn hội thoại gốc; tuyệt đối **không tự suy diễn** phần Khám lâm sàng thực thể (Mục IV).
   - Tích hợp gợi ý chẩn đoán phân biệt kèm `% phù hợp` và hộp **Tra cứu Phác đồ Bộ Y tế (Offline RAG)**.

3. **Lá chắn an toàn kê đơn 3 cấp độ (Deterministic Safety Engine):**
   - Tự động tính liều theo cân nặng (`mg/kg/ngày`) và độ lọc cầu thận (`eGFR`).
   - Phân tầng cảnh báo rõ ràng:
     - **Cấp 3 (Đỏ — Chặn cứng mềm · Nghiêm trọng):** Dị ứng chéo nhóm Beta-lactam/Penicillin (ví dụ kê `Amoxicillin 500mg` trên bệnh nhân dị ứng `Penicillin`).
     - **Cấp 2 (Vàng — Cảnh báo · Trung bình):** Tương tác thuốc / thuốc dùng tại nhà chưa rõ nhãn / hiệu chỉnh liều trên nền suy giảm `eGFR`.
     - **Cấp 1 (Xanh — Thông tin):** Hướng dẫn thời điểm dùng thuốc tối ưu.

4. **Giải trình Ghi đè có Ký số & Nhật ký kiểm toán bất biến (Append-Only Audit Log):**
   - Mọi thao tác ghi đè cảnh báo Cấp 2/Cấp 3 đều yêu cầu giải trình lý do chuyên môn và xác thực chữ ký số bác sĩ.
   - Tự động niêm phong sự kiện kèm mã băm `SHA-256` vào sổ cái **Nhật ký kiểm toán** chỉ-đọc.

---

## Cấu trúc thư mục

```text
├── index.html   # Khung giao diện SPA (Login, App Shell, Modal, Slide-over Drawer)
├── styles.css   # Hệ thống thiết kế Medical SaaS (Primary Teal #3B736C, Soft Mint)
├── data.js      # Dữ liệu mẫu lâm sàng, 29 mẫu Bộ Y tế, ICD-10, Offline RAG & Audit Log
└── app.js       # Bộ điều hướng SPA & luồng tương tác nghiệp vụ 100% Vanilla JS
```

---

## Hướng dẫn chạy Demo

Dự án được xây dựng thuần bằng **HTML5, CSS3 và Vanilla JavaScript**, không phụ thuộc framework hay bước build:

- **Cách 1 (Trực tiếp):** Mở tệp `index.html` trên bất kỳ trình duyệt hiện đại nào (Chrome, Edge, Safari, Firefox).
- **Cách 2 (Local Server):**
  ```bash
  npx serve .
  ```
- **Tài khoản đăng nhập mặc định trên giao diện Demo:** Đã điền sẵn thông tin bác sĩ mẫu (`CKI. Minh Anh`), bấm **`Đăng nhập →`** để vào ngay không gian làm việc.
