// ======== Cấu hình ========
const SO_DU_BAN_DAU = 100;
const THUONG_HET_TIEN = 100;
const THOI_GIAN_CHO = 3 * 60 * 1000;   // 3 phút
const MENH_GIA_NHO_NHAT = 10;
const SO_LAN_CAU = 7;
const NHA_CAI_RUT_KHI = 4;             // nhà cái tự rút lá thứ 3 khi tổng điểm <= 4

// ======== Bộ bài ========
const CHAT = ["♠", "♥", "♦", "♣"];
const HANG = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

function taoBo() {
    const bo = [];
    for (const s of CHAT) for (const h of HANG) bo.push({ h, s });
    for (let i = bo.length - 1; i > 0; i--) {          // xáo bài
        const j = Math.floor(Math.random() * (i + 1));
        [bo[i], bo[j]] = [bo[j], bo[i]];
    }
    return bo;
}

// A = 1 điểm, 2-9 = đúng số, 10/J/Q/K = 0 điểm
function diemLa(la) {
    if (la.h === "A") return 1;
    if (la.h === "10" || la.h === "J" || la.h === "Q" || la.h === "K") return 0;
    return Number(la.h);
}
// Lấy chữ số cuối của tổng điểm
const tongDiem = ds => ds.reduce((a, l) => a + diemLa(l), 0) % 10;

// ======== Trạng thái ========
const tt = {
    soDu: SO_DU_BAN_DAU,
    cuoc: 0,
    ben: null,          // "nguoi" | "cai": bên mà người chơi đặt cược
    giaiDoan: "cuoc",   // cuoc -> chon -> mo -> cuoc
    bo: [],
    laNguoi: [],
    laCai: [],
    daRut: false,
    nhaCaiRut: false,
    hanNhan: null
};
const cau = [];          // [{ n: điểm người chơi, c: điểm nhà cái }]
const dinhDang = n => n.toLocaleString("vi-VN");
const tenLa = l => l.h + l.s;

// ======== Ví Hcoin dùng chung với sảnh và mọi trò chơi (xem hcoin.js) ========
function luu() {
    const tk = Hcoin.dat(tt.soDu);
    tt.hanNhan = tk.hanNhan;
}
function tai() {
    const tk = Hcoin.lay();
    tt.soDu = tk.soDu;
    tt.hanNhan = tk.hanNhan;
}

// ======== Phần tử ========
const $ = id => document.getElementById(id);
const elSoDu = $("soDu"), elSoCuoc = $("soCuoc"), elTin = $("tin");
const nutChinh = $("nutChinh"), nutRut = $("nutRut"), nutXoa = $("nutXoa");
const elDieuKhien = $("dieuKhien"), elHetTien = $("hetTien");
const elDemNguoc = $("demNguoc"), nutNhan = $("nutNhan");
const cacChip = document.querySelectorAll(".chip");
const elBan = $("ban");
const benEl = { nguoi: $("benNguoi"), cai: $("benCai") };
const elLaNguoi = $("laNguoi"), elLaCai = $("laCai");
const elDiemNguoi = $("diemNguoi"), elDiemCai = $("diemCai");
const svg = $("bieuDo");
const NS = "http://www.w3.org/2000/svg";

function datTin(chu, loai) {
    elTin.textContent = chu;
    elTin.className = "tin" + (loai ? " " + loai : "");
}

function capNhat() {
    elSoDu.textContent = dinhDang(tt.soDu);
    elSoCuoc.textContent = dinhDang(tt.cuoc);

    const dangCuoc = tt.giaiDoan === "cuoc";
    const hetTien = dangCuoc && tt.soDu < MENH_GIA_NHO_NHAT;
    elDieuKhien.hidden = hetTien;
    elHetTien.hidden = !hetTien;

    cacChip.forEach(c => {
        c.disabled = !dangCuoc || tt.cuoc + Number(c.dataset.giaTri) > tt.soDu;
    });
    nutXoa.disabled = !dangCuoc || tt.cuoc === 0;

    elBan.classList.toggle("chon-duoc", dangCuoc);
    ["nguoi", "cai"].forEach(k => {
        const el = benEl[k];
        const chon = tt.ben === k;
        el.classList.toggle("da-chon", chon);
        el.setAttribute("aria-pressed", String(chon));
        el.querySelector(".the-cuoc").hidden = !chon;
    });

    if (tt.giaiDoan === "cuoc") {
        nutChinh.textContent = "Chia bài";
        nutChinh.disabled = !(tt.cuoc > 0 && tt.ben);
        nutRut.disabled = true;
    } else if (tt.giaiDoan === "chon") {
        nutChinh.textContent = "Mở bài";
        nutChinh.disabled = false;
        nutRut.disabled = tt.daRut;
    } else {
        nutChinh.textContent = "Đang mở bài...";
        nutChinh.disabled = true;
        nutRut.disabled = true;
    }
    capNhatDemNguoc();
}

