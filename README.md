# 🎬 YouTube Script

Bộ sưu tập **userscript** giúp trải nghiệm YouTube tốt hơn: giao diện kiểu Premium, chặn/bỏ qua quảng cáo, tự bỏ qua đoạn tài trợ bằng SponsorBlock và nút tải video nhanh.

![Userscript](https://img.shields.io/badge/type-userscript-blue)
![Tampermonkey](https://img.shields.io/badge/Tampermonkey-supported-green)
![Violentmonkey](https://img.shields.io/badge/Violentmonkey-supported-green)
![Author](https://img.shields.io/badge/author-Pan-orange)

---

## 📦 Danh sách script

| Script | Phiên bản | Mô tả ngắn | Cài đặt |
|---|---|---|---|
| **YouTube Premium** | `3.4.1` | Giả lập giao diện YouTube Premium, mini player, PiP, tăng âm lượng, tốc độ phát | [Cài đặt](https://raw.githubusercontent.com/Sang-gg/youtube-script/main/youtube-premium.user.js) |
| **YouTube: Trình tải video** | `2.0.0` | Thêm nút tải cho video và Shorts | [Cài đặt](https://raw.githubusercontent.com/Sang-gg/youtube-script/main/youtube-downloader.user.js) |
| **YouTube: Ad Skip + SponsorBlock** | `2.1.0` | Bỏ qua quảng cáo tức thì và tự động skip đoạn tài trợ | [Cài đặt](https://raw.githubusercontent.com/Sang-gg/youtube-script/main/youtube-adskip-sponsorblock.user.js) |

> 💡 Bạn có thể cài một, hai hoặc cả ba script tùy nhu cầu. Các script hoạt động độc lập với nhau.

---

## 🚀 Cài đặt

### Bước 1: Cài trình quản lý userscript

Chọn một trong các tiện ích sau cho trình duyệt của bạn:

- [Tampermonkey](https://www.tampermonkey.net/) (Chrome, Edge, Firefox, Safari, Opera)
- [Violentmonkey](https://violentmonkey.github.io/) (Chrome, Edge, Firefox)

### Bước 2: Cài script

Bấm vào liên kết **Cài đặt** ở bảng trên, trình quản lý userscript sẽ mở ra, sau đó bấm **Install** (Cài đặt).

### Bước 3: Tải lại YouTube

Mở hoặc tải lại trang [youtube.com](https://www.youtube.com) để script có hiệu lực.

---

## ✨ Chi tiết từng script

### 1. YouTube Premium

Giả lập các tính năng và giao diện của YouTube Premium.

- Logo và badge **Premium**
- Đổi tiêu đề trang theo phong cách Premium
- **Tăng âm lượng** vượt mức mặc định
- **Mini player**
- **Picture-in-Picture (PiP)**: dùng phím tắt `Q` hoặc nút trên trình phát
- Điều chỉnh **tốc độ phát**

> ⚠️ Script chỉ mô phỏng giao diện và một số tính năng phía trình duyệt, **không phải** tài khoản YouTube Premium thật. Nên kết hợp với một tiện ích chặn quảng cáo (adblock).

---

### 2. YouTube: Trình tải video

Thêm nút tải ngay trên giao diện YouTube.

- Hỗ trợ cả **video thường** và **Shorts**
- Hoạt động trên `www.youtube.com` và `m.youtube.com` (bản di động)
- Khi bấm nút, script mở trang [grabshorts.com](https://grabshorts.com) trong tab mới để bạn tiến hành tải

> ℹ️ Việc tải video được thực hiện qua dịch vụ bên thứ ba (grabshorts.com). Script này không tự tải hay lưu trữ video.

---

### 3. YouTube: Ad Skip + SponsorBlock

Giải pháp bỏ qua quảng cáo và đoạn tài trợ.

- **Instant ad skip**: bỏ qua quảng cáo video ngay lập tức
- **Anti-adblock purge**: loại bỏ cảnh báo/popup phát hiện trình chặn quảng cáo
- **Player-payload ad strip**: lọc dữ liệu quảng cáo khỏi payload của trình phát
- **Shorts ad observer**: theo dõi và bỏ qua quảng cáo trong Shorts
- **SponsorBlock auto-skip**: tự động bỏ qua đoạn tài trợ, intro, outro... dựa trên cơ sở dữ liệu cộng đồng [SponsorBlock](https://sponsor.ajay.app)


---

## 🔄 Cập nhật

Các script đã khai báo sẵn thông tin để trình quản lý userscript kiểm tra cập nhật tự động. Bạn cũng có thể cập nhật thủ công bằng cách cài lại từ liên kết trong bảng ở trên.

---

## ❓ Câu hỏi thường gặp

**Script không hoạt động thì sao?**
Hãy kiểm tra: (1) tiện ích Tampermonkey/Violentmonkey đã được bật, (2) script đang ở trạng thái *enabled*, (3) đã tải lại trang YouTube, (4) không xung đột với tiện ích khác cùng chức năng.

**Các script có xung đột nhau không?**
Không. Tuy nhiên, nếu bạn đã dùng tiện ích chặn quảng cáo khác, hãy thử tắt bớt để tránh trùng chức năng.

**YouTube đổi giao diện thì sao?**
YouTube thường xuyên thay đổi cấu trúc trang nên đôi khi script cần được cập nhật. Nếu gặp lỗi, vui lòng mở một [Issue](https://github.com/Sang-gg/youtube-script/issues).

---

## 🐞 Báo lỗi & đóng góp

- Gặp lỗi hoặc có ý tưởng mới? Hãy mở [Issue](https://github.com/Sang-gg/youtube-script/issues).
- Muốn đóng góp code? Fork kho lưu trữ và gửi **Pull Request**.

Khi báo lỗi, vui lòng cung cấp:
1. Tên và phiên bản script
2. Trình duyệt và trình quản lý userscript đang dùng
3. Mô tả lỗi và các bước tái hiện

---

## ⚠️ Lưu ý

- Các script được chia sẻ cho mục đích **học tập và sử dụng cá nhân**.
- Việc chặn quảng cáo hoặc tải nội dung có thể vi phạm [Điều khoản dịch vụ của YouTube](https://www.youtube.com/t/terms). Bạn tự chịu trách nhiệm khi sử dụng.
- Hãy ủng hộ các nhà sáng tạo nội dung bạn yêu thích.
- Dự án không liên kết với, không được tài trợ hay xác nhận bởi YouTube/Google.

---

## 👤 Tác giả

**Pan** — [@Sang-gg](https://github.com/Sang-gg)
