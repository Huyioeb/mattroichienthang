# Sảnh game Hcoin

Bộ 4 trò chơi chạy hoàn toàn trên trình duyệt (HTML, CSS, JavaScript thuần, không cần cài đặt hay máy chủ).
Hcoin là **tiền ảo trong game**, không có nạp tiền và không đổi ra tiền thật.

| Trang | Trò chơi |
|---|---|
| `index.html` | Sảnh: tài khoản, số dư Hcoin, lịch sử chơi, cài đặt |
| `tai_xiu.html` | Tài Xỉu (nặn nắp xúc xắc) |
| `may_bay_b52.html` | Máy bay B52 (rút tiền trước khi bay mất) |
| `quay_hu.html` | Quay hũ |
| `baccarat.html` | Baccarat (+ `baccarat.css`, `baccarat.js`) |
| `hcoin.js` | Tài khoản và ví Hcoin dùng chung cho mọi trang |

## Chạy trên GitHub Pages

1. Tạo repo (Public) và upload **toàn bộ file trong thư mục này** vào thư mục gốc của repo.
2. Vào **Settings → Pages**, mục *Build and deployment* chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, bấm **Save**.
3. Sau 1 đến 2 phút mở `https://<tên-github>.github.io/<tên-repo>/`.

## Chạy trên máy

Mở `index.html` bằng trình duyệt, hoặc dùng server cục bộ (ví dụ PyCharm: chuột phải vào `index.html` → *Open in → Browser*).
Nên mở tất cả trang theo cùng một cách (cùng địa chỉ) để số dư Hcoin được dùng chung.

## Luật Hcoin

- Tài khoản mới có sẵn 100 Hcoin. Hết tiền (dưới 10 Hcoin) thì chờ 3 phút để nhận thêm 100 Hcoin.
- Tài khoản và lịch sử lưu trong `localStorage` của trình duyệt, không có máy chủ.
- Xóa tài khoản ở **Setting** trong sảnh sẽ tạo tài khoản mới với 100 Hcoin.
