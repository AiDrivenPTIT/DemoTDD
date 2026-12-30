# Đoạn chat làm việc với AI

## Lần 1 (Red)
**Mình:** Viết giúp mình file `tests/cancel.test.js` test quy tắc chỉ cho hủy lịch chưa bắt đầu so với `now()`. Chưa bắt đầu thì trả 200, đúng giờ hoặc đã qua thì trả 409 giữ nguyên trạng thái, không có id thì 404. Đừng sửa `src/app.js` vội nhé.

**AI:** Đã tạo `tests/cancel.test.js` với 4 ca test dùng `startApp(t, '2030-01-15T10:00')`, chưa đụng gì vào `src/`.

*Kiểm tra:* Chạy `npm test` ra 4 pass, 2 fail đúng 2 ca 409 → commit riêng file test (`98651f1`).

---

## Lần 2 (Green)
**Mình:** Giờ sửa `src/app.js` cho 2 test kia pass đi, nhớ không sửa file test nhé.

**AI:** Đã thêm check `` `${booking.date}T${booking.start}` <= now() `` trong route cancel của `src/app.js`, nếu đúng thì trả 409.

*Kiểm tra:* Chạy `npm test` xanh hết 6/6, xem diff chỉ thêm 3 dòng ở `src/app.js` → commit (`eea34c7`).

---

## Lần 3 (Refactor)
**Mình:** Tách giúp mình mấy đoạn check trùng giờ với check đã bắt đầu trong `src/app.js` ra hàm riêng cho gọn, đừng đổi logic.

**AI:** Đã tách ra 2 hàm `hasOverlap` và `hasStarted` ở đầu `src/app.js`.

*Kiểm tra:* Chạy lại `npm test` vẫn 6/6 pass → commit (`017536c`).