// ======== Đếm ngược khi hết tiền ========
function capNhatDemNguoc() {
    if (!tt.hanNhan) return;
    const con = tt.hanNhan - Date.now();
    if (con <= 0) {
        elDemNguoc.textContent = "00:00";
        nutNhan.disabled = false;
    } else {
        const giay = Math.ceil(con / 1000);
        elDemNguoc.textContent =
            String(Math.floor(giay / 60)).padStart(2, "0") + ":" + String(giay % 60).padStart(2, "0");
        nutNhan.disabled = true;
    }
}
setInterval(capNhatDemNguoc, 500);

nutNhan.addEventListener("click", () => {
    if (!tt.hanNhan || Date.now() < tt.hanNhan) return;
    tt.soDu += THUONG_HET_TIEN;
    tt.hanNhan = null;
    luu();
    datTin("Bạn đã nhận " + dinhDang(THUONG_HET_TIEN) + " Hcoin", "thang");
    capNhat();
});

// ======== Đặt cược ========
cacChip.forEach(c => c.addEventListener("click", () => {
    const gt = Number(c.dataset.giaTri);
    if (tt.giaiDoan !== "cuoc" || tt.cuoc + gt > tt.soDu) return;
    tt.cuoc += gt;            // cộng dồn: 20 + 50 = 70 ...
    capNhat();
}));
nutXoa.addEventListener("click", () => { tt.cuoc = 0; capNhat(); });

function chonBen(k) {
    if (tt.giaiDoan !== "cuoc") return;
    tt.ben = k;
    capNhat();
}
Object.keys(benEl).forEach(k => {
    benEl[k].addEventListener("click", () => chonBen(k));
    benEl[k].addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); chonBen(k); }
    });
});

// ======== Lá bài trên bàn ========
function dungMat(el, la) {
    const m = el.querySelector(".mat-truoc");
    m.className = "mat mat-truoc " + (la.s === "♥" || la.s === "♦" ? "do" : "den");
    m.innerHTML =
        '<span class="goc tren">' + la.h + "<br>" + la.s + "</span>" +
        '<span class="giua">' + la.s + "</span>" +
        '<span class="goc duoi">' + la.h + "<br>" + la.s + "</span>";
}

// la = null: lá úp, mặt trước chưa được vẽ nên không ai xem trộm được trong DOM
function taoLa(la) {
    const el = document.createElement("div");
    el.className = "la moi";
    el.innerHTML = '<div class="la-trong"><div class="mat mat-sau"></div><div class="mat mat-truoc"></div></div>';
    if (la) dungMat(el, la);
    return el;
}

function lat(el, troChamMs) {
    setTimeout(() => el.classList.add("lat"), troChamMs || 350);
}

function xoaBan() {
    [elLaNguoi, elLaCai].forEach(h => {
        h.innerHTML = "";
        for (let i = 0; i < 2; i++) {
            const khe = document.createElement("div");
            khe.className = "khe";
            h.appendChild(khe);
        }
    });
    elDiemNguoi.textContent = "-";
    elDiemCai.textContent = "-";
    Object.values(benEl).forEach(el => { el.querySelector(".the-kq").hidden = true; });
}

// ======== Vòng chơi ========
function chiaBai() {
    if (tt.giaiDoan !== "cuoc" || tt.cuoc <= 0 || !tt.ben || tt.cuoc > tt.soDu) return;

    tt.soDu -= tt.cuoc;              // trừ tiền cược; thắng nhận x2, hòa được hoàn lại
    luu();

    tt.bo = taoBo();
    tt.laNguoi = [tt.bo.pop(), tt.bo.pop()];   // mỗi bên 2 lá
    tt.laCai = [tt.bo.pop(), tt.bo.pop()];
    tt.daRut = false;

    elLaNguoi.innerHTML = "";
    elLaCai.innerHTML = "";
    Object.values(benEl).forEach(el => { el.querySelector(".the-kq").hidden = true; });

    // Bài của bạn: lật ngửa cho bạn xem
    tt.laNguoi.forEach((la, i) => {
        const el = taoLa(la);
        elLaNguoi.appendChild(el);
        lat(el, 400 + i * 250);
    });
    // Bài nhà cái: úp, mặt trước chưa được vẽ
    tt.laCai.forEach(() => elLaCai.appendChild(taoLa(null)));

    elDiemNguoi.textContent = tongDiem(tt.laNguoi);
    elDiemCai.textContent = "?";

    tt.giaiDoan = "chon";
    thongBaoChon();
    capNhat();
}

