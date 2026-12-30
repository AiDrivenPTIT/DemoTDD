# Log nghiệm thu (`npm test`)

## 1. Bước Red (`98651f1`) – sau khi thêm `tests/cancel.test.js`

```text
> test
> node --test

✔ đặt chồng giờ cùng phòng bị từ chối, lịch cũ còn nguyên (116.5664ms)
✔ hai lịch liền kề được nhận (48.0985ms)
✔ hủy lịch chưa bắt đầu thì thành công (200) (109.2742ms)
✖ hủy lịch đúng giờ bắt đầu bị từ chối (409), giữ nguyên Đã đặt (51.0792ms)
✖ hủy lịch đã qua bị từ chối (409), giữ nguyên Đã đặt (38.634ms)
✔ hủy lịch không tồn tại trả 404 (19.686ms)
ℹ tests 6
ℹ suites 0
ℹ pass 4
ℹ fail 2
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 527.1542
```

## 2. Bước Green (`eea34c7`) & Refactor (`017536c`) – sau khi sửa `src/app.js`

```text
> test
> node --test

✔ đặt chồng giờ cùng phòng bị từ chối, lịch cũ còn nguyên (90.6492ms)
✔ hai lịch liền kề được nhận (29.9097ms)
✔ hủy lịch chưa bắt đầu thì thành công (200) (86.3231ms)
✔ hủy lịch đúng giờ bắt đầu bị từ chối (409), giữ nguyên Đã đặt (37.6589ms)
✔ hủy lịch đã qua bị từ chối (409), giữ nguyên Đã đặt (20.7121ms)
✔ hủy lịch không tồn tại trả 404 (11.8119ms)
ℹ tests 6
ℹ suites 0
ℹ pass 6
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 408.1231
```
