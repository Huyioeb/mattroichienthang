# ☀️ MẶT TRỜI CHIẾN THẮNG

> [!CAUTION]
> # ⚠️ WEB CHỈ ĐỂ GIẢI TRÍ, KHÔNG MANG MỤC ĐÍCH ĐÁNH BẠC QUA MẠNG, KHÔNG THỂ NẠP/RÚT TIỀN
> ## 👨‍💻 NGƯỜI LÀM RA CHỈ LUYỆN CODE

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-brightgreen?style=for-the-badge&logo=github)

> Kho lưu trữ các mini-web giải trí tương tác chạy trực tiếp trên nền tảng **GitHub Pages** bằng HTML, CSS và JavaScript thuần.
> Tất cả trò chơi dùng chung một loại tiền ảo duy nhất: **Hcoin** (chỉ có trong game, không đổi ra tiền thật).

---

## 🚀 Trải nghiệm trực tiếp (Live Demo)

👉 **[Vào sảnh game](https://huyioeb.github.io/mattroichienthang/)** để chọn trò chơi, xem số dư Hcoin và lịch sử chơi.

Hoặc mở thẳng từng trò chơi:

| Tên dự án | Phiên bản | Link truy cập |
| :--- | :---: | :--- |
| 🏠 **Sảnh game** | `v2.0` | [Mở sảnh](https://huyioeb.github.io/mattroichienthang/) |
| 🎲 **Tài Xỉu** | `v2.0` | [Mở trang Tài Xỉu](https://huyioeb.github.io/mattroichienthang/tai_xiu.html) |
| ✈️ **Máy bay B52** | `v2.0` | [Mở trang Máy bay B52](https://huyioeb.github.io/mattroichienthang/may_bay_b52.html) |
| 🎰 **Quay Hũ** | `v2.0` | [Mở trang Quay Hũ](https://huyioeb.github.io/mattroichienthang/quay_hu.html) |
| 🃏 **Baccarat** | `v2.0` | [Mở trang Baccarat](https://huyioeb.github.io/mattroichienthang/baccarat.html) |

---

## ✨ Điểm nổi bật

* ⚡ **Nhẹ & Tốc độ cao:** Chạy trên trình duyệt, không cần cài đặt hay cấu hình máy chủ.
* 🪙 **Một ví Hcoin dùng chung:** Thắng ở trò này, sang trò khác vẫn còn nguyên số dư.
* 🏠 **Sảnh game:** Chọn trò chơi, xem lịch sử các ván đã chơi, xóa tài khoản để bắt đầu lại.
* 🎨 **Giao diện trực quan:** Hiệu ứng tương tác viết bằng JavaScript thuần, giao diện tự co giãn theo khung 16:9.
* 🔒 **Không cần đăng ký:** Tài khoản lưu ngay trong trình duyệt của người chơi.

---

## 🪙 Luật Hcoin

* Tài khoản mới có sẵn **100 Hcoin**.
* Hết tiền (dưới 10 Hcoin) thì chờ **3 phút** để nhận thêm **100 Hcoin**.
* Mức cược: **10 / 20 / 50 Hcoin**, bấm nhiều lần để cộng dồn.
* Không có tính năng nạp hay rút tiền.
* Vào **Setting** ở sảnh để xóa tài khoản, sau khi xóa sẽ nhận tài khoản mới có sẵn 100 Hcoin.

---

## 🎮 Giới thiệu các trò chơi

| Trò chơi | Cách chơi |
| :--- | :--- |
| 🎲 **Tài Xỉu** | Chọn Tài hoặc Xỉu, lắc 3 xúc xắc rồi tự tay kéo nắp để "nặn". Tổng từ 11 trở lên là Tài, từ 10 trở xuống là Xỉu. Đoán đúng nhận x2. |
| ✈️ **Máy bay B52** | Máy bay càng bay cao hệ số càng lớn. Bấm **Rút** trước khi máy bay bay mất để nhận cược nhân hệ số. |
| 🎰 **Quay Hũ** | Hũ lắc rồi đứng yên, chờ đếm ngược rồi kéo nắp để xem hệ số nhân nằm trong hũ. |
| 🃏 **Baccarat** | Chọn Người chơi hoặc Nhà cái. Bên nào có điểm gần 9 hơn thì thắng. Có thể rút thêm 1 lá. |

---

## 📂 Cấu trúc thư mục

```text
mattroichienthang/
├── index.html          # Sảnh game (tài khoản, Hcoin, lịch sử, cài đặt)
├── hcoin.js            # Ví Hcoin + tài khoản dùng chung cho mọi trang
├── tai_xiu.html        # Mini-game Tài Xỉu
├── may_bay_b52.html    # Mini-game Máy bay B52
├── quay_hu.html        # Mini-game Quay Hũ
├── baccarat.html       # Mini-game Baccarat (giao diện)
├── baccarat.css        # Baccarat: kiểu dáng
├── baccarat.js         # Baccarat: logic trò chơi
├── .nojekyll           # Báo GitHub Pages không xử lý bằng Jekyll
└── README.md           # Tài liệu giới thiệu dự án
```

---

## 🛠️ Chạy trên máy

Tải về, mở `index.html` bằng trình duyệt (hoặc chuột phải vào file trong PyCharm, chọn **Open in → Browser**).
Nên mở tất cả trang theo cùng một cách để số dư Hcoin được dùng chung.

---

## 📝 Ghi chú

* Dữ liệu tài khoản lưu trong `localStorage` của trình duyệt, xóa dữ liệu trình duyệt hoặc đổi máy sẽ mất tài khoản.
* Dự án làm để **luyện code**, không có máy chủ và không thu thập bất kỳ thông tin nào của người chơi.