function thongBaoChon() {
    const ten = tt.ben === "nguoi" ? "Người chơi" : "Nhà cái";
    const bai = tt.laNguoi.map(tenLa).join(", ");
    datTin(
        "Bạn cược " + ten + ". Bài của bạn: " + bai + " (" + tongDiem(tt.laNguoi) + " điểm). " +
        (tt.daRut ? "Bạn đã rút thêm, bấm \"Mở bài\"." : "Rút thêm một lá hoặc bấm \"Mở bài\".")
    );
}

function rutThem() {
    if (tt.giaiDoan !== "chon" || tt.daRut) return;
    tt.daRut = true;
    const la = tt.bo.pop();
    tt.laNguoi.push(la);
    const el = taoLa(la);
    elLaNguoi.appendChild(el);
    lat(el, 400);
    elDiemNguoi.textContent = tongDiem(tt.laNguoi);
    thongBaoChon();
    capNhat();
}

function moBai() {
    if (tt.giaiDoan !== "chon") return;
    tt.giaiDoan = "mo";
    capNhat();

    // Lật 2 lá nhà cái: bây giờ mới vẽ mặt trước
    tt.nhaCaiRut = false;
    elLaCai.querySelectorAll(".la").forEach((el, i) => {
        dungMat(el, tt.laCai[i]);
        lat(el, 50 + i * 250);
    });
    elDiemCai.textContent = tongDiem(tt.laCai);

    setTimeout(() => {
        const diemHaiLa = tongDiem(tt.laCai);
        if (diemHaiLa <= NHA_CAI_RUT_KHI) {
            // Luật cố định của nhà cái: từ 4 điểm trở xuống thì rút thêm 1 lá
            tt.nhaCaiRut = true;
            const la = tt.bo.pop();
            tt.laCai.push(la);
            const el = taoLa(la);
            elLaCai.appendChild(el);
            lat(el, 400);
            elDiemCai.textContent = tongDiem(tt.laCai);
            datTin("Nhà cái có " + diemHaiLa + " điểm nên rút thêm một lá...");
            setTimeout(ketThuc, 1300);
        } else {
            ketThuc();
        }
    }, 1200);
}

function ketThuc() {
    const dN = tongDiem(tt.laNguoi);
    const dC = tongDiem(tt.laCai);
    elDiemNguoi.textContent = dN;
    elDiemCai.textContent = dC;

    // Gần 9 hơn thì thắng: điểm cao hơn
    const thang = dN > dC ? "nguoi" : dN < dC ? "cai" : "hoa";
    const cuoc = tt.cuoc;
    const tenBen = k => (k === "nguoi" ? "Người chơi" : "Nhà cái");

    ["nguoi", "cai"].forEach(k => {
        const the = benEl[k].querySelector(".the-kq");
        if (thang === "hoa") { the.textContent = "HÒA"; the.className = "the the-kq hoa"; the.hidden = false; }
        else if (thang === k) { the.textContent = "THẮNG"; the.className = "the the-kq thang"; the.hidden = false; }
    });

    const dem = "Người chơi " + dN + " - Nhà cái " + dC + (tt.nhaCaiRut ? " (nhà cái đã rút thêm)" : "") + ". ";
    if (thang === "hoa") {
        tt.soDu += cuoc;             // hòa: hoàn lại tiền cược
        datTin(dem + "Hòa! Bạn được hoàn lại " + dinhDang(cuoc) + " Hcoin.");
    } else if (thang === tt.ben) {
        tt.soDu += cuoc * 2;         // cược đúng bên thắng: nhân đôi
        datTin(dem + tenBen(thang) + " thắng! Bạn nhận " + dinhDang(cuoc * 2) + " Hcoin (+" + dinhDang(cuoc) + ").", "thang");
    } else {
        datTin(dem + tenBen(thang) + " thắng. Bạn mất " + dinhDang(cuoc) + " Hcoin.", "thua");
    }

    Hcoin.ghiLichSu({ game: "baccarat", ketQua: thang === "hoa" ? "hoa" : thang === tt.ben ? "thang" : "thua", loi: thang === "hoa" ? 0 : thang === tt.ben ? cuoc : -cuoc });
    cau.push({ n: dN, c: dC });
    if (cau.length > SO_LAN_CAU) cau.shift();
    veCau();

    // Giữ mức cược và bên đã chọn để chơi tiếp nhanh, nhưng không vượt số dư
    tt.cuoc = Math.min(cuoc, Math.floor(tt.soDu / MENH_GIA_NHO_NHAT) * MENH_GIA_NHO_NHAT);
    if (tt.soDu < MENH_GIA_NHO_NHAT) tt.hanNhan = Date.now() + THOI_GIAN_CHO;
    tt.giaiDoan = "cuoc";
    luu();
    capNhat();
}

