/*
 * hcoin.js - Tài khoản và ví Hcoin DÙNG CHUNG cho sảnh và tất cả trò chơi.
 *
 * Mọi trang (index.html, tai_xiu.html, may_bay_b52.html, quay_hu.html, baccarat.html)
 * đều đọc và ghi vào CÙNG MỘT bản ghi trong localStorage, nên Hcoin kiếm được ở
 * trò này sẽ có ngay ở trò khác. Các trang đang mở ở tab khác cũng tự cập nhật.
 *
 * Lưu ý: dữ liệu nằm trong trình duyệt của từng người chơi (không có máy chủ),
 * và chỉ dùng chung giữa các trang cùng một địa chỉ web (cùng tên miền và cổng).
 */
const Hcoin = (() => {
    const KHOA = "hcoin_tai_khoan_v3";
    const SO_DU_BAN_DAU = 100;             // tài khoản mới có sẵn 100 Hcoin
    const THUONG_HET_TIEN = 100;           // chờ đủ thời gian sẽ nhận thêm 100 Hcoin
    const THOI_GIAN_CHO = 3 * 60 * 1000;   // 3 phút
    const MENH_GIA_NHO_NHAT = 10;          // dưới mức này là hết tiền (không đủ cược chip nhỏ nhất)
    const TOI_DA_LICH_SU = 50;

    let boNho = null;                      // dự phòng khi trình duyệt chặn localStorage

    function taoMoi() {
        return {
            id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
            ten: "Player " + (1000 + Math.floor(Math.random() * 9000)),
            soDu: SO_DU_BAN_DAU,
            hanNhan: null,                 // mốc thời gian được nhận thưởng khi hết tiền
            lichSu: [],                    // mới nhất nằm đầu
            taoLuc: Date.now()
        };
    }

    // Đảm bảo dữ liệu hợp lệ và áp luật "hết tiền thì chờ 3 phút"
    function chuanHoa(tk) {
        if (!tk || typeof tk !== "object") return null;
        tk.soDu = Number.isFinite(tk.soDu) && tk.soDu >= 0 ? Math.floor(tk.soDu) : 0;
        tk.lichSu = Array.isArray(tk.lichSu) ? tk.lichSu : [];
        if (typeof tk.ten !== "string" || !tk.ten) tk.ten = "Player";
        if (tk.soDu >= MENH_GIA_NHO_NHAT) tk.hanNhan = null;
        else if (!tk.hanNhan) tk.hanNhan = Date.now() + THOI_GIAN_CHO;
        return tk;
    }

    function ghi(tk) {
        boNho = tk;
        try { localStorage.setItem(KHOA, JSON.stringify(tk)); } catch (e) {}
    }

    // Luôn đọc lại từ localStorage để các tab không bị lệch số dư
    function lay() {
        let tk = null;
        try {
            const raw = localStorage.getItem(KHOA);
            if (raw) tk = chuanHoa(JSON.parse(raw));
        } catch (e) {}
        if (!tk && boNho) tk = chuanHoa(boNho);
        if (!tk) { tk = chuanHoa(taoMoi()); ghi(tk); }
        return tk;
    }

    // Đặt số dư mới (các game tự tính tiền cược / tiền thắng rồi gọi hàm này)
    function dat(soDu) {
        const tk = lay();
        tk.soDu = Math.max(0, Math.floor(soDu));
        chuanHoa(tk);
        ghi(tk);
        return tk;
    }

    // Ghi một ván vào lịch sử. muc: { game, ketQua?, heSo?, mat?, loi }
    function ghiLichSu(muc) {
        const tk = lay();
        tk.lichSu.unshift(Object.assign({}, muc, { luc: Date.now() }));
        if (tk.lichSu.length > TOI_DA_LICH_SU) tk.lichSu.length = TOI_DA_LICH_SU;
        ghi(tk);
        return tk;
    }

    // Nhận 100 Hcoin khi đã hết tiền và hết thời gian chờ. Trả về true nếu nhận được.
    function nhanThuong() {
        const tk = lay();
        if (!tk.hanNhan || Date.now() < tk.hanNhan) return false;
        tk.soDu += THUONG_HET_TIEN;
        tk.hanNhan = null;
        chuanHoa(tk);
        ghi(tk);
        return true;
    }

    // Xóa tài khoản: tạo tài khoản mới hoàn toàn, có sẵn 100 Hcoin, lịch sử trống
    function xoaTaiKhoan() {
        try { localStorage.removeItem(KHOA); } catch (e) {}
        boNho = null;
        const tk = chuanHoa(taoMoi());
        ghi(tk);
        return tk;
    }

    // Gọi fn(tk) mỗi khi tài khoản đổi ở tab khác, hoặc khi quay lại trang
    function khiDoi(fn) {
        const goi = () => fn(lay());
        window.addEventListener("storage", e => { if (e.key === KHOA || e.key === null) goi(); });
        window.addEventListener("pageshow", e => { if (e.persisted) goi(); });
        window.addEventListener("focus", goi);
        document.addEventListener("visibilitychange", () => { if (!document.hidden) goi(); });
    }

    return {
        SO_DU_BAN_DAU, THUONG_HET_TIEN, THOI_GIAN_CHO, MENH_GIA_NHO_NHAT,
        lay, dat, ghiLichSu, nhanThuong, xoaTaiKhoan, khiDoi
    };
})();
