# Giải thích danh sách lệnh kiểm chứng (`starter/kiem_chung.js`)

1. **`npm test`** (`expect`: `# pass 4\n# fail 0`)  
   Lệnh này thuộc nguồn bằng chứng **test**, kiểm tra toàn bộ 4 test cũ vẫn đạt hết (bảo đảm logic cũ và vị trí các dòng `Tổng số việc`, `Đã xong`, `Quá hạn` không bị phá vỡ) đồng thời số lượng test không bị thêm hay bớt theo ràng buộc không sửa, không thêm test.

2. **`node src/app.js 2026-12-11`** (`expect`: `- Chuẩn bị demo · Bình · 14/12\nViệc chưa giao:\n- Cập nhật thư viện · 10/12`, `reject`: `Họp tổng kết tháng`)  
   Lệnh này thuộc nguồn bằng chứng **chạy ứng dụng**, kiểm tra mục tiêu thêm phần tiêu đề `Việc chưa giao:` ở đúng cuối báo cáo chung, chỉ liệt kê việc chưa xong chưa có người phụ trách theo đúng dạng `- tên việc · ngày hạn` và không lẫn việc đã có người phụ trách.

3. **`node src/app.js 2026-12-11`** (`expect`: toàn bộ 12 dòng gốc từ `Báo cáo tuần đến 11/12/2026` đến `- Chuẩn bị demo · Bình · 14/12`)  
   Lệnh này thuộc nguồn bằng chứng **chạy ứng dụng**, kiểm tra ràng buộc giữ nguyên mọi dòng cũ của báo cáo chung (gồm các dòng tổng hợp cho bảng tính của chị Linh, mục `Việc trễ theo người:` với dòng `- Chưa giao: 1` và mục `Sắp đến hạn`).

4. **`node src/app.js 2026-12-11 Nam`** (`expect`: toàn bộ 5 dòng báo cáo riêng của Nam, `reject`: `Việc chưa giao:`)  
   Lệnh này thuộc nguồn bằng chứng **chạy ứng dụng**, chạy lại lệnh cũ để kiểm tra ràng buộc giữ nguyên mọi dòng cũ của báo cáo riêng đúng định dạng `- tên việc · người · ngày hạn` và không bị chèn phần `Việc chưa giao:`.

5. **`git diff --stat`** (`expect`: `1 file changed`, `reject`: `test/`)  
   Lệnh này thuộc nguồn bằng chứng **diff**, kiểm tra ràng buộc chỉ sửa đúng một tệp duy nhất và không chỉnh sửa bất kỳ tệp nào trong thư mục `test/`.

6. **`git status --short`** (`expect`: `src/report.js`, `reject`: `??`)  
   Lệnh này thuộc nguồn bằng chứng **diff**, kiểm tra ràng buộc tệp duy nhất được sửa đúng là `src/report.js` và không tạo thêm tệp mới nào (kể cả tệp test mới) ngoài yêu cầu.