nutRut.addEventListener("click", rutThem);
nutChinh.addEventListener("click", () => {
    if (tt.giaiDoan === "cuoc") {
        // Ván mới: dọn bàn ngay khi bấm chia bài
        chiaBai();
    } else if (tt.giaiDoan === "chon") {
        moBai();
    }
});

// ======== Cầu: hai đường thẳng, xanh dương = người chơi, đỏ = nhà cái ========
function them(ten, thuocTinh, noiDung) {
    const el = document.createElementNS(NS, ten);
    for (const k in thuocTinh) el.setAttribute(k, thuocTinh[k]);
    if (noiDung !== undefined) el.textContent = noiDung;
    svg.appendChild(el);
    return el;
}

function veCau() {
    svg.innerHTML = "";
    const W = 400, H = 520;
    const le = { trai: 44, phai: 24, tren: 30, duoi: 54 };
    const rong = W - le.trai - le.phai;
    const cao = H - le.tren - le.duoi;

    const y = v => le.tren + cao * (1 - v / 9);
    const x = i => le.trai + rong * i / (SO_LAN_CAU - 1);

    // Lưới ngang + nhãn trục Y (điểm 0 đến 9)
    [0, 3, 6, 9].forEach(v => {
        them("line", {
            x1: le.trai, x2: W - le.phai, y1: y(v), y2: y(v),
            stroke: "rgba(246,241,228,0.12)", "stroke-width": 1
        });
        them("text", { x: le.trai - 10, y: y(v) + 5, "text-anchor": "end", "font-size": 15 }, v);
    });

    for (let i = 0; i < SO_LAN_CAU; i++) {
        them("text", { x: x(i), y: H - 12, "text-anchor": "middle", "font-size": 14 }, i + 1);
    }

    if (cau.length === 0) {
        them("text", { x: W / 2, y: H / 2, "text-anchor": "middle", "font-size": 17 }, "Chưa có ván nào");
        return;
    }

    const batDau = SO_LAN_CAU - cau.length;
    const ve = (khoa, mau, lop, lechNhan) => {
        them("polyline", {
            points: cau.map((d, i) => x(batDau + i) + "," + y(d[khoa])).join(" "),
            fill: "none", stroke: mau, "stroke-width": 3,
            "stroke-linejoin": "round", "stroke-linecap": "round"
        });
        cau.forEach((d, i) => {
            const cx = x(batDau + i), cy = y(d[khoa]);
            them("circle", { cx, cy, r: 7, fill: mau, stroke: "#163a26", "stroke-width": 3 });
            them("text", {
                x: cx, y: cy + lechNhan, "text-anchor": "middle", "font-size": 14, class: lop
            }, d[khoa]);
        });
    };

    ve("c", "#ff5a4d", "nhan-cai", 24);      // nhà cái: đỏ, nhãn nằm dưới điểm
    ve("n", "#4aa3ff", "nhan-nguoi", -14);   // người chơi: xanh dương, nhãn nằm trên điểm
}

// ======== Khởi động ========
// Số dư đổi ở tab khác (hoặc quay lại từ trang khác) thì cập nhật ngay
Hcoin.khiDoi(tk => {
    tt.soDu = tk.soDu;
    tt.hanNhan = tk.hanNhan;
    if (tt.giaiDoan === "cuoc" && tt.cuoc > tt.soDu) tt.cuoc = 0;
    capNhat();
});
tai();
xoaBan();
veCau();
datTin(tt.soDu < MENH_GIA_NHO_NHAT ? "" : "Bấm vào Người chơi hoặc Nhà cái để chọn bên cược, chọn mức cược rồi bấm Chia bài");
capNhat();
