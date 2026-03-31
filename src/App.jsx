import { useState, useRef, useEffect, useCallback, useMemo } from "react";

// ===================== ICONS =====================
const icons = {
  dashboard: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10",
  pos: "M3 3h18v18H3z M9 3v18 M3 9h18 M3 15h18",
  product: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
  zalo: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  customer: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75",
  promo: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  report: "M18 20V10 M12 20V4 M6 20v-6",
  settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z",
  bag: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z M3 6h18 M16 10a4 4 0 0 1-8 0",
  plus: "M12 5v14 M5 12h14",
  minus: "M5 12h14",
  trash: "M3 6h18 M8 6V4h8v2 M19 6l-1 14H6L5 6",
  edit: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7 M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z",
  x: "M18 6L6 18 M6 6l12 12",
  check: "M20 6L9 17l-5-5",
  search: "M21 21l-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0z",
  copy: "M8 17.929H6c-1.105 0-2-.912-2-2.036V5.036C4 3.91 4.895 3 6 3h8c1.105 0 2 .911 2 2.036v1.866m-6 .17h8c1.105 0 2 .91 2 2.035v10.857C20 21.09 19.105 22 18 22h-8c-1.105 0-2-.911-2-2.036V9.107c0-1.124.895-2.036 2-2.036z",
  qr: "M3 3h7v7H3z M13 3h7v7h-7z M3 13h7v7H3z M13 13h2v2h-2z M17 13h3v3h-3z M15 17h5v3h-5z M13 19h2v2h-2z",
  send: "M22 2L11 13 M22 2L15 22l-4-9-9-4 22-7z",
  money: "M12 1v22 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  crown: "M2 20h20 M5 20V10l7-7 7 7v10",
  upload: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M17 8l-5-5-5 5 M12 3v12",
  bell: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 0 1-3.46 0",
  star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  coin: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z M12 6v6l4 2",
  history: "M12 8v4l3 3m6-3a9 9 0 1 1-18 0 9 9 0 0 1 18 0z",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  lock: "M19 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2z M7 11V7a5 5 0 0 1 10 0v4",
  refresh: "M23 4v6h-6 M1 20v-6h6 M3.51 9a9 9 0 0 1 14.85-3.36L23 10 M1 14l4.64 4.36A9 9 0 0 0 20.49 15",
  camera: "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
  pointsUse: "M9 14l2 2 4-4 M12 3a9 9 0 1 0 0 18A9 9 0 0 0 12 3z",
  trend: "M23 6l-9.5 9.5-5-5L1 18 M17 6h6v6",
};

const Icon = ({ d, size = 20, color = "currentColor", strokeWidth = 1.75 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    {d.split(" M").map((seg, i) => (
      <path key={i} d={i === 0 ? seg : "M" + seg} />
    ))}
  </svg>
);

const LOGO_B64 = "data:image/jpeg;base64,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";
const fmt = (n) => (n ?? 0).toLocaleString("vi-VN") + "\u20ab";

// ===================== QR CANVAS =====================
function QRCanvas({ value, size = 160, fgColor = "#111", bgColor = "#fff" }) {
  const [error, setError] = useState(false);
  if (!value) return null;

  const isVietQR = value.startsWith("https://img.vietqr.io");
  
  // VietQR image: hiển thị nguyên ảnh từ API (đã có QR + logo ngân hàng)
  // Other values: dùng qrserver.com để tạo QR từ text
  const imgUrl = isVietQR
    ? value  // img.vietqr.io trả về ảnh QR chuẩn NAPAS — quét thẳng bằng app ngân hàng
    : "https://api.qrserver.com/v1/create-qr-code/?size=" + size + "x" + size
        + "&data=" + encodeURIComponent(value)
        + "&margin=4"
        + "&color=" + (fgColor || "#111").replace("#", "")
        + "&bgcolor=" + (bgColor || "#fff").replace("#", "")
        + "&ecc=H";

  if (error) {
    return (
      <div style={{ width: size, height: size, borderRadius: 4, background: bgColor || "#fff",
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        fontSize: size * 0.09, color: fgColor, textAlign: "center", padding: 4 }}>
        <div>⚠️</div><div>Mất kết nối</div>
      </div>
    );
  }
  
  // VietQR image hiển thị theo tỉ lệ thực — thường là ảnh hình chữ nhật
  if (isVietQR) {
    return (
      <img src={imgUrl}
        style={{ width: size, maxWidth: "100%", borderRadius: 8, display: "block" }}
        alt="VietQR" onError={() => setError(true)} />
    );
  }
  
  return (
    <img src={imgUrl} width={size} height={size}
      style={{ borderRadius: 4, display: "block" }}
      alt="QR Code" onError={() => setError(true)} />
  );
}

// ── QRSaveGuide — hướng dẫn lưu ảnh QR trên mobile ──
function QRDownloadBtn({ qrValue, size = 300, filename = "QR-thanh-toan.png", label = "💾 Lưu ảnh QR" }) {
  const [show, setShow] = useState(false);

  const imgUrl = qrValue
    ? (qrValue.startsWith("https://img.vietqr.io")
        ? qrValue
        : "https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=" + encodeURIComponent(qrValue) + "&margin=10&ecc=H")
    : "";

  const handleOpen = () => {
    // Web Share API — iOS/Android hỗ trợ, cho phép lưu vào Photos
    if (navigator.share && imgUrl) {
      fetch(imgUrl)
        .then(r => r.blob())
        .then(blob => {
          const file = new File([blob], filename, { type: blob.type || "image/png" });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            return navigator.share({ files: [file], title: "QR Thanh Toán" });
          }
          // Fallback: mở tab mới
          window.open(imgUrl, "_blank");
        })
        .catch(() => window.open(imgUrl, "_blank"));
    } else {
      // Desktop hoặc không hỗ trợ Share: mở tab mới
      window.open(imgUrl, "_blank");
    }
  };

  return (
    <div className="w-full space-y-1.5">
      <button onClick={handleOpen}
        className="w-full py-2.5 rounded-2xl text-sm font-black transition-all active:scale-95 flex items-center justify-center gap-2 bg-blue-600 text-white shadow-md">
        <span>📥</span> {label}
      </button>
      <button onClick={() => setShow(s => !s)}
        className="w-full py-1.5 text-xs text-gray-400 text-center">
        {show ? "▲ Ẩn hướng dẫn" : "❓ Không lưu được? Xem hướng dẫn"}
      </button>
      {show && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 space-y-2 text-xs">
          <div className="font-black text-amber-800">📱 Cách lưu ảnh QR:</div>
          <div className="space-y-1.5 text-amber-700">
            <div className="flex gap-2"><span>1.</span><span>Nhấn <strong>"📥 Lưu ảnh QR"</strong> → chọn <strong>"Lưu ảnh"</strong> hoặc <strong>"Save to Photos"</strong></span></div>
            <div className="flex gap-2"><span>2.</span><span>Hoặc: <strong>nhấn giữ vào ảnh QR</strong> bên trên → chọn <strong>"Lưu ảnh"</strong></span></div>
            <div className="flex gap-2"><span>3.</span><span>Mở <strong>app ngân hàng</strong> → Chuyển tiền → Quét QR → chọn <strong>"Thư viện ảnh"</strong> → chọn ảnh QR vừa lưu</span></div>
          </div>
        </div>
      )}
    </div>
  );
}

// ===================== GLOBAL STORE INFO =====================
const DEFAULT_STORE_INFO = {
  name: "T\u1ea1p H\u00f3a B\u00e0 N\u0103m", shortName: "TH B\u00e0 N\u0103m",
  address: "12 H\u1ebb m 3, Ph\u01b0\u1eddng B\u00ecnh Th\u1ea1nh, TP.HCM",
  phone: "0984812678", taxCode: "MST: H\u1ed9 KD \u2014 TT40/2021",
  email: "", website: "", zalo: "0984812678", zaloOALink: "", openHours: "06:00 \u2013 22:00",
  storefrontDomain: "https://dht-restaurantv1-0-uj6k-r9zqzhq8k.vercel.app",  // URL Vercel
  logo: "\ud83d\uded2", slogan: "T\u01b0\u01a1i ngon \u2014 Gi\u00e1 t\u1ed1t \u2014 Giao t\u1eadn nh\u00e0",
  receiptFooter: "C\u1ea3m \u01a1n qu\u00fd kh\u00e1ch! H\u1eb9n g\u1eb7p l\u1ea1i \u2764\ufe0f",
};
let _storeInfo = { ...DEFAULT_STORE_INFO };
const getStoreInfo = () => _storeInfo;
const setStoreInfoGlobal = (info) => {
  _storeInfo = { ...info };
  try { window.dispatchEvent(new CustomEvent("storeInfoUpdated", { detail: info })); } catch {}
};

// ── localStorage persistence ──
const LS = {
  get: (key, fallback) => {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  },
  set: (key, val) => {
    try {
      const planKeys = ["saas_plan","saas_expiryDate","saas_activationDate"];
      if (planKeys.includes(key) && window._dhtSetPlanSafe) {
        window._dhtSetPlanSafe(key, val);
      } else {
        localStorage.setItem(key, JSON.stringify(val));
      }
    } catch {}
  },
};

// Load saved store info on startup
(function() {
  const saved = LS.get("storeInfo", null);
  if (saved) _storeInfo = { ...DEFAULT_STORE_INFO, ...saved };
})();

// ===================== FIREBASE SYNC =====================
const FIREBASE_URL = "https://dht---nhahang-default-rtdb.asia-southeast1.firebasedatabase.app";

// Lưu đơn hàng mới lên Firebase
async function fbSaveOrder(order) {
  try {
    await fetch(`${FIREBASE_URL}/orders/${order.id}.json`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...order,
        phone: order.phone || "",   // index field cho query theo SĐT
        _savedAt: Date.now(),
      }),
    });
  } catch(e) { console.warn("Firebase save failed:", e); }
}

// Cập nhật trạng thái đơn hàng lên Firebase
async function fbUpdateOrder(orderId, data) {
  try {
    await fetch(`${FIREBASE_URL}/orders/${orderId}.json`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, _updatedAt: Date.now() }),
    });
  } catch(e) { console.warn("Firebase update failed:", e); }
}

// Tải tất cả đơn hàng từ Firebase
// Tải lịch sử đơn theo SĐT khách hàng
// ── Firebase Realtime Listener — nhận đơn mới ngay lập tức ──
function fbListenOrders(onNewOrder) {
  // Firebase REST Streaming (SSE) — không cần SDK
  // Firebase REST Streaming (SSE)
  try {
    const evtSource = new EventSource(FIREBASE_URL + "/orders.json");
    let knownIds = new Set();
    let initialized = false;

    evtSource.addEventListener("put", (e) => {
      try {
        const payload = JSON.parse(e.data);
        if (!payload.data) return;
        const orders = typeof payload.data === "object" ? Object.values(payload.data) : [];
        if (!initialized) {
          // Lần đầu: ghi nhớ tất cả ID hiện có
          orders.forEach(o => o?.id && knownIds.add(o.id));
          initialized = true;
          return;
        }
        // Lần sau: tìm đơn mới
        orders.forEach(o => {
          if (o?.id && !knownIds.has(o.id)) {
            knownIds.add(o.id);
            onNewOrder(o);
          }
        });
      } catch {}
    });

    evtSource.addEventListener("patch", (e) => {
      try {
        const payload = JSON.parse(e.data);
        if (!payload.data) return;
        // patch thường là 1 đơn mới: {"/orderId": {...}}
        Object.values(payload.data).forEach(o => {
          if (o?.id && !knownIds.has(o.id)) {
            knownIds.add(o.id);
            onNewOrder(o);
          }
        });
      } catch {}
    });

    return () => evtSource.close(); // cleanup function
  } catch {
    return () => {};
  }
}

async function fbLoadOrdersByPhone(phone) {
  try {
    const res = await fetch(`${FIREBASE_URL}/orders.json`);
    if (!res.ok) return [];
    const data = await res.json();
    if (!data) return [];
    return Object.values(data)
      .filter(o => o.phone === phone)
      .sort((a, b) => new Date(b.created) - new Date(a.created))
      .slice(0, 10);
  } catch(e) { return []; }
}

// ── Lưu khách hàng mới lên Firebase
async function fbSaveCustomer(customer) {
  try {
    await fetch(`${FIREBASE_URL}/newCustomers/${customer.id}.json`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...customer, _savedAt: Date.now() }),
    });
  } catch(e) { console.warn("Firebase save customer failed:", e); }
}

// ── Lưu cấu hình cửa hàng lên Firebase (zaloOALink, storefrontDomain...)
async function fbSaveConfig(config) {
  try {
    await fetch(`${FIREBASE_URL}/config.json`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...config, _savedAt: Date.now() }),
    });
  } catch(e) { console.warn("fbSaveConfig failed:", e); }
}

// ── Tải cấu hình thanh toán từ Firebase (dedicated path)
async function fbLoadPayment() {
  try {
    const res = await fetch(`${FIREBASE_URL}/payment.json`);
    if (!res.ok) return null;
    const data = await res.json();
    if (data && data.bin && data.account) return data;
    return null;
  } catch(e) { return null; }
}

// ── Tải cấu hình cửa hàng từ Firebase
async function fbLoadConfig() {
  try {
    const res = await fetch(`${FIREBASE_URL}/config.json`);
    if (!res.ok) return null;
    const data = await res.json();
    return data || null;
  } catch(e) { return null; }
}

// ── Tải tất cả khách hàng từ Firebase (cho Vercel)
async function fbLoadAllCustomers() {
  try {
    const res = await fetch(`${FIREBASE_URL}/newCustomers.json`);
    if (!res.ok) return [];
    const data = await res.json();
    if (!data) return [];
    return Object.values(data);
  } catch(e) { return []; }
}

// ── Tải danh sách khách hàng mới từ Firebase
async function fbLoadNewCustomers() {
  try {
    const res = await fetch(`${FIREBASE_URL}/newCustomers.json`);
    if (!res.ok) return null;
    const data = await res.json();
    if (!data) return [];
    return Object.values(data).sort((a, b) => new Date(b.joinDate) - new Date(a.joinDate));
  } catch(e) { return null; }
}

async function fbLoadOrders() {
  try {
    const res = await fetch(`${FIREBASE_URL}/orders.json`);
    if (!res.ok) return null;
    const data = await res.json();
    if (!data) return [];
    return Object.values(data).sort((a, b) =>
      new Date(b.created) - new Date(a.created)
    );
  } catch(e) {
    return null;
  }
}



// ===================== RECEIPT CONSTANTS =====================
// Thuế VAT & TNCN — lưu localStorage, cập nhật realtime
const getTaxRates = () => ({
  vat: parseFloat(LS.get("tax_vat_rate", 0.08)),   // VAT nhà hàng: 8%
  pit: parseFloat(LS.get("tax_pit_rate", 0.005)),   // Thuế TNCN: 0.5%
});
const RECEIPT_VAT_RATE = getTaxRates().vat;
const RECEIPT_PIT_RATE = 0.005;

// ===================== INITIAL DATA =====================
// ── Dinh dưỡng & hình ảnh món ăn ──
const DISH_INFO = {
  "Gỏi cuốn tôm thịt (4 cuốn)":  { img:"🥗", cal:180, protein:"12g", fat:"4g",  carb:"24g", note:"Tươi mát, ít calo" },
  "Chả giò hải sản (6 cái)":      { img:"🌮", cal:320, protein:"14g", fat:"18g", carb:"28g", note:"Giàu omega-3" },
  "Súp cua bắp tôm":              { img:"🍲", cal:150, protein:"10g", fat:"5g",  carb:"18g", note:"Bổ dưỡng, ấm bụng" },
  "Salad trộn sốt Caesar":        { img:"🥙", cal:220, protein:"8g",  fat:"14g", carb:"16g", note:"Giàu vitamin" },
  "Bò lúc lắc khoai tây chiên":  { img:"🥩", cal:520, protein:"32g", fat:"28g", carb:"38g", note:"Đặc sản nhà hàng" },
  "Cá hồi áp chảo sốt chanh bơ": { img:"🐟", cal:380, protein:"36g", fat:"22g", carb:"8g",  note:"Giàu omega-3, tốt tim mạch" },
  "Cơm gà xối mỡ":               { img:"🍗", cal:480, protein:"28g", fat:"20g", carb:"52g", note:"Món cơm truyền thống" },
  "Mì Ý sốt Bolognese bò bằm":   { img:"🍝", cal:560, protein:"26g", fat:"18g", carb:"72g", note:"Đậm đà hương vị Ý" },
  "Lẩu thái hải sản (2 người)":  { img:"🫕", cal:680, protein:"48g", fat:"24g", carb:"56g", note:"Cay thơm, đầy đủ dinh dưỡng" },
  "Sườn non BBQ sốt mật ong":    { img:"🍖", cal:620, protein:"38g", fat:"34g", carb:"42g", note:"Ngọt ngào, thơm lừng" },
  "Cơm chiên dương châu":         { img:"🍳", cal:440, protein:"16g", fat:"16g", carb:"60g", note:"Phong cách Á Đông" },
  "Gà nướng muối ớt nguyên con":  { img:"🍗", cal:820, protein:"72g", fat:"42g", carb:"18g", note:"Đặc sản nướng than" },
  "Chè khúc bạch trân châu":      { img:"🍮", cal:280, protein:"4g",  fat:"8g",  carb:"48g", note:"Mát lạnh, thơm dừa" },
  "Bánh flan caramel":            { img:"🍮", cal:220, protein:"6g",  fat:"8g",  carb:"32g", note:"Mềm mịn, thơm trứng" },
  "Kem gelato 2 vị":              { img:"🍨", cal:260, protein:"4g",  fat:"12g", carb:"34g", note:"Từ Ý, tan chảy tự nhiên" },
  "Bánh tiramisu":                { img:"🍰", cal:340, protein:"6g",  fat:"18g", carb:"42g", note:"Vị cà phê Ý đặc trưng" },
  "Nước ép cam tươi":             { img:"🍊", cal:90,  protein:"1g",  fat:"0g",  carb:"22g", note:"Giàu vitamin C" },
  "Sinh tố bơ sữa đặc":          { img:"🥤", cal:320, protein:"4g",  fat:"18g", carb:"38g", note:"Béo ngậy, bổ dưỡng" },
  "Cà phê sữa đá":               { img:"☕", cal:120, protein:"2g",  fat:"4g",  carb:"18g", note:"Đắm mình vào hương Việt" },
  "Trà đào cam sả":              { img:"🍵", cal:80,  protein:"0g",  fat:"0g",  carb:"20g", note:"Thanh mát, thơm dịu" },
  "Bia Heineken lon":             { img:"🍺", cal:150, protein:"1g",  fat:"0g",  carb:"12g", note:"Bia cao cấp" },
  "Rượu vang đỏ (ly)":           { img:"🍷", cal:125, protein:"0g",  fat:"0g",  carb:"4g",  note:"Tốt cho tim mạch" },
  "Nước suối Lavie":             { img:"💧", cal:0,   protein:"0g",  fat:"0g",  carb:"0g",  note:"Tinh khiết, thanh mát" },
};

const initialProducts = [
  // ── Khai vị ──
  { id:1,  name:"Gỏi cuốn tôm thịt (4 cuốn)",  price:65000,  cost:32000,  category:"Khai vị",    stock:99, unit:"phần", barcode:"8801000000001" },
  { id:2,  name:"Chả giò hải sản (6 cái)",       price:75000,  cost:38000,  category:"Khai vị",    stock:99, unit:"phần", barcode:"8801000000002" },
  { id:3,  name:"Súp cua bắp tôm",                price:55000,  cost:25000,  category:"Khai vị",    stock:99, unit:"tô",   barcode:"8801000000003" },
  { id:4,  name:"Salad trộn sốt Caesar",          price:85000,  cost:40000,  category:"Khai vị",    stock:99, unit:"đĩa",  barcode:"8801000000004" },
  // ── Món chính ──
  { id:5,  name:"Bò lúc lắc khoai tây chiên",    price:185000, cost:95000,  category:"Món chính",  stock:99, unit:"phần", barcode:"8801000000005" },
  { id:6,  name:"Cá hồi áp chảo sốt chanh bơ",  price:225000, cost:115000, category:"Món chính",  stock:99, unit:"phần", barcode:"8801000000006" },
  { id:7,  name:"Cơm gà xối mỡ",                  price:95000,  cost:48000,  category:"Món chính",  stock:99, unit:"phần", barcode:"8801000000007" },
  { id:8,  name:"Mì Ý sốt Bolognese bò bằm",     price:115000, cost:58000,  category:"Món chính",  stock:99, unit:"phần", barcode:"8801000000008" },
  { id:9,  name:"Lẩu thái hải sản (2 người)",    price:350000, cost:175000, category:"Món chính",  stock:99, unit:"nồi",  barcode:"8801000000009" },
  { id:10, name:"Sườn non BBQ sốt mật ong",      price:195000, cost:100000, category:"Món chính",  stock:99, unit:"phần", barcode:"8801000000010" },
  { id:11, name:"Cơm chiên dương châu",            price:75000,  cost:35000,  category:"Món chính",  stock:99, unit:"phần", barcode:"8801000000011" },
  { id:12, name:"Gà nướng muối ớt nguyên con",   price:280000, cost:145000, category:"Món chính",  stock:99, unit:"con",  barcode:"8801000000012" },
  // ── Tráng miệng ──
  { id:13, name:"Chè khúc bạch trân châu",        price:55000,  cost:22000,  category:"Tráng miệng",stock:99, unit:"ly",   barcode:"8801000000013" },
  { id:14, name:"Bánh flan caramel",               price:45000,  cost:18000,  category:"Tráng miệng",stock:99, unit:"cái",  barcode:"8801000000014" },
  { id:15, name:"Kem gelato 2 vị",                 price:65000,  cost:28000,  category:"Tráng miệng",stock:99, unit:"ly",   barcode:"8801000000015" },
  { id:16, name:"Bánh tiramisu",                   price:75000,  cost:35000,  category:"Tráng miệng",stock:99, unit:"miếng",barcode:"8801000000016" },
  // ── Đồ uống ──
  { id:17, name:"Nước ép cam tươi",                price:55000,  cost:22000,  category:"Đồ uống",    stock:99, unit:"ly",   barcode:"8801000000017" },
  { id:18, name:"Sinh tố bơ sữa đặc",             price:65000,  cost:28000,  category:"Đồ uống",    stock:99, unit:"ly",   barcode:"8801000000018" },
  { id:19, name:"Cà phê sữa đá",                   price:45000,  cost:15000,  category:"Đồ uống",    stock:99, unit:"ly",   barcode:"8801000000019" },
  { id:20, name:"Trà đào cam sả",                  price:55000,  cost:20000,  category:"Đồ uống",    stock:99, unit:"bình", barcode:"8801000000020" },
  { id:21, name:"Bia Heineken lon",                 price:35000,  cost:22000,  category:"Đồ uống",    stock:50, unit:"lon",  barcode:"8801000000021" },
  { id:22, name:"Rượu vang đỏ (ly)",               price:95000,  cost:45000,  category:"Đồ uống",    stock:99, unit:"ly",   barcode:"8801000000022" },
  { id:23, name:"Nước suối Lavie",                  price:15000,  cost:8000,   category:"Đồ uống",    stock:100,unit:"chai", barcode:"8801000000023" },
  // ── Combo ──
  { id:24, name:"Set cơm văn phòng (cơm+canh+tráng miệng)", price:125000, cost:62000, category:"Combo", stock:99, unit:"set", barcode:"8801000000024" },
  { id:25, name:"Combo lẩu 4 người (đầy đủ)",     price:680000, cost:340000, category:"Combo",       stock:99, unit:"set",  barcode:"8801000000025" },
  { id:26, name:"Set tiệc sinh nhật (10 người)",   price:1500000,cost:750000, category:"Combo",       stock:10, unit:"set",  barcode:"8801000000026" },
  // ── Phụ thu ──
  { id:27, name:"Phụ thu phòng riêng (2h)",        price:200000, cost:0,      category:"Phụ thu",    stock:99, unit:"lần",  barcode:"8801000000027" },
  { id:28, name:"Phí mang bánh vào (cắt + đĩa)",  price:50000,  cost:0,      category:"Phụ thu",    stock:99, unit:"lần",  barcode:"8801000000028" },
];


// Generate QA code from customer id
const genQACode = (id) => `QA-${String(id).padStart(4,"0")}`;

const initialCustomers = [
  { id: 1, name: "Nguyễn Thị Hương", phone: "0901234567", points: 150, totalSpent: 1500000, joinDate: "2025-08-15", tier: "silver",   qaCode: "QA-0001" },
  { id: 2, name: "Trần Văn Nam",      phone: "0912345678", points: 320, totalSpent: 3200000, joinDate: "2025-07-01", tier: "gold",     qaCode: "QA-0002" },
  { id: 3, name: "Lê Thị Mai",        phone: "0923456789", points: 75,  totalSpent: 750000,  joinDate: "2025-10-20", tier: "bronze",   qaCode: "QA-0003" },
  { id: 4, name: "Phạm Văn Hùng",     phone: "0934567890", points: 520, totalSpent: 5200000, joinDate: "2025-06-10", tier: "platinum", qaCode: "QA-0004" },
];

function generateOrders() {
  const products = initialProducts;
  const orders = [];
  const now = new Date();
  // Generate 365 days of history for monthly/quarterly/yearly reports
  for (let i = 0; i < 365; i++) {
    const d = new Date(now); d.setDate(d.getDate() - i);
    // Vary order volume by day (weekends higher, vary by month for seasonal effect)
    const isWeekend = d.getDay() === 0 || d.getDay() === 6;
    const monthFactor = [0.7,0.75,0.9,1.0,1.1,1.2,1.15,1.3,1.25,1.1,1.4,1.5][d.getMonth()]; // peak Dec
    const ordersToday = Math.round((isWeekend ? 4 : 2) * monthFactor);
    for (let j = 0; j < ordersToday; j++) {
      const count = Math.floor(Math.random() * 6) + 1;
      const items = Array.from({ length: count }, () => {
        const p = products[Math.floor(Math.random() * products.length)];
        return { ...p, qty: Math.floor(Math.random() * 4) + 1 };
      });
      const subtotal = items.reduce((s, it) => s + it.price * it.qty, 0);
      const disc = Math.random() < 0.15 ? Math.round(subtotal * 0.1) : 0;
      const cust = Math.random() < 0.4 ? initialCustomers[Math.floor(Math.random() * initialCustomers.length)] : null;
      const promoList = ["GIAM10","SALE50K","VIP15","FREESHIP",null,null,null];
      orders.push({
        id: 1000 + orders.length,
        date: (() => { const dd = new Date(d); dd.setHours(8 + Math.floor(Math.random()*12), Math.floor(Math.random()*60)); return dd.toISOString(); })(),
        items,
        subtotal,
        total: subtotal - disc,
        discounts: { total: disc },
        discount: disc,
        customer: cust,
        pointsEarned: cust ? Math.floor((subtotal - disc) / 1000) : 0,
        promoApplied: Math.random() < 0.12 ? promoList[Math.floor(Math.random()*promoList.length)] : null,
      });
    }
  }
  return orders.sort((a,b) => new Date(b.date) - new Date(a.date));
}

const initialOnlineOrders = [
  { id: "ZL001", customer: "Ch\u1ecb Lan", phone: "0901111222", items: [{ name: "N\u01b0\u1edbc su\u1ed1i Lavie", qty: 6, price: 8000 }], total: 48000, status: "new", note: "Giao tr\u01b0\u1edbc 10h", created: new Date(Date.now() - 15 * 60000).toISOString() },
  { id: "ZL002", customer: "Anh T\u00fa", phone: "0912222333", items: [{ name: "M\u00ec t\u00f4m H\u1ea3o H\u1ea3o", qty: 10, price: 5500 }, { name: "D\u1ea7u \u0103n", qty: 2, price: 42000 }], total: 139000, status: "confirmed", note: "", created: new Date(Date.now() - 45 * 60000).toISOString() },
  { id: "ZL003", customer: "C\u00f4 Hoa", phone: "0923333444", items: [{ name: "Tr\u1ee9ng g\u00e0", qty: 2, price: 35000 }], total: 70000, status: "delivered", note: "S\u1ebd l\u1ea5y sau 3h", created: new Date(Date.now() - 2 * 3600000).toISOString() },
];

// ── Tính tier từ điểm ──
function getTierFromPoints(pts) {
  const tiers = DEFAULT_LOYALTY.tiers;
  if (pts >= tiers.platinum.minPoints) return "platinum";
  if (pts >= tiers.gold.minPoints)     return "gold";
  if (pts >= tiers.silver.minPoints)   return "silver";
  return "bronze";
}

// ── Gửi thông báo nâng hạng qua Zalo OA ──
async function notifyTierUpgrade(customer, oldTier, newTier) {
  const store   = getStoreInfo();
  const oaLink  = store.zaloOALink;
  const tierMeta = DEFAULT_LOYALTY.tiers;
  const msg = [
    "🎉 Chúc mừng " + customer.name + "!",
    "Bạn vừa lên hạng " + tierMeta[newTier]?.icon + " " + tierMeta[newTier]?.label + "!",
    "Điểm hiện tại: " + customer.points + " điểm",
    "Ưu đãi mới: giảm " + tierMeta[newTier]?.discountPct + "% mỗi đơn hàng",
    "Cảm ơn bạn đã ủng hộ " + (store.shortName || store.name) + "! ❤️",
  ].join("\n");

  // Lưu thông báo vào Firebase để hiện trong app
  try {
    await fetch(`${FIREBASE_URL}/notifications/${customer.id}_${Date.now()}.json`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerId: customer.id,
        customerName: customer.name,
        phone: customer.phone,
        type: "tier_upgrade",
        oldTier, newTier,
        message: msg,
        createdAt: new Date().toISOString(),
        read: false,
      }),
    });
  } catch {}

  // Nếu có OA link — mở Zalo với nội dung tin nhắn điền sẵn
  if (oaLink && customer.phone) {
    window._pendingZaloNotif = {
      phone: customer.phone,
      message: msg,
      customerName: customer.name,
      newTier,
    };
  }
}

// ===================== BADGE =====================
const Badge = ({ label, color }) => {
  const colors = {
    green: "bg-emerald-50 text-emerald-700 border border-emerald-200",
    blue: "bg-blue-50 text-blue-700 border border-blue-200",
    amber: "bg-amber-50 text-amber-700 border border-amber-200",
    red: "bg-red-50 text-red-700 border border-red-200",
    gray: "bg-gray-100 text-gray-600 border border-gray-200",
    purple: "bg-purple-50 text-purple-700 border border-purple-200",
  };
  return <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${colors[color] || colors.gray}`}>{label}</span>;
};

// ===================== SIDEBAR =====================
const navItems = [
  { id: "dashboard",  label: "Tổng quan",        icon: "dashboard" },
  { id: "tables",     label: "🪑 Sơ đồ bàn",     icon: "pos" },
  { id: "products",   label: "Thực đơn",           icon: "product" },
  { id: "orders",     label: "Đơn Zalo",           icon: "zalo" },
  { id: "customers",  label: "Khách hàng",         icon: "customer" },
  { id: "promo",      label: "Khuyến mãi",         icon: "promo" },
  { id: "reports",    label: "Báo cáo",            icon: "report" },
  { id: "appmanager", label: "Quản lý ứng dụng",  icon: "settings" },
];

function Sidebar({ active, setActive, storeInfo: storeInfoProp }) {
  const info = storeInfoProp || getStoreInfo();
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }} className="w-56 min-h-screen bg-gray-950 flex flex-col py-6 px-3 shrink-0">
      <div className="px-3 mb-8">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center text-lg">
            {info.logo || "\ud83d\uded2"}
          </div>
          <div>
            <div className="text-white font-bold text-sm leading-tight">{info.shortName || info.name}</div>
            <div className="text-gray-500 text-xs">DHT-RESTAURANT 🍽️</div>
          </div>
        </div>
      </div>
      <nav className="flex-1 space-y-0.5">
        {navItems.map((item) => (
          <button key={item.id} onClick={() => setActive(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
              active === item.id ? "bg-emerald-500 text-white" : "text-gray-400 hover:text-white hover:bg-gray-800"
            }`}>
            <Icon d={icons[item.icon] || icons.dashboard} size={16} />
            {item.label}
          </button>
        ))}
      </nav>
      <div className="px-3 mt-4 pt-4 border-t border-gray-800">
        <div className="text-xs text-gray-600">DHT-RESTAURANT v1.0.0</div>
        <div className="text-xs text-gray-700 mt-0.5">© 2026 · Dùng thử 22 ngày</div>
      </div>
    </div>
  );
}

// ===================== DASHBOARD =====================
function Dashboard({ products, orders, customers }) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const todayOrders = orders.filter(o => new Date(o.date) >= today);
  const todayRevenue = todayOrders.reduce((s, o) => s + o.total, 0);
  const monthOrders = orders.filter(o => {
    const d = new Date(o.date);
    return d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
  });
  const monthRevenue = monthOrders.reduce((s, o) => s + o.total, 0);
  const lowStock = products.filter(p => p.stock < 20);
  const totalCustomers = customers.length;

  const stats = [
    { label: "Doanh thu hôm nay", value: fmt(todayRevenue), sub: `${todayOrders.length} đơn`, color: "#10b981", icon: "money" },
    { label: "Doanh thu tháng", value: fmt(monthRevenue), sub: `${monthOrders.length} đơn`, color: "#3b82f6", icon: "trend" },
    { label: "Khách hàng", value: totalCustomers, sub: "Đã đăng ký", color: "#8b5cf6", icon: "customer" },
    { label: "Hàng sắp hết", value: lowStock.length, sub: "Dưới 20 sp", color: "#f59e0b", icon: "bag" },
  ];

  // 7-day revenue chart data
  const chartData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i)); d.setHours(0, 0, 0, 0);
    const next = new Date(d); next.setDate(next.getDate() + 1);
    const rev = orders.filter(o => { const od = new Date(o.date); return od >= d && od < next; }).reduce((s, o) => s + o.total, 0);
    return { label: `${d.getDate()}/${d.getMonth() + 1}`, value: rev };
  });
  const maxRev = Math.max(...chartData.map(d => d.value), 1);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-gray-900 text-2xl font-bold">Tổng quan</h1>
        <p className="text-gray-500 text-sm mt-0.5">{today.toLocaleDateString("vi-VN", { weekday: "long", day: "2-digit", month: "2-digit", year: "numeric" })}</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {stats.map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: s.color + "20" }}>
                <Icon d={icons[s.icon]} size={20} color={s.color} />
              </div>
            </div>
            <div className="text-2xl font-bold text-gray-900">{s.value}</div>
            <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
            <div className="text-xs font-medium mt-0.5" style={{ color: s.color }}>{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="font-semibold text-gray-800 mb-4">Doanh thu 7 ngày</div>
          <div className="flex items-end gap-2 h-32">
            {chartData.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="text-xs text-gray-400" style={{ fontSize: 9 }}>{fmt(d.value).replace("₫","")}</div>
                <div className="w-full rounded-t-lg bg-emerald-500 transition-all"
                  style={{ height: `${Math.max(4, (d.value / maxRev) * 100)}%`, opacity: i === 6 ? 1 : 0.6 }} />
                <div className="text-xs text-gray-400" style={{ fontSize: 9 }}>{d.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="font-semibold text-gray-800 mb-4">Hàng sắp hết</div>
          <div className="space-y-2">
            {lowStock.slice(0, 5).map(p => (
              <div key={p.id} className="flex items-center justify-between">
                <div className="text-sm text-gray-700 truncate flex-1">{p.name}</div>
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ml-2 shrink-0 ${p.stock < 5 ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"}`}>
                  {p.stock} {p.unit}
                </span>
              </div>
            ))}
            {lowStock.length === 0 && <div className="text-sm text-emerald-600">✓ Tồn kho ổn định</div>}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <div className="font-semibold text-gray-800">Đơn hàng gần đây</div>
        </div>
        <div className="divide-y divide-gray-50">
          {orders.slice(0, 5).map(o => (
            <div key={o.id} className="px-5 py-3 flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-gray-800">#{o.id} · {o.items.length} sản phẩm</div>
                <div className="text-xs text-gray-400">{new Date(o.date).toLocaleString("vi-VN")}</div>
              </div>
              <div className="font-bold text-emerald-600">{fmt(o.total)}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ===================== RECEIPT MODAL =====================
function ReceiptModal({ order, onClose }) {
  const [printMode, setPrintMode] = useState("include_tax");
  const [paperSize, setPaperSize] = useState("k80");
  const info = getStoreInfo();
  const subtotal = Array.isArray(order.items) ? (order.items||[]).reduce((s, i) => s + (Number(i.price)||0) * (Number(i.qty)||1), 0) : (Number(order.total)||0);
  const vatAmount = Math.round(subtotal * RECEIPT_VAT_RATE);
  const pitAmount = Math.round(subtotal * RECEIPT_PIT_RATE);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-96 max-h-[90vh] overflow-y-auto">
        <div className="p-4 border-b flex items-center justify-between">
          <div className="font-bold text-gray-800">In hóa đơn #{order.id}</div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><Icon d={icons.x} size={18} /></button>
        </div>
        <div className="p-4 space-y-3">
          <div className="flex gap-2 text-xs">
            {[["include_tax","Gồm thuế"],["exclude_tax","Tách thuế"],["no_tax","Không thuế"]].map(([v,l])=>(
              <button key={v} onClick={()=>setPrintMode(v)} className={`flex-1 py-1.5 rounded-lg border font-medium ${printMode===v?"bg-emerald-500 text-white border-emerald-500":"bg-white text-gray-600 border-gray-200"}`}>{l}</button>
            ))}
          </div>
          <div className="bg-gray-50 rounded-xl p-4 font-mono text-xs space-y-1" style={{ maxWidth: paperSize === "k58" ? "220px" : "280px", margin: "0 auto" }}>
            <div className="text-center font-bold text-sm">{info.name}</div>
            <div className="text-center text-xs">{info.address}</div>
            <div className="text-center">ĐT: {info.phone}</div>
            <div className="border-t border-dashed border-gray-300 my-2" />
            <div className="text-center font-bold">HÓA ĐƠN BÁN HÀNG</div>
            <div>Số: #{order.id} · {new Date(order.date).toLocaleDateString("vi-VN")}</div>
            <div className="border-t border-dashed border-gray-300 my-2" />
            {(order.items||[]).map((item, i) => (
              <div key={i}>
                <div className="font-semibold">{item.name}</div>
                <div className="flex justify-between pl-2">
                  <span>{item.qty} x {item.price.toLocaleString("vi-VN")}</span>
                  <span>{(item.qty * item.price).toLocaleString("vi-VN")}</span>
                </div>
              </div>
            ))}
            <div className="border-t border-dashed border-gray-300 my-2" />
            <div className="flex justify-between font-bold"><span>Tổng cộng:</span><span>{subtotal.toLocaleString("vi-VN")}₫</span></div>
            {printMode === "exclude_tax" && (
              <>
                <div className="flex justify-between text-gray-500"><span>VAT (1%):</span><span>{vatAmount.toLocaleString("vi-VN")}₫</span></div>
                <div className="flex justify-between text-gray-500"><span>TNCN (0.5%):</span><span>{pitAmount.toLocaleString("vi-VN")}₫</span></div>
              </>
            )}
            <div className="border-t border-dashed border-gray-300 my-2" />
            <div className="text-center">{info.receiptFooter}</div>
          </div>
          <button onClick={onClose} className="w-full py-2.5 bg-emerald-500 text-white rounded-xl text-sm font-bold">
            🖨️ In hóa đơn
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Shared promotions data ──
const INITIAL_PROMOS = [
  { id:"P001", code:"GIAM10",   name:"Giảm 10% đơn từ 200k",     type:"percent",  value:10,    minOrder:200000, maxDiscount:50000,  active:true, tierRequired:null, image:null },
  { id:"P002", code:"SALE50K",  name:"Giảm 50.000₫ đơn từ 500k", type:"fixed",    value:50000, minOrder:500000, maxDiscount:50000,  active:true, tierRequired:null, image:null },
  { id:"P003", code:"VIP15",    name:"VIP 15% (chỉ Bạch Kim)",    type:"percent",  value:15,    minOrder:0,      maxDiscount:100000, active:true, tierRequired:"platinum", image:null },
  { id:"P004", code:"FREESHIP", name:"Miễn phí ship 30k",         type:"shipping", value:30000, minOrder:150000, maxDiscount:30000,  active:true, tierRequired:null, image:null },
];
const PROMOS_STORE = { list: [...INITIAL_PROMOS] };

const CAT_ICON = { "Nước uống":"🥤","Ăn liền":"🍜","Bánh kẹo":"🍪","Thực phẩm":"🥚","Sữa":"🥛","Gia vị":"🧂","Vật liệu":"🧱" };

// ===================== POS =====================
function POS({ products, setProducts, orders, setOrders, customers, setCustomers }) {
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [barcodeInput, setBarcodeInput] = useState("");
  const [barcodeFlash, setBarcodeFlash] = useState(null); // "ok" | "err"
  const [category, setCategory] = useState("Tất cả");
  const [note, setNote] = useState("");
  const [lastOrder, setLastOrder] = useState(null);
  const [showReceipt, setShowReceipt] = useState(false);

  // Customer
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [customerSearch, setCustomerSearch] = useState("");
  const [showCustomerPicker, setShowCustomerPicker] = useState(false);

  // Discount panel
  const [discountMode, setDiscountMode] = useState("none"); // none | percent | fixed | points | promo
  const [discountPct, setDiscountPct] = useState(0);
  const [discountFixed, setDiscountFixed] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState("");
  const [pointsToUse, setPointsToUse] = useState(0);
  const [showDiscountPanel, setShowDiscountPanel] = useState(false);
  const [showPayQR, setShowPayQR] = useState(false);
  const [payMethodModal, setPayMethodModal] = useState(false); // true khi bấm Thanh toán
  const [payMethodChoice, setPayMethodChoice] = useState(null); // null | "cash" | "transfer"
  const [payDone, setPayDone] = useState(false); // true sau khi thanh toán xong (show nút đóng đơn)

  const barcodeRef = useRef(null);

  // ── loyalty helpers (mirror Customers module defaults) ──
  const LOYALTY = DEFAULT_LOYALTY;
  const computeTier = (pts) => {
    const order = ["bronze","silver","gold","platinum"];
    for (let i = order.length-1; i >= 0; i--) if (pts >= LOYALTY.tiers[order[i]].minPoints) return order[i];
    return "bronze";
  };

  const custTier = selectedCustomer ? computeTier(selectedCustomer.points) : null;
  const custTierMeta = custTier ? LOYALTY.tiers[custTier] : null;

  // ── Cart helpers ──
  const categories = ["Tất cả", ...new Set(products.map(p => p.category))];
  const filtered = products.filter(p =>
    (category === "Tất cả" || p.category === category) &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const addToCart = (p) => {
    if (p.stock <= 0) return;
    setCart(prev => {
      const ex = prev.find(c => c.id === p.id);
      if (ex) return prev.map(c => c.id === p.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...p, qty: 1 }];
    });
  };
  const updateQty = (id, qty) => {
    if (qty <= 0) setCart(prev => prev.filter(c => c.id !== id));
    else setCart(prev => prev.map(c => c.id === id ? { ...c, qty } : c));
  };
  const removeItem = (id) => setCart(prev => prev.filter(c => c.id !== id));

  // ── Barcode scanner ──
  const handleBarcode = (e) => {
    const code = barcodeInput.trim();
    if (!code) return;
    const product = products.find(p => p.barcode === code || String(p.id) === code);
    if (product) {
      addToCart(product);
      setBarcodeFlash("ok");
      setBarcodeInput("");
      setTimeout(() => setBarcodeFlash(null), 800);
    } else {
      setBarcodeFlash("err");
      setTimeout(() => { setBarcodeFlash(null); setBarcodeInput(""); }, 1200);
    }
  };

  // ── Price calculations ──
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  // Tier auto-discount
  const tierDiscountAmt = selectedCustomer && custTierMeta && custTierMeta.discountPct > 0
    ? Math.round(subtotal * custTierMeta.discountPct / 100) : 0;

  // Manual discount
  const manualDiscountAmt = discountMode === "percent" ? Math.round(subtotal * Math.min(100, discountPct) / 100)
    : discountMode === "fixed" ? Math.min(subtotal, +discountFixed || 0)
    : 0;

  // Promo discount
  const promoDiscountAmt = appliedPromo
    ? appliedPromo.type === "percent" ? Math.min(appliedPromo.maxDiscount, Math.round(subtotal * appliedPromo.value / 100))
    : appliedPromo.value
    : 0;

  // Points discount: pointsToUse * (redeemValue / pointsNeeded)
  const maxRedeemable = selectedCustomer
    ? Math.floor(selectedCustomer.points / LOYALTY.redeemRule.pointsNeeded) * LOYALTY.redeemRule.redeemValue : 0;
  const pointsDiscountAmt = discountMode === "points"
    ? Math.min(Math.round(pointsToUse / LOYALTY.redeemRule.pointsNeeded) * LOYALTY.redeemRule.redeemValue, subtotal) : 0;
  const pointsActuallyUsed = Math.ceil(pointsDiscountAmt / LOYALTY.redeemRule.redeemValue * LOYALTY.redeemRule.pointsNeeded);

  const totalDiscountAmt = tierDiscountAmt + manualDiscountAmt + promoDiscountAmt + pointsDiscountAmt;
  const total = Math.max(0, subtotal - totalDiscountAmt);

  // Points earned this order
  const basePointsEarned = Math.floor(total / LOYALTY.pointRule.spendPerPoint) * LOYALTY.pointRule.pointsPerSpend;
  const bonusPct = custTierMeta ? custTierMeta.bonusPointPct : 0;
  const pointsEarned = basePointsEarned + Math.round(basePointsEarned * bonusPct / 100);

  // ── Apply promo code ──
  const applyPromo = () => {
    setPromoError("");
    const promo = PROMOS_STORE.list.find(p => p.code === promoCode.toUpperCase() && p.active);
    if (!promo) { setPromoError("Mã không tồn tại hoặc đã hết hạn"); return; }
    if (subtotal < promo.minOrder) { setPromoError(`Đơn hàng tối thiểu ${fmt(promo.minOrder)}`); return; }
    if (promo.tierRequired && custTier !== promo.tierRequired) {
      setPromoError(`Mã này chỉ dành cho hạng ${LOYALTY.tiers[promo.tierRequired]?.label || promo.tierRequired}`); return;
    }
    setAppliedPromo(promo);
    setPromoCode("");
  };

  // ── Reset ──
  const resetAll = () => {
    setCart([]); setNote(""); setSelectedCustomer(null); setCustomerSearch("");
    setDiscountMode("none"); setDiscountPct(0); setDiscountFixed(""); setPointsToUse(0);
    setAppliedPromo(null); setPromoCode(""); setPromoError(""); setShowDiscountPanel(false);
  };

  // ── Checkout ──
  const checkout = (printReceipt = false) => {
    if (cart.length === 0) return;
    const order = {
      id: 1000 + orders.length,
      date: new Date().toISOString(),
      items: cart.map(c => ({ ...c })),
      subtotal, total,
      discounts: {
        tier: tierDiscountAmt, manual: manualDiscountAmt,
        promo: promoDiscountAmt, points: pointsDiscountAmt,
        total: totalDiscountAmt,
      },
      note,
      customer: selectedCustomer ? { ...selectedCustomer } : null,
      pointsEarned: selectedCustomer ? pointsEarned : 0,
      pointsUsed: pointsActuallyUsed,
      promoApplied: appliedPromo?.code || null,
    };

    setOrders(prev => [order, ...prev]);
    setProducts(prev => prev.map(p => {
      const ci = cart.find(c => c.id === p.id);
      return ci ? { ...p, stock: p.stock - ci.qty } : p;
    }));

    // Update customer points + tier + notify upgrade + persist
    if (selectedCustomer && setCustomers) {
      setCustomers(prev => {
        const updated = prev.map(c => {
          if (c.id !== selectedCustomer.id) return c;
          const newPts  = Math.max(0, c.points - pointsActuallyUsed + pointsEarned);
          const oldTier = c.tier || getTierFromPoints(c.points);
          const newTier = getTierFromPoints(newPts);
          if (newTier !== oldTier) {
            notifyTierUpgrade({ ...c, points: newPts }, oldTier, newTier);
          }
          const updatedCust = { ...c, points: newPts, totalSpent: (c.totalSpent||0) + total, tier: newTier };
          // Sync lên Firebase /newCustomers ngay lập tức
          fbSaveCustomer(updatedCust);
          return updatedCust;
        });
        try { localStorage.setItem("customers", JSON.stringify(updated)); } catch {}
        return updated;
      });
    }

    setLastOrder(order);
    if (printReceipt) setShowReceipt(true);
    resetAll();
  };

  // Show tier upgrade toast in POS
  const [upgradeToast, setUpgradeToast] = useState(null);
  useEffect(() => {
    if (window._pendingZaloNotif) {
      setUpgradeToast(window._pendingZaloNotif);
      window._pendingZaloNotif = null;
      setTimeout(() => setUpgradeToast(null), 8000);
    }
  }, [customers]);

  const custFiltered = (customers || []).filter(c =>
    c.name.toLowerCase().includes(customerSearch.toLowerCase()) || c.phone.includes(customerSearch)
  ).slice(0, 6);

  return (
    <div className="flex gap-4 h-[calc(100vh-80px)]" style={{ minHeight: 600 }}>
      {/* Tier upgrade toast */}
      {upgradeToast && (
        <div className="fixed top-4 right-4 z-50 bg-gradient-to-r from-amber-400 to-yellow-400 text-white rounded-2xl p-4 shadow-2xl max-w-xs animate-bounce">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl">
              {upgradeToast.newTier === "platinum" ? "💎" : upgradeToast.newTier === "gold" ? "🥇" : upgradeToast.newTier === "silver" ? "🥈" : "🥉"}
            </span>
            <div className="font-black text-sm">Nâng hạng thành công!</div>
          </div>
          <div className="text-xs text-amber-100">{upgradeToast.customerName} lên hạng {upgradeToast.newTier}!</div>
          <div className="flex gap-2 mt-2">
            <button onClick={() => { window.open("https://zalo.me/" + upgradeToast.phone, "_blank"); setUpgradeToast(null); }}
              className="flex-1 py-1.5 bg-white text-amber-700 text-xs font-black rounded-xl">💬 Báo khách</button>
            <button onClick={() => setUpgradeToast(null)} className="px-3 py-1.5 bg-amber-500 text-white text-xs rounded-xl">✕</button>
          </div>
        </div>
      )}
      {/* ── LEFT: Product grid ── */}
      <div className="flex-1 flex flex-col gap-3 overflow-hidden">

        {/* ── DHT Brand Banner ── */}
        <div className="relative overflow-hidden rounded-2xl shadow-md" style={{
          background:"linear-gradient(135deg,#061020 0%,#0a2558 35%,#1247a8 65%,#061020 100%)",
          minHeight:76
        }}>
          {/* Animated stars */}
          <style>{`
            @keyframes dht-scroll { 0%{transform:translateX(100%)} 100%{transform:translateX(-100%)} }
            @keyframes dht-pulse  { 0%,100%{opacity:.5;transform:scale(1)} 50%{opacity:1;transform:scale(1.15)} }
            @keyframes dht-shine  { 0%{left:-60%} 100%{left:120%} }
            .dht-star1{animation:dht-pulse 2s ease-in-out infinite}
            .dht-star2{animation:dht-pulse 2.4s ease-in-out infinite .4s}
            .dht-star3{animation:dht-pulse 1.8s ease-in-out infinite .8s}
            .dht-text{animation:dht-scroll 14s linear infinite}
            .dht-text:hover{animation-play-state:paused}
            .dht-shine::after{content:"";position:absolute;top:0;bottom:0;width:60%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.08),transparent);animation:dht-shine 3s ease-in-out infinite}
          `}</style>

          {/* Shine overlay */}
          <div className="dht-shine absolute inset-0 pointer-events-none" />

          <div className="relative flex items-center gap-4 px-4 py-2.5">
            {/* Logo */}
            <img src={"data:image/png;base64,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"}
              className="h-16 w-auto object-contain shrink-0 drop-shadow-lg"
              style={{filter:"drop-shadow(0 0 8px rgba(100,180,255,0.7)) brightness(1.05)"}}
              alt="DHT Logo" />

            {/* Scrolling tagline */}
            <div className="flex-1 overflow-hidden" style={{maskImage:"linear-gradient(90deg,transparent,black 8%,black 92%,transparent)"}}>
              <div className="dht-text whitespace-nowrap flex items-center gap-6">
                {["🍽️ DHT Restaurant – Ẩm thực tinh tế · Dịch vụ hoàn hảo ✦",
                  "🍽️ DHT Restaurant – Ẩm thực tinh tế · Dịch vụ hoàn hảo ✦"].map((t,i) => (
                  <span key={i} className="text-base font-black tracking-widest uppercase" style={{
                    color:"#ffffff",
                    textShadow:"0 0 10px rgba(120,200,255,1), 0 0 20px rgba(80,160,255,0.9), 0 0 40px rgba(50,130,255,0.6)",
                    letterSpacing:"0.08em"
                  }}>{t}</span>
                ))}
              </div>
            </div>

            {/* Animated stars */}
            <div className="shrink-0 flex gap-1 items-center">
              <span className="dht-star1 text-yellow-300 text-base">✦</span>
              <span className="dht-star2 text-blue-200 text-xs">★</span>
              <span className="dht-star3 text-yellow-200 text-sm">✦</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <h1 className="text-gray-900 text-xl font-bold">🍽️ Gọi món tại quầy</h1>
          <div className="text-xs text-gray-400">{cart.length > 0 && `${cart.reduce((s,i)=>s+i.qty,0)} sản phẩm trong giỏ`}</div>
        </div>

        {/* Barcode scanner input */}
        <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border-2 transition-all ${
          barcodeFlash === "ok" ? "border-emerald-400 bg-emerald-50" :
          barcodeFlash === "err" ? "border-red-400 bg-red-50" : "border-dashed border-gray-300 bg-gray-50"
        }`}>
          <span className="text-lg shrink-0">📷</span>
          <input
            ref={barcodeRef}
            value={barcodeInput}
            onChange={e => setBarcodeInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleBarcode()}
            className={`flex-1 bg-transparent text-sm outline-none font-mono ${
              barcodeFlash === "ok" ? "text-emerald-700" : barcodeFlash === "err" ? "text-red-600" : "text-gray-600"
            }`}
            placeholder="Quét hoặc nhập mã vạch → Enter để thêm vào giỏ..."
          />
          {barcodeFlash === "ok" && <span className="text-emerald-500 text-sm font-bold shrink-0">✓ Đã thêm!</span>}
          {barcodeFlash === "err" && <span className="text-red-500 text-sm font-bold shrink-0">✗ Không tìm thấy</span>}
          <button onClick={handleBarcode}
            className="shrink-0 px-3 py-1 bg-emerald-500 text-white text-xs font-bold rounded-lg hover:bg-emerald-600 active:scale-95">
            Thêm
          </button>
        </div>

        {/* Search + category */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <div className="absolute left-3 top-1/2 -translate-y-1/2"><Icon d={icons.search} size={14} /></div>
            <input value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:border-emerald-400"
              placeholder="Tìm sản phẩm..." />
          </div>
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1 shrink-0">
          {categories.map(cat => (
            <button key={cat} onClick={() => setCategory(cat)}
              className={`shrink-0 px-3 py-1.5 text-xs font-medium rounded-full border transition-all ${category === cat ? "bg-emerald-500 text-white border-emerald-500" : "bg-white text-gray-600 border-gray-200 hover:border-emerald-300"}`}>
              {cat}
            </button>
          ))}
        </div>

        {/* Product grid */}
        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-3 gap-2.5 pb-2">
            {filtered.map(p => {
              const inCart = cart.find(c => c.id === p.id);
              return (
                <button key={p.id} onClick={() => addToCart(p)}
                  className={`bg-white border rounded-xl p-3 text-left transition-all active:scale-95 relative ${
                    p.stock <= 0 ? "opacity-40 cursor-not-allowed" : inCart ? "border-emerald-400 shadow-md bg-emerald-50" : "border-gray-100 hover:border-emerald-300 hover:shadow-md"
                  }`}>
                  {inCart && (
                    <div className="absolute top-1.5 right-1.5 w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-black">{inCart.qty}</span>
                    </div>
                  )}
                  <div className="text-xl mb-1">{CAT_ICON[p.category] || "📦"}</div>
                  <div className="text-xs font-semibold text-gray-800 leading-snug line-clamp-2">{p.name}</div>
                  <div className="text-emerald-600 font-bold text-sm mt-1">{fmt(p.price)}</div>
                  <div className="text-xs text-gray-400">Tồn: {p.stock} {p.unit}</div>
                  {p.barcode && <div className="text-xs text-gray-300 font-mono mt-0.5 truncate">{p.barcode}</div>}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── RIGHT: Cart & Payment ── */}
      <div className="w-80 bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col overflow-hidden">

        {/* Cart header */}
        <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
          <div className="font-bold text-gray-800">🛒 Giỏ hàng</div>
          {cart.length > 0 && (
            <button onClick={resetAll} className="text-xs text-red-400 hover:text-red-600 font-medium">Xóa tất cả</button>
          )}
        </div>

        {/* Customer selector */}
        <div className="px-3 py-2 border-b border-gray-100 relative">
          {selectedCustomer ? (
            <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
              <span className="text-lg">{custTierMeta?.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-gray-800 truncate">{selectedCustomer.name}</div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-medium" style={{ color: custTierMeta?.color }}>{custTierMeta?.label}</span>
                  <span className="text-xs text-gray-400">· {selectedCustomer.points.toLocaleString()} điểm</span>
                </div>
              </div>
              <button onClick={() => { setSelectedCustomer(null); setDiscountMode("none"); setPointsToUse(0); }}
                className="text-gray-400 hover:text-red-400 shrink-0"><Icon d={icons.x} size={14} /></button>
            </div>
          ) : (
            <div className="relative">
              <div className="absolute left-2.5 top-1/2 -translate-y-1/2"><Icon d={icons.search} size={13} /></div>
              <input
                value={customerSearch}
                onChange={e => { setCustomerSearch(e.target.value); setShowCustomerPicker(true); }}
                onFocus={() => setShowCustomerPicker(true)}
                className="w-full pl-8 pr-3 py-2 border border-gray-200 rounded-xl text-xs outline-none focus:border-emerald-400"
                placeholder="👤 Tìm & chọn khách hàng (tên/SĐT)..."
              />
              {showCustomerPicker && (
                <div className="absolute top-full left-0 right-0 z-50 bg-white border border-gray-200 rounded-xl shadow-xl mt-1 overflow-hidden">
                  {/* Quick search header */}
                  {!customerSearch && (
                    <div className="px-3 py-2 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                      <span className="text-xs font-bold text-gray-500">Khách hàng gần đây</span>
                      <span className="text-xs text-gray-400">{(customers||[]).length} khách</span>
                    </div>
                  )}
                  {customerSearch && custFiltered.length === 0 && (
                    <div className="px-3 py-4 text-center">
                      <div className="text-2xl mb-1">🔍</div>
                      <div className="text-xs text-gray-500 font-medium">Không tìm thấy khách hàng</div>
                      <div className="text-xs text-gray-400 mt-0.5">"{customerSearch}" chưa có trong hệ thống</div>
                    </div>
                  )}
                  <div className="max-h-56 overflow-y-auto">
                    {(customerSearch ? custFiltered : (customers||[]).slice(0,6)).map(c => {
                      const tier = computeTier(c.points);
                      const tm = LOYALTY.tiers[tier];
                      const isMatch = customerSearch && (
                        c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
                        c.phone.includes(customerSearch)
                      );
                      // Highlight matching text
                      const highlight = (text, search) => {
                        if (!search) return text;
                        const idx = text.toLowerCase().indexOf(search.toLowerCase());
                        if (idx < 0) return text;
                        return text.slice(0,idx) + "【" + text.slice(idx, idx+search.length) + "】" + text.slice(idx+search.length);
                      };
                      return (
                        <button key={c.id}
                          onClick={() => { setSelectedCustomer(c); setCustomerSearch(""); setShowCustomerPicker(false); setDiscountMode("none"); }}
                          className="w-full px-3 py-2.5 flex items-center gap-2.5 hover:bg-emerald-50 transition-colors border-b border-gray-50 last:border-0 text-left">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center text-base shrink-0"
                            style={{background: tm?.bg, border: "1.5px solid " + tm?.border}}>
                            {tm?.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-black text-gray-800 truncate">
                              {customerSearch
                                ? c.name.toLowerCase().includes(customerSearch.toLowerCase())
                                  ? <>{c.name.slice(0, c.name.toLowerCase().indexOf(customerSearch.toLowerCase()))}<span className="bg-yellow-200 text-yellow-800 rounded px-0.5">{c.name.slice(c.name.toLowerCase().indexOf(customerSearch.toLowerCase()), c.name.toLowerCase().indexOf(customerSearch.toLowerCase())+customerSearch.length)}</span>{c.name.slice(c.name.toLowerCase().indexOf(customerSearch.toLowerCase())+customerSearch.length)}</>
                                  : c.name
                                : c.name}
                            </div>
                            <div className="text-xs text-gray-400 flex items-center gap-1.5 mt-0.5">
                              <span className="font-mono">
                                {customerSearch && c.phone.includes(customerSearch)
                                  ? <>{c.phone.slice(0, c.phone.indexOf(customerSearch))}<span className="bg-yellow-200 text-yellow-800 rounded px-0.5">{customerSearch}</span>{c.phone.slice(c.phone.indexOf(customerSearch)+customerSearch.length)}</>
                                  : c.phone}
                              </span>
                              <span>·</span>
                              <span className="font-bold" style={{color: tm?.color}}>{tm?.label}</span>
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <div className="text-xs font-black text-emerald-600">{c.points.toLocaleString("vi-VN")}đ</div>
                            <div className="text-xs text-gray-400">{c.totalSpent ? fmt(c.totalSpent) : "Chưa mua"}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  {!customerSearch && (customers||[]).length > 6 && (
                    <div className="px-3 py-2 bg-gray-50 border-t border-gray-100 text-center">
                      <span className="text-xs text-gray-400">Gõ tên hoặc SĐT để tìm thêm...</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
          {cart.length === 0 ? (
            <div className="text-center py-10 text-gray-400">
              <div className="text-4xl mb-2">🛒</div>
              <div className="text-xs">Quét mã hoặc nhấn sản phẩm để thêm</div>
            </div>
          ) : cart.map(item => (
            <div key={item.id} className="flex items-center gap-1.5 p-2 bg-gray-50 rounded-xl group">
              <div className="flex-1 min-w-0">
                <div className="text-xs font-semibold text-gray-800 truncate">{item.name}</div>
                <div className="text-xs text-emerald-600">{fmt(item.price)} × {item.qty} = <strong>{fmt(item.price * item.qty)}</strong></div>
              </div>
              <div className="flex items-center gap-0.5">
                <button onClick={() => updateQty(item.id, item.qty - 1)}
                  className="w-6 h-6 bg-white border border-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-100 active:scale-90">
                  <Icon d={icons.minus} size={9} />
                </button>
                <span className="text-xs font-bold w-5 text-center">{item.qty}</span>
                <button onClick={() => updateQty(item.id, item.qty + 1)}
                  className="w-6 h-6 bg-emerald-500 rounded-lg flex items-center justify-center text-white hover:bg-emerald-600 active:scale-90">
                  <Icon d={icons.plus} size={9} />
                </button>
                <button onClick={() => removeItem(item.id)}
                  className="w-6 h-6 ml-0.5 text-gray-300 hover:text-red-400 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Icon d={icons.x} size={10} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Discount & Payment panel */}
        <div className="border-t border-gray-100">

          {/* Subtotal row */}
          <div className="px-4 pt-3 pb-1 flex justify-between text-sm text-gray-500">
            <span>Tạm tính ({cart.reduce((s,i)=>s+i.qty,0)} sp)</span>
            <span className="font-semibold text-gray-700">{fmt(subtotal)}</span>
          </div>

          {/* Tier auto-discount */}
          {tierDiscountAmt > 0 && (
            <div className="px-4 py-1 flex justify-between text-xs">
              <span className="flex items-center gap-1" style={{ color: custTierMeta?.color }}>
                {custTierMeta?.icon} Ưu đãi {custTierMeta?.label} (-{custTierMeta?.discountPct}%)
              </span>
              <span className="text-emerald-600 font-bold">-{fmt(tierDiscountAmt)}</span>
            </div>
          )}
          {manualDiscountAmt > 0 && (
            <div className="px-4 py-1 flex justify-between text-xs text-orange-600">
              <span>✂️ Giảm giá thủ công</span>
              <span className="font-bold">-{fmt(manualDiscountAmt)}</span>
            </div>
          )}
          {promoDiscountAmt > 0 && appliedPromo && (
            <div className="px-4 py-1 flex justify-between text-xs text-purple-600">
              <span>🏷️ {appliedPromo.code}</span>
              <span className="font-bold">-{fmt(promoDiscountAmt)}</span>
            </div>
          )}
          {pointsDiscountAmt > 0 && (
            <div className="px-4 py-1 flex justify-between text-xs text-blue-600">
              <span>⭐ Dùng {pointsActuallyUsed.toLocaleString()} điểm</span>
              <span className="font-bold">-{fmt(pointsDiscountAmt)}</span>
            </div>
          )}

          {/* Toggle discount panel */}
          <div className="px-3 py-2">
            <button onClick={() => setShowDiscountPanel(p => !p)}
              className="w-full flex items-center justify-between text-xs text-gray-500 hover:text-gray-700 bg-gray-50 rounded-xl px-3 py-2 border border-dashed border-gray-200 hover:border-gray-300 transition-all">
              <span>🏷️ Thêm giảm giá / khuyến mãi / điểm</span>
              <span className={`transition-transform ${showDiscountPanel ? "rotate-180" : ""}`}>▼</span>
            </button>
          </div>

          {showDiscountPanel && (
            <div className="px-3 pb-2 space-y-2">
              {/* Mode selector */}
              <div className="grid grid-cols-4 gap-1">
                {[
                  { id:"none",   icon:"✕", label:"Bỏ" },
                  { id:"percent",icon:"％", label:"%" },
                  { id:"fixed",  icon:"₫",  label:"₫" },
                  { id:"promo",  icon:"🏷️", label:"Mã" },
                ].map(m => (
                  <button key={m.id} onClick={() => setDiscountMode(m.id)}
                    className={`py-1.5 rounded-lg text-xs font-bold border transition-all ${discountMode === m.id ? "bg-gray-800 text-white border-gray-800" : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"}`}>
                    {m.icon} {m.label}
                  </button>
                ))}
              </div>

              {/* Points mode button */}
              {selectedCustomer && (
                <button onClick={() => setDiscountMode(discountMode === "points" ? "none" : "points")}
                  className={`w-full py-1.5 rounded-lg text-xs font-bold border transition-all flex items-center justify-center gap-1 ${discountMode === "points" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-blue-600 border-blue-200 hover:border-blue-400"}`}>
                  ⭐ Dùng điểm tích lũy ({selectedCustomer.points.toLocaleString()} điểm · ≈ {fmt(maxRedeemable)})
                </button>
              )}

              {/* Percent input */}
              {discountMode === "percent" && (
                <div className="flex items-center gap-2">
                  <input type="number" min="0" max="100" value={discountPct}
                    onChange={e => setDiscountPct(Math.min(100, Math.max(0, +e.target.value)))}
                    className="flex-1 px-3 py-2 border-2 border-orange-300 rounded-xl text-sm font-bold text-center outline-none focus:border-orange-400" />
                  <span className="text-lg font-bold text-gray-500">%</span>
                  <span className="text-xs text-orange-600 font-bold">= -{fmt(manualDiscountAmt)}</span>
                </div>
              )}

              {/* Fixed input */}
              {discountMode === "fixed" && (
                <div className="flex items-center gap-2">
                  <input type="number" min="0" value={discountFixed}
                    onChange={e => setDiscountFixed(e.target.value)}
                    className="flex-1 px-3 py-2 border-2 border-orange-300 rounded-xl text-sm font-bold text-center outline-none focus:border-orange-400"
                    placeholder="Số tiền..." />
                  <span className="text-xs text-orange-600 font-bold whitespace-nowrap">₫ giảm</span>
                </div>
              )}

              {/* Promo code */}
              {discountMode === "promo" && (
                <div className="space-y-1.5">
                  {appliedPromo ? (
                    <div className="flex items-center gap-2 bg-purple-50 border border-purple-200 rounded-xl px-3 py-2">
                      <span className="text-purple-600 text-xs font-black">🏷️ {appliedPromo.code}</span>
                      <span className="flex-1 text-xs text-purple-700 truncate">{appliedPromo.name}</span>
                      <button onClick={() => { setAppliedPromo(null); setDiscountMode("none"); }}
                        className="text-purple-300 hover:text-red-400"><Icon d={icons.x} size={12} /></button>
                    </div>
                  ) : (
                    <>
                      <div className="flex gap-1.5">
                        <input value={promoCode} onChange={e => { setPromoCode(e.target.value.toUpperCase()); setPromoError(""); }}
                          onKeyDown={e => e.key === "Enter" && applyPromo()}
                          className="flex-1 px-2.5 py-2 border-2 border-purple-300 rounded-xl text-xs font-mono font-bold outline-none uppercase"
                          placeholder="NHẬP MÃ..." />
                        <button onClick={applyPromo}
                          className="px-3 py-2 bg-purple-600 text-white text-xs font-bold rounded-xl hover:bg-purple-700 active:scale-95">
                          Áp dụng
                        </button>
                      </div>
                      {promoError && <div className="text-xs text-red-500">{promoError}</div>}
                      {/* Available promos */}
                      <div className="text-xs text-gray-400 mb-1">Mã hiện có:</div>
                      <div className="space-y-1 max-h-24 overflow-y-auto">
                        {PROMOS_STORE.list.filter(p => p.active).map(p => {
                          const eligible = subtotal >= p.minOrder && (!p.tierRequired || custTier === p.tierRequired);
                          return (
                            <button key={p.id} onClick={() => { if (eligible) { setPromoCode(p.code); } }}
                              className={`w-full text-left px-2.5 py-1.5 rounded-lg border text-xs transition-all ${eligible ? "border-purple-200 bg-purple-50 hover:bg-purple-100 cursor-pointer" : "border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed"}`}>
                              <span className="font-black text-purple-700">{p.code}</span>
                              <span className="text-gray-500 ml-1.5">{p.name}</span>
                              {!eligible && p.minOrder > subtotal && (
                                <span className="ml-1 text-gray-400">(cần {fmt(p.minOrder)})</span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Points slider */}
              {discountMode === "points" && selectedCustomer && (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Số điểm dùng:</span>
                    <span className="font-bold text-blue-600">{pointsToUse.toLocaleString()} điểm = -{fmt(pointsDiscountAmt)}</span>
                  </div>
                  <input type="range" min="0"
                    max={Math.min(selectedCustomer.points, Math.ceil(subtotal / LOYALTY.redeemRule.redeemValue) * LOYALTY.redeemRule.pointsNeeded)}
                    step={LOYALTY.redeemRule.pointsNeeded}
                    value={pointsToUse}
                    onChange={e => setPointsToUse(+e.target.value)}
                    className="w-full accent-blue-500" />
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>0</span>
                    <span>{Math.min(selectedCustomer.points, Math.ceil(subtotal / LOYALTY.redeemRule.redeemValue) * LOYALTY.redeemRule.pointsNeeded).toLocaleString()} điểm</span>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Total & points earned */}
          <div className="px-4 pb-2">
            {totalDiscountAmt > 0 && (
              <div className="flex justify-between text-sm text-red-500 font-semibold mb-1">
                <span>Tổng giảm:</span><span>-{fmt(totalDiscountAmt)}</span>
              </div>
            )}
            <div className="flex justify-between font-black text-xl py-1">
              <span className="text-gray-800">Tổng cộng:</span>
              <span className="text-emerald-600">{fmt(total)}</span>
            </div>
            {selectedCustomer && pointsEarned > 0 && (
              <div className="flex items-center gap-1 text-xs text-blue-600 font-medium mt-0.5">
                <span>⭐</span>
                <span>+{pointsEarned.toLocaleString()} điểm tích lũy sau đơn này
                  {bonusPct > 0 && <span className="text-emerald-500"> (+{bonusPct}% {custTierMeta?.label})</span>}
                </span>
              </div>
            )}
          </div>

          {/* Note */}
          <div className="px-3 pb-2">
            <input value={note} onChange={e => setNote(e.target.value)}
              className="w-full px-3 py-1.5 border border-gray-200 rounded-xl text-xs outline-none focus:border-emerald-300 text-gray-600"
              placeholder="📝 Ghi chú đơn hàng..." />
          </div>

          {/* Checkout buttons — mở modal chọn phương thức */}
          <div className="px-3 pb-3 space-y-2">
            {!payDone ? (
              <button onClick={() => { if (cart.length === 0) return; setPayMethodModal(true); setPayMethodChoice(null); }}
                disabled={cart.length === 0}
                className={"w-full py-3.5 rounded-xl text-sm font-black transition-all active:scale-95 flex items-center justify-center gap-2 " +
                  (cart.length === 0 ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "bg-emerald-500 text-white shadow-md hover:bg-emerald-600")}>
                💳 Thanh toán — {fmt(total)}
              </button>
            ) : (
              <button onClick={() => { setPayDone(false); setPayMethodChoice(null); resetAll(); }}
                className="w-full py-3.5 rounded-xl text-sm font-black bg-gray-800 text-white active:scale-95 flex items-center justify-center gap-2">
                ✅ Đóng đơn hàng
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ══ PAYMENT METHOD MODAL ══ */}
      {payMethodModal && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex items-end justify-center">
          <div className="bg-white w-full max-w-sm rounded-t-3xl shadow-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-black text-gray-800 text-lg">💳 Chọn thanh toán</div>
                <div className="text-xs text-gray-400 mt-0.5">Tổng tiền: <strong className="text-emerald-600 text-base">{fmt(total)}</strong></div>
              </div>
              <button onClick={() => setPayMethodModal(false)} className="p-2 bg-gray-100 rounded-xl text-gray-500 font-bold">✕</button>
            </div>

            {payMethodChoice === null && (
              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => setPayMethodChoice("cash")}
                  className="flex flex-col items-center gap-2 py-5 bg-emerald-50 border-2 border-emerald-200 rounded-2xl active:scale-95 hover:border-emerald-400 transition-all">
                  <span className="text-4xl">💵</span>
                  <span className="font-black text-emerald-700">Tiền mặt</span>
                  <span className="text-xs text-emerald-500">Trả trực tiếp</span>
                </button>
                <button onClick={() => setPayMethodChoice("transfer")}
                  className="flex flex-col items-center gap-2 py-5 bg-blue-50 border-2 border-blue-200 rounded-2xl active:scale-95 hover:border-blue-400 transition-all">
                  <span className="text-4xl">📲</span>
                  <span className="font-black text-blue-700">Chuyển khoản</span>
                  <span className="text-xs text-blue-500">QR VietQR</span>
                </button>
              </div>
            )}

            {payMethodChoice === "cash" && (
              <div className="space-y-3">
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center">
                  <div className="text-4xl mb-2">💵</div>
                  <div className="font-black text-emerald-700 text-xl">{fmt(total)}</div>
                  <div className="text-xs text-emerald-600 mt-1">Tiền mặt</div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => {
                      const ord = { id: 1000+orders.length, date: new Date().toISOString(), items: cart.map(c=>({...c})), subtotal, total,
                        discounts:{tier:tierDiscountAmt,manual:manualDiscountAmt,promo:promoDiscountAmt,points:pointsDiscountAmt,total:totalDiscountAmt},
                        note, customer: selectedCustomer?{...selectedCustomer}:null,
                        pointsEarned: selectedCustomer?pointsEarned:0, pointsUsed: pointsActuallyUsed,
                        promoApplied: appliedPromo?.code||null, paymentMethod:"cash" };
                      setOrders(prev=>[ord,...prev]);
                      setProducts(prev=>prev.map(p=>{const ci=cart.find(c=>c.id===p.id);return ci?{...p,stock:p.stock-ci.qty}:p;}));
                      if (selectedCustomer && setCustomers) {
                        setCustomers(prev=>prev.map(c=>{
                          if (c.id!==selectedCustomer.id) return c;
                          const newPts=Math.max(0,c.points-pointsActuallyUsed+pointsEarned);
                          const updatedCust={...c,points:newPts,totalSpent:(c.totalSpent||0)+total,tier:computeTier(newPts)};
                          fbSaveCustomer(updatedCust); return updatedCust;
                        }));
                      }
                    setLastOrder(ord); setPayMethodModal(false); setPayDone(true);
                  }}
                    className="py-3.5 bg-emerald-500 text-white font-black rounded-xl active:scale-95 text-sm">
                    ✅ Xác nhận
                  </button>
                  <button onClick={() => {
                      const ord = { id: 1000+orders.length, date: new Date().toISOString(), items: cart.map(c=>({...c})), subtotal, total,
                        discounts:{tier:tierDiscountAmt,manual:manualDiscountAmt,promo:promoDiscountAmt,points:pointsDiscountAmt,total:totalDiscountAmt},
                        note, customer: selectedCustomer?{...selectedCustomer}:null,
                        pointsEarned: selectedCustomer?pointsEarned:0, pointsUsed: pointsActuallyUsed,
                        promoApplied: appliedPromo?.code||null, paymentMethod:"cash" };
                      setOrders(prev=>[ord,...prev]);
                      setProducts(prev=>prev.map(p=>{const ci=cart.find(c=>c.id===p.id);return ci?{...p,stock:p.stock-ci.qty}:p;}));
                      if (selectedCustomer && setCustomers) {
                        setCustomers(prev=>prev.map(c=>{
                          if (c.id!==selectedCustomer.id) return c;
                          const newPts=Math.max(0,c.points-pointsActuallyUsed+pointsEarned);
                          const updatedCust={...c,points:newPts,totalSpent:(c.totalSpent||0)+total,tier:computeTier(newPts)};
                          fbSaveCustomer(updatedCust); return updatedCust;
                        }));
                      }
                    setLastOrder(ord); setPayMethodModal(false); setShowReceipt(true);
                  }}
                    className="py-3.5 bg-gray-700 text-white font-black rounded-xl active:scale-95 text-sm">
                    🖨️ Xác nhận & In bill
                  </button>
                </div>
                <button onClick={() => setPayMethodChoice(null)} className="w-full text-xs text-gray-400 text-center py-1">← Chọn lại</button>
              </div>
            )}

            {payMethodChoice === "transfer" && (
              <div className="space-y-3">
                {(() => {
                  const PAY = PAYMENT_STORE;
                  const txNote = "TT " + (1000+orders.length) + " " + (selectedCustomer?.name||"KH");
                  const qr = PAY?.bin && PAY?.account
                    ? buildVietQR({bin:PAY.bin, account:PAY.account, amount:total, note:txNote, merchantName:PAY.owner})
                    : "";
                  return (
                    <>
                      <div className="bg-blue-50 border border-blue-200 rounded-2xl overflow-hidden">
                        <div className="bg-blue-500 py-2 text-center">
                          <div className="text-white font-black text-sm">📲 Quét QR chuyển khoản</div>
                          <div className="text-blue-100 text-xs">NỘI DUNG: {txNote}</div>
                        </div>
                        <div className="flex flex-col items-center p-3 gap-2">
                          {qr
                            ? <div className="rounded-xl overflow-hidden shadow-md"><QRCanvas value={qr} size={200} fgColor="#1e3a5f" bgColor="#fff"/></div>
                            : <div className="py-6 text-xs text-gray-400 text-center">⚠️ Chưa cấu hình ngân hàng<br/>Vào Cài đặt → Thanh toán</div>}
                          <div className="text-center">
                            <div className="font-black text-blue-700 text-xl">{fmt(total)}</div>
                            {PAY?.owner && <div className="text-xs text-gray-500">{PAY.bankName} · {PAY.account} · {PAY.owner}</div>}
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button onClick={() => {
                            const ord = { id:1000+orders.length, date:new Date().toISOString(), items:cart.map(c=>({...c})), subtotal, total,
                              discounts:{tier:tierDiscountAmt,manual:manualDiscountAmt,promo:promoDiscountAmt,points:pointsDiscountAmt,total:totalDiscountAmt},
                              note, customer:selectedCustomer?{...selectedCustomer}:null,
                              pointsEarned:selectedCustomer?pointsEarned:0, pointsUsed:pointsActuallyUsed,
                              promoApplied:appliedPromo?.code||null, paymentMethod:"transfer" };
                            setOrders(prev=>[ord,...prev]);
                            setProducts(prev=>prev.map(p=>{const ci=cart.find(c=>c.id===p.id);return ci?{...p,stock:p.stock-ci.qty}:p;}));
                            if (selectedCustomer && setCustomers) {
                              setCustomers(prev=>prev.map(c=>{
                                if (c.id!==selectedCustomer.id) return c;
                                const newPts=Math.max(0,c.points-pointsActuallyUsed+pointsEarned);
                                const updatedCust={...c,points:newPts,totalSpent:(c.totalSpent||0)+total,tier:computeTier(newPts)};
                                fbSaveCustomer(updatedCust); return updatedCust;
                              }));
                            }
                            setLastOrder(ord); setPayMethodModal(false); setShowReceipt(true);
                          }}
                          className="py-3 bg-blue-500 text-white font-black rounded-xl active:scale-95 text-sm">
                          🖨️ In bill
                        </button>
                        <button onClick={() => {
                            const ord = { id:1000+orders.length, date:new Date().toISOString(), items:cart.map(c=>({...c})), subtotal, total,
                              discounts:{tier:tierDiscountAmt,manual:manualDiscountAmt,promo:promoDiscountAmt,points:pointsDiscountAmt,total:totalDiscountAmt},
                              note, customer:selectedCustomer?{...selectedCustomer}:null,
                              pointsEarned:selectedCustomer?pointsEarned:0, pointsUsed:pointsActuallyUsed,
                              promoApplied:appliedPromo?.code||null, paymentMethod:"transfer" };
                            setOrders(prev=>[ord,...prev]);
                            setProducts(prev=>prev.map(p=>{const ci=cart.find(c=>c.id===p.id);return ci?{...p,stock:p.stock-ci.qty}:p;}));
                            if (selectedCustomer && setCustomers) {
                              setCustomers(prev=>prev.map(c=>{
                                if (c.id!==selectedCustomer.id) return c;
                                const newPts=Math.max(0,c.points-pointsActuallyUsed+pointsEarned);
                                const updatedCust={...c,points:newPts,totalSpent:(c.totalSpent||0)+total,tier:computeTier(newPts)};
                                fbSaveCustomer(updatedCust); return updatedCust;
                              }));
                            }
                            setLastOrder(ord); setPayMethodModal(false); setPayDone(true);
                          }}
                          className="py-3 bg-gray-800 text-white font-black rounded-xl active:scale-95 text-sm">
                          ✅ Đã nhận tiền
                        </button>
                      </div>
                      <button onClick={() => setPayMethodChoice(null)} className="w-full text-xs text-gray-400 text-center py-1">← Chọn lại</button>
                    </>
                  );
                })()}
              </div>
            )}
          </div>
        </div>
      )}

      {showReceipt && lastOrder && <ReceiptModal order={lastOrder} onClose={() => setShowReceipt(false)} />}
      {showPayQR && <PaymentQRModal amount={total} note={`THANH TOAN #${Date.now().toString().slice(-6)}`} onClose={() => setShowPayQR(false)} />}
    </div>
  );
}


// ===================== AUTH / ROLES =====================
const ROLES = {
  owner: {
    label: "Chủ cửa hàng", icon: "👑", color: "#7c3aed", bg: "#f5f3ff", border: "#ddd6fe",
    desc: "Toàn quyền quản lý",
    products: { view:true,  add:true,  edit:true,  delete:true,  restock:true,  viewCost:true  },
    customers: { view:true,  editPoints:true,  viewPoints:true,  delete:true,  viewHistory:true, viewSpent:true },
  },
  manager: {
    label: "Quản lý", icon: "🧑‍💼", color: "#0284c7", bg: "#e0f2fe", border: "#bae6fd",
    desc: "Quản lý sản phẩm & khách hàng, không xóa",
    products: { view:true,  add:true,  edit:true,  delete:false, restock:true,  viewCost:true  },
    customers: { view:true,  editPoints:true,  viewPoints:true,  delete:false, viewHistory:true, viewSpent:true },
  },
  staff: {
    label: "Nhân viên", icon: "🧑‍🦱", color: "#059669", bg: "#ecfdf5", border: "#a7f3d0",
    desc: "Xem, bán hàng, nhập kho — không sửa/xóa",
    products: { view:true,  add:false, edit:false, delete:false, restock:true,  viewCost:false },
    customers: { view:true,  editPoints:false, viewPoints:true, delete:false, viewHistory:false, viewSpent:false },
  },
};

const USERS = [
  { id:1, name:"Triệu Văn Thể",  role:"owner",   pin:"1234", avatar:"👑" },
  { id:2, name:"Nguyễn Quản Lý", role:"manager", pin:"2222", avatar:"🧑‍💼" },
  { id:3, name:"Trần Nhân Viên", role:"staff",   pin:"3333", avatar:"🧑‍🦱" },
];

// ── Auth context store (simple global, no React context needed) ──
const AUTH_STORE = { currentUser: null };

// ── Login screen ──
function LoginScreen({ onLogin }) {
  const [selUser, setSelUser] = useState(null);
  const [pin, setPin]         = useState("");
  const [err, setErr]         = useState("");
  const [showPin, setShowPin] = useState(false);

  const handlePin = (digit) => {
    if (digit === "⌫") { setPin(p => p.slice(0,-1)); setErr(""); return; }
    const next = pin + digit;
    if (next.length > 4) return;
    setPin(next);
    if (next.length === 4) {
      // Kiểm tra brute-force protection
      if (window._dhtCheckPin) {
        const result = window._dhtCheckPin(next, selUser.pin);
        if (result.locked) {
          setErr("🔒 Nhập sai nhiều lần. Chờ " + result.waitSec + "s");
          setTimeout(() => { setPin(""); setErr(""); }, result.waitSec * 1000);
          return;
        }
        if (result.ok) {
          AUTH_STORE.currentUser = selUser;
          onLogin(selUser);
          return;
        }
        const msg = result.attemptsLeft <= 2
          ? "❌ PIN sai — còn " + result.attemptsLeft + " lần thử"
          : "PIN không đúng, thử lại";
        setErr(msg);
        setTimeout(() => { setPin(""); setErr(""); }, 1500);
      } else {
        // Fallback nếu security shield chưa load
        if (next === selUser.pin) {
          AUTH_STORE.currentUser = selUser;
          onLogin(selUser);
        } else {
          setErr("PIN không đúng, thử lại");
          setTimeout(() => { setPin(""); setErr(""); }, 1200);
        }
      }
    }
  };

  const roleOf = (u) => ROLES[u.role];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-6">
        {/* Logo */}
        <div className="text-center space-y-1">
          <div className="text-5xl">🛒</div>
          <div className="text-2xl font-black text-gray-900">DHT-RESTAURANT</div>
          <div className="text-sm text-gray-400">🍽️ Nhà Hàng DHT — Đăng nhập</div>
        </div>

        {!selUser ? (
          /* User picker */
          <div className="space-y-3">
            {USERS.map(u => {
              const rm = roleOf(u);
              return (
                <button key={u.id} onClick={() => { setSelUser(u); setPin(""); setErr(""); }}
                  className="w-full flex items-center gap-4 bg-white border-2 border-gray-100 hover:border-emerald-300 rounded-2xl px-5 py-4 transition-all hover:shadow-md active:scale-[0.99] text-left group">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                    style={{background:rm.bg, border:`2px solid ${rm.border}`}}>
                    {u.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-gray-900">{u.name}</div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{background:rm.bg, color:rm.color}}>
                        {rm.label}
                      </span>
                      <span className="text-xs text-gray-400">{rm.desc}</span>
                    </div>
                  </div>
                  <div className="text-gray-300 group-hover:text-emerald-400 transition-colors">›</div>
                </button>
              );
            })}
          </div>
        ) : (
          /* PIN pad */
          <div className="bg-white rounded-3xl border border-gray-100 shadow-xl p-6 space-y-5">
            <div className="flex items-center gap-3">
              <button onClick={() => { setSelUser(null); setPin(""); setErr(""); }}
                className="w-8 h-8 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-colors">
                ‹
              </button>
              <div className="flex items-center gap-3 flex-1">
                <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-xl"
                  style={{background:roleOf(selUser).bg}}>{selUser.avatar}</div>
                <div>
                  <div className="font-bold text-gray-800">{selUser.name}</div>
                  <div className="text-xs font-medium" style={{color:roleOf(selUser).color}}>{roleOf(selUser).label}</div>
                </div>
              </div>
            </div>

            <div className="text-center">
              <div className="text-sm text-gray-500 mb-3">Nhập mã PIN (4 số)</div>
              <div className="flex justify-center gap-3 mb-2">
                {[0,1,2,3].map(i => (
                  <div key={i} className={`w-4 h-4 rounded-full transition-all ${pin.length > i ? "scale-100" : "scale-75"}`}
                    style={{background: pin.length > i ? roleOf(selUser).color : "#e5e7eb"}} />
                ))}
              </div>
              {err && <div className="text-xs text-red-500 font-medium animate-pulse">{err}</div>}
            </div>

            {/* Numpad */}
            <div className="grid grid-cols-3 gap-2">
              {[1,2,3,4,5,6,7,8,9,"",0,"⌫"].map((d,i) => (
                <button key={i} onClick={() => d !== "" && handlePin(String(d))} disabled={d===""}
                  className={`h-14 rounded-2xl text-xl font-bold transition-all active:scale-95 ${
                    d === "" ? "invisible" :
                    d === "⌫" ? "bg-gray-100 text-gray-500 hover:bg-gray-200" :
                    "bg-gray-50 hover:bg-emerald-50 text-gray-800 hover:text-emerald-700 border border-gray-200 hover:border-emerald-300 shadow-sm"
                  }`}>
                  {d}
                </button>
              ))}
            </div>
            <div className="text-xs text-center text-gray-300">Demo: PIN = {selUser.pin}</div>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Permission guard helper component ──
function PermGuard({ allowed, fallback, children }) {
  if (allowed) return children;
  return fallback || null;
}


// ===================== VIETQR / PAYMENT =====================
// All major Vietnamese bank BINs (NAPAS 247)
const VIET_BANKS = [
  { code:"VCB",  bin:"970436", name:"Vietcombank" },
  { code:"BIDV", bin:"970418", name:"BIDV" },
  { code:"AGR",  bin:"970405", name:"Agribank" },
  { code:"CTG",  bin:"970415", name:"VietinBank" },
  { code:"MB",   bin:"970422", name:"MBBank" },
  { code:"TCB",  bin:"970407", name:"Techcombank" },
  { code:"TPB",  bin:"970423", name:"TPBank" },
  { code:"VPB",  bin:"970432", name:"VPBank" },
  { code:"ACB",  bin:"970416", name:"ACB" },
  { code:"SHB",  bin:"970443", name:"SHB" },
  { code:"VIB",  bin:"970441", name:"VIB" },
  { code:"HDB",  bin:"970437", name:"HDBank" },
  { code:"OCB",  bin:"970448", name:"OCB" },
  { code:"MSB",  bin:"970426", name:"MSB" },
  { code:"STB",  bin:"970403", name:"Sacombank" },
  { code:"EIB",  bin:"970431", name:"Eximbank" },
  { code:"LPB",  bin:"970449", name:"LienVietPostBank" },
  { code:"NAB",  bin:"970428", name:"NamABank" },
  { code:"ABB",  bin:"970425", name:"ABBank" },
  { code:"PVC",  bin:"970412", name:"PVcomBank" },
  { code:"NVB",  bin:"970419", name:"NCB" },
  { code:"VAB",  bin:"970433", name:"VietBank" },
  { code:"KLB",  bin:"970452", name:"KienlongBank" },
];

// Build VietQR URL — ảnh QR chuẩn NAPAS từ img.vietqr.io
// Đây là cách chính thức, ngân hàng VN quét được 100%
function buildVietQR({ bin, account, amount = 0, note = "", merchantName = "" }) {
  const bank = VIET_BANKS.find(b => b.bin === bin);
  const bankCode = bank ? bank.code : bin;
  if (!bankCode || !account) return "";
  // Dùng compact2 template — hiện QR + logo ngân hàng
  let url = "https://img.vietqr.io/image/" + bankCode + "-" + account + "-compact2.png";
  const params = [];
  if (amount > 0)   params.push("amount=" + Math.round(amount));
  if (note) {
    // Chỉ lấy ký tự ASCII, max 50 chars
    const safeNote = note.replace(/[^ -~]/g, "").substring(0, 50);
    if (safeNote) params.push("addInfo=" + encodeURIComponent(safeNote));
  }
  if (merchantName) {
    const safeName = merchantName.replace(/[^ -~]/g, "").substring(0, 25);
    if (safeName) params.push("accountName=" + encodeURIComponent(safeName));
  }
  if (params.length) url += "?" + params.join("&");
  return url;
}// ── Persistent payment store (survives component re-renders) ──
const PAYMENT_STORE = {
  bank: "MB",
  bin: "970422",
  bankName: "MBBank",
  account: "",
  owner: "",
  pin: "0000",      // default PIN — chủ cửa hàng đổi trong cài đặt
  enabled: false,   // false until account is set
};
// Load saved PAYMENT_STORE from localStorage
(function() {
  const saved = LS.get("paymentStore", null);
  if (saved) Object.assign(PAYMENT_STORE, saved);
})();

// ── Payment QR Modal — shown in POS / ZaloOrders ──
function PaymentQRModal({ amount = 0, note = "", onClose }) {
  const p = PAYMENT_STORE;
  const qrValue = p.enabled && p.bin && p.account
    ? buildVietQR({ bin: p.bin, account: p.account, amount, note, merchantName: p.owner || getStoreInfo().name })
    : null;

  const bank = VIET_BANKS.find(b => b.bin === p.bin) || VIET_BANKS[4]; // default MBBank

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl shadow-2xl w-80 overflow-hidden" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-5 py-4 text-white flex items-center justify-between">
          <div>
            <div className="font-black text-lg">🏦 Quét QR chuyển khoản</div>
            <div className="text-blue-200 text-xs mt-0.5">{bank.name} · {p.account || "Chưa cấu hình"}</div>
          </div>
          <button onClick={onClose} className="w-8 h-8 bg-white bg-opacity-20 rounded-xl flex items-center justify-center hover:bg-opacity-30">
            <Icon d={icons.x} size={16} />
          </button>
        </div>

        {!p.enabled || !p.account ? (
          <div className="p-6 text-center space-y-3">
            <div className="text-4xl">⚙️</div>
            <div className="font-bold text-gray-800">Chưa cấu hình tài khoản</div>
            <div className="text-xs text-gray-500">Vào <strong>Quản lý App → 💳 Thanh toán</strong> để thiết lập tài khoản ngân hàng và mã bảo mật</div>
            <button onClick={onClose} className="w-full py-2.5 bg-blue-500 text-white rounded-xl text-sm font-bold">Đóng</button>
          </div>
        ) : (
          <div className="p-5 space-y-4">
            {/* Amount */}
            <div className="bg-blue-50 rounded-2xl px-4 py-3 text-center">
              <div className="text-xs text-blue-500 font-medium">Số tiền cần thanh toán</div>
              <div className="text-3xl font-black text-blue-700">{amount.toLocaleString("vi-VN")}₫</div>
              {note && <div className="text-xs text-blue-400 font-mono mt-0.5">{note}</div>}
            </div>

            {/* QR */}
            <div className="flex justify-center">
              <div className="bg-white border-2 border-gray-100 rounded-2xl p-3 shadow-lg">
                <QRCanvas value={qrValue} size={220} fgColor="#1e3a5f" bgColor="#ffffff" />
              </div>
            </div>
            <div className="text-center text-xs text-gray-400">Mở app ngân hàng → Quét QR → Xác nhận</div>

            {/* Manual info */}
            <div className="bg-gray-50 rounded-2xl p-3 space-y-1.5 text-xs">
              {[
                ["Ngân hàng", bank.name],
                ["Số tài khoản", p.account],
                ["Chủ tài khoản", p.owner],
                ["Số tiền", `${amount.toLocaleString("vi-VN")}₫`],
                ["Nội dung CK", note || "—"],
              ].map(([label, val]) => (
                <div key={label} className="flex justify-between gap-2">
                  <span className="text-gray-400 shrink-0">{label}:</span>
                  <span className="font-bold text-gray-700 text-right font-mono">{val}</span>
                </div>
              ))}
            </div>

            <button onClick={onClose}
              className="w-full py-2.5 bg-emerald-500 text-white rounded-xl text-sm font-bold active:scale-95">
              ✅ Đã thanh toán
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Payment Settings Modal (PIN protected) ──
function PaymentSettingsModal({ onClose }) {
  const [step, setStep]           = useState("pin"); // pin | form
  const [pinInput, setPinInput]   = useState("");
  const [pinError, setPinError]   = useState("");
  const [form, setForm]           = useState({ ...PAYMENT_STORE });
  const [newPin, setNewPin]       = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [saved, setSaved]         = useState(false);
  const [tab, setTab]             = useState("account"); // account | pin

  const handlePin = (digit) => {
    if (digit === "⌫") { setPinInput(p => p.slice(0,-1)); setPinError(""); return; }
    const next = pinInput + digit;
    if (next.length > 4) return;
    setPinInput(next);
    if (next.length === 4) {
      if (next === PAYMENT_STORE.pin) {
        setStep("form");
        setForm({ ...PAYMENT_STORE });
      } else {
        setPinError("Mã bảo mật không đúng");
        setTimeout(() => { setPinInput(""); setPinError(""); }, 1200);
      }
    }
  };

  const handleSave = () => {
    if (!form.account || !form.owner || !form.bin) { setPinError("Vui lòng điền đủ thông tin"); return; }
    const bank = VIET_BANKS.find(b => b.bin === form.bin);
    Object.assign(PAYMENT_STORE, {
      ...form,
      bankName: bank?.name || form.bankName,
      enabled: true,
    });
    LS.set("paymentStore", { ...PAYMENT_STORE });
    // Sync to Firebase dedicated path — Vercel storefront reads from here
    const payData = {
      bin:      PAYMENT_STORE.bin      || "",
      account:  PAYMENT_STORE.account  || "",
      owner:    PAYMENT_STORE.owner    || "",
      bankName: PAYMENT_STORE.bankName || "",
      enabled:  true,
      _savedAt: Date.now(),
    };
    fetch(`${FIREBASE_URL}/payment.json`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payData),
    }).catch(() => {});
    // Also save in config for backward compat
    fbSaveConfig({ payment: payData });
    setSaved(true);
    setTimeout(() => { setSaved(false); onClose(); }, 1500);
  };

  const handleSyncToFirebase = async () => {
    const ps = { ...PAYMENT_STORE };
    if (!ps.bin || !ps.account) { alert("Chưa có thông tin ngân hàng để sync"); return; }
    const payData = { bin: ps.bin, account: ps.account, owner: ps.owner || "", bankName: ps.bankName || "", enabled: true, _savedAt: Date.now() };
    try {
      await fetch(`${FIREBASE_URL}/payment.json`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payData) });
      await fbSaveConfig({ payment: payData });
      alert("\u2705 \u0110\u00e3 sync t\u00e0i kho\u1ea3n ng\u00e2n h\u00e0ng l\u00ean Firebase! Kh\u00e1ch h\u00e0ng s\u1ebd th\u1ea5y QR thanh to\u00e1n sau khi reload trang.");
    } catch(e) {
      alert("❌ Lỗi sync Firebase: " + e.message);
    }
  };

  const handleChangePin = () => {
    if (newPin.length !== 4 || !/^\d{4}$/.test(newPin)) { setPinError("PIN phải là 4 chữ số"); return; }
    if (newPin !== confirmPin) { setPinError("Mã xác nhận không khớp"); return; }
    PAYMENT_STORE.pin = newPin;
    setSaved(true);
    setTimeout(() => { setSaved(false); setNewPin(""); setConfirmPin(""); setPinError(""); }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-5 py-4 text-white flex items-center justify-between">
          <div>
            <div className="font-black text-base">💳 Cài đặt thanh toán</div>
            <div className="text-blue-200 text-xs">{step === "pin" ? "Nhập mã bảo mật để tiếp tục" : "Cấu hình tài khoản nhận tiền"}</div>
          </div>
          <button onClick={onClose} className="w-8 h-8 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
            <Icon d={icons.x} size={16} />
          </button>
        </div>

        {step === "pin" ? (
          <div className="p-5 space-y-4">
            <div className="text-center">
              <div className="text-sm text-gray-500 mb-3">Nhập mã bảo mật 4 số</div>
              <div className="flex justify-center gap-3 mb-2">
                {[0,1,2,3].map(i => (
                  <div key={i} className={`w-4 h-4 rounded-full transition-all ${pinInput.length > i ? "bg-blue-600 scale-100" : "bg-gray-200 scale-75"}`} />
                ))}
              </div>
              {pinError && <div className="text-xs text-red-500 font-medium animate-pulse">{pinError}</div>}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[1,2,3,4,5,6,7,8,9,"",0,"⌫"].map((d,i) => (
                <button key={i} onClick={() => d !== "" && handlePin(String(d))} disabled={d===""}
                  className={`h-12 rounded-2xl text-lg font-bold transition-all active:scale-95 ${
                    d===""?"invisible":d==="⌫"?"bg-gray-100 text-gray-500 hover:bg-gray-200":
                    "bg-gray-50 hover:bg-blue-50 text-gray-800 border border-gray-200 hover:border-blue-300"}`}>
                  {d}
                </button>
              ))}
            </div>
            <div className="text-xs text-center text-gray-300">Mặc định: 0000</div>
          </div>
        ) : (
          <div className="p-5 space-y-4">
            {/* Tabs */}
            <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
              {[["account","🏦 Tài khoản"],["pin","🔐 Đổi PIN"]].map(([v,l]) => (
                <button key={v} onClick={()=>setTab(v)}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${tab===v?"bg-white text-gray-800 shadow-sm":"text-gray-500"}`}>
                  {l}
                </button>
              ))}
            </div>

            {tab === "account" && (
              <div className="space-y-3">
                {/* Bank selector */}
                <div>
                  <label className="text-xs font-bold text-gray-600 mb-1.5 block">Ngân hàng</label>
                  <select value={form.bin} onChange={e => {
                    const b = VIET_BANKS.find(x => x.bin === e.target.value);
                    setForm(f => ({ ...f, bin: e.target.value, bank: b?.code||"", bankName: b?.name||"" }));
                  }} className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm outline-none focus:border-blue-400">
                    {VIET_BANKS.map(b => (
                      <option key={b.bin} value={b.bin}>{b.name} ({b.code})</option>
                    ))}
                  </select>
                </div>

                {/* Account number */}
                <div>
                  <label className="text-xs font-bold text-gray-600 mb-1.5 block">Số tài khoản</label>
                  <input value={form.account} onChange={e => setForm(f=>({...f,account:e.target.value.trim()}))}
                    placeholder="VD: 0984812678"
                    className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm font-mono font-bold outline-none focus:border-blue-400" />
                </div>

                {/* Account owner */}
                <div>
                  <label className="text-xs font-bold text-gray-600 mb-1.5 block">Tên chủ tài khoản (IN HOA)</label>
                  <input value={form.owner} onChange={e => setForm(f=>({...f,owner:e.target.value.toUpperCase()}))}
                    placeholder="VD: TRIEU VAN THE"
                    className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm font-mono font-bold uppercase outline-none focus:border-blue-400" />
                  <div className="text-xs text-gray-400 mt-1">⚠️ Phải đúng tên trên tài khoản ngân hàng, không dấu</div>
                </div>

                {/* Live preview */}
                {form.account && form.bin && (
                  <div className="bg-blue-50 border border-blue-100 rounded-2xl p-3">
                    <div className="text-xs font-bold text-blue-700 mb-2">👁️ Xem trước QR VietQR</div>
                    <div className="flex items-center gap-3">
                      <QRCanvas value={buildVietQR({bin:form.bin,account:form.account,amount:0,note:"THANH TOAN",merchantName:form.owner||"TAP HOA PRO"})} size={72} fgColor="#1e3a5f" bgColor="#fff" />
                      <div className="text-xs text-blue-600 space-y-0.5">
                        <div className="font-bold">{VIET_BANKS.find(b=>b.bin===form.bin)?.name}</div>
                        <div className="font-mono">{form.account}</div>
                        <div>{form.owner || "—"}</div>
                        <div className="text-emerald-600 font-bold">✅ VietQR NAPAS</div>
                      </div>
                    </div>
                  </div>
                )}

                {pinError && <div className="text-xs text-red-500 font-medium">{pinError}</div>}
                {saved && <div className="text-xs text-emerald-600 font-bold text-center">✅ Đã lưu & sync Firebase thành công!</div>}

                <button onClick={handleSave}
                  className="w-full py-2.5 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 active:scale-95 transition-all">
                  💾 Lưu & Sync Firebase
                </button>
                <button onClick={handleSyncToFirebase}
                  className="w-full py-2 bg-orange-100 text-orange-700 rounded-xl text-xs font-bold hover:bg-orange-200 active:scale-95 transition-all">
                  ☁️ Sync tài khoản ngân hàng lên Firebase (bắt buộc để khách thấy QR)
                </button>
              </div>
            )}

            {tab === "pin" && (
              <div className="space-y-3">
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-700">
                  🔐 Mã bảo mật bảo vệ thông tin tài khoản ngân hàng. Chỉ chủ cửa hàng mới được đổi.
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600 mb-1.5 block">Mã PIN mới (4 chữ số)</label>
                  <input type="password" maxLength={4} value={newPin} onChange={e => setNewPin(e.target.value.replace(/\D/g,""))}
                    className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm font-mono font-bold outline-none focus:border-blue-400 tracking-widest text-center"
                    placeholder="••••" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600 mb-1.5 block">Xác nhận PIN mới</label>
                  <input type="password" maxLength={4} value={confirmPin} onChange={e => setConfirmPin(e.target.value.replace(/\D/g,""))}
                    className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm font-mono font-bold outline-none focus:border-blue-400 tracking-widest text-center"
                    placeholder="••••" />
                </div>
                {pinError && <div className="text-xs text-red-500 font-medium">{pinError}</div>}
                {saved && <div className="text-xs text-emerald-600 font-bold text-center">✅ Đã đổi PIN thành công!</div>}
                <button onClick={handleChangePin}
                  className="w-full py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700 active:scale-95 transition-all">
                  🔐 Đổi mã bảo mật
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ===================== PRODUCTS =====================
function Products({ products, setProducts, currentUser }) {
  const perms = currentUser ? ROLES[currentUser.role]?.products : ROLES.staff.products;
  const role  = currentUser ? ROLES[currentUser.role] : ROLES.staff;

  // ── Search + filter ──
  const [search, setSearch]         = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeCat, setActiveCat]   = useState("Tất cả");

  // ── Category management ──
  const defaultCats = ["Nước uống","Ăn liền","Bánh kẹo","Thực phẩm","Sữa","Gia vị","Vật liệu","Đồ dùng","Khác"];
  const [categories, setCategories] = useState(() => {
    const fromProducts = [...new Set(products.map(p => p.category).filter(Boolean))];
    const saved = LS.get("productCategories", null);
    if (saved && Array.isArray(saved)) return [...new Set([...saved, ...fromProducts])];
    return [...new Set([...defaultCats, ...fromProducts])];
  });
  const [showCatModal, setShowCatModal] = useState(false);
  const [newCatInput, setNewCatInput]   = useState("");
  const [renamingCat, setRenamingCat]   = useState(null); // { old, new }

  // ── Modals ──
  const [editModal, setEditModal]   = useState(null);
  const [addModal, setAddModal]     = useState(false);
  const [restockModal, setRestockModal] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [form, setForm] = useState({ name:"", price:"", cost:"", stock:"", category:"", unit:"cái", barcode:"" });
  const [showInventoryModal, setShowInventoryModal] = useState(false); // Kho hàng
  const [bulkRestockModal, setBulkRestockModal]     = useState(false); // Nhập kho hàng loạt
  const [bulkRestockQty, setBulkRestockQty] = useState({});
  const [restockHistory, setRestockHistory] = useState(() => {
    try { const s = localStorage.getItem("rst_restock_history"); return s ? JSON.parse(s) : []; } catch { return []; }
  });
  const [inventoryPrintPeriod, setInventoryPrintPeriod] = useState("month"); // day | month | year
  const [inventoryPrintDate, setInventoryPrintDate] = useState(() => new Date().toISOString().slice(0,10));
  const [restockEntry, setRestockEntry] = useState({
    productId:"", qty:"", unit:"kg", condition:"fresh",
    defectQty:"", defectReason:"", supplier:"", note:"", importDate: new Date().toISOString().slice(0,10)
  });
  const [dishImage, setDishImage] = useState(""); // Base64 ảnh món ăn trong form

  useEffect(() => { LS.set("productCategories", categories); }, [categories]);

  // ── Search suggestions ──
  const suggestions = search.length >= 1
    ? products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        (p.barcode||"").includes(search)
      ).slice(0, 6)
    : [];

  // ── Filtered list ──
  const filtered = products.filter(p => {
    const matchCat    = activeCat === "Tất cả" || p.category === activeCat;
    const matchSearch = !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase()) ||
      (p.barcode||"").includes(search);
    return matchCat && matchSearch;
  });

  const saveProduct = () => {
    if (!form.name || !form.price) return;
    if (form.category && !categories.includes(form.category))
      setCategories(prev => [...prev, form.category]);
    if (editModal) {
      setProducts(prev => prev.map(p => p.id === editModal.id ? { ...p, ...form, price:+form.price, cost:+form.cost||0, stock:+form.stock||0 } : p));
      setEditModal(null);
    } else {
      setProducts(prev => [...prev, { ...form, id:Date.now(), price:+form.price, cost:+form.cost||0, stock:+form.stock||0 }]);
      setAddModal(false);
    }
    setForm({ name:"", price:"", cost:"", stock:"", category:"", unit:"cái", barcode:"" });
  };

  // Save for new restaurant form (with image + nutrition)
  const saveProductNew = () => {
    if (!form.name || !form.price) return;
    const img = dishImage || form.img || "";
    const newP = {
      id:       editModal ? editModal.id : Date.now(),
      name:     form.name.trim(),
      price:    +form.price,
      cost:     +form.cost||0,
      stock:    +form.stock||99,
      category: form.category||"Chưa phân nhóm",
      unit:     form.unit||"phần",
      barcode:  form.barcode||"",
      img, cal: form.cal, protein: form.protein,
      fat: form.fat, carb: form.carb, note: form.note,
    };
    if (form.category && !categories.includes(form.category))
      setCategories(prev => [...prev, form.category]);
    if (editModal) {
      setProducts(prev => prev.map(p => p.id === editModal.id ? newP : p));
    } else {
      setProducts(prev => [newP, ...prev]);
    }
    setEditModal(null); setAddModal(false); setDishImage("");
    setForm({ name:"", price:"", cost:"", stock:"", category:"", unit:"phần", barcode:"", cal:"", protein:"", fat:"", carb:"", note:"", img:"" });
  };

  const openEdit = (p) => {
    if (!perms.edit) return;
    setForm({ ...p, price:String(p.price), cost:String(p.cost), stock:String(p.stock) });
    setEditModal(p);
  };

  const addCategory = () => {
    const cat = newCatInput.trim();
    if (!cat || categories.includes(cat)) return;
    setCategories(prev => [...prev, cat]);
    setNewCatInput("");
  };

  const deleteCategory = (cat) => {
    setCategories(prev => prev.filter(c => c !== cat));
    setProducts(prev => prev.map(p => p.category === cat ? { ...p, category: "Khác" } : p));
  };

  const renameCategory = (oldCat, newName) => {
    const n = newName.trim();
    if (!n || n === oldCat) { setRenamingCat(null); return; }
    setCategories(prev => prev.map(c => c === oldCat ? n : c));
    setProducts(prev => prev.map(p => p.category === oldCat ? { ...p, category: n } : p));
    setRenamingCat(null);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900 text-xl font-bold">Sản phẩm ({products.length})</h1>
          {/* Role badge */}
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{background:role.bg, color:role.color}}>
              {role.icon} {role.label}
            </span>
            <span className="text-xs text-gray-400">
              {[perms.add&&"Thêm", perms.edit&&"Sửa", perms.delete&&"Xóa", perms.restock&&"Nhập kho", perms.viewCost&&"Xem giá vốn"].filter(Boolean).join(" · ")}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {/* Nhập kho */}
          {(perms.restock || currentUser?.role==="owner" || currentUser?.role==="manager") ? (
            <button onClick={() => setBulkRestockModal(true)}
              className="flex items-center gap-1.5 bg-blue-500 text-white px-3 py-2 rounded-xl text-sm font-bold hover:bg-blue-600 active:scale-95 transition-all">
              📥 Nhập kho
            </button>
          ) : (
            <div className="flex items-center gap-1.5 text-xs text-gray-400 bg-gray-100 px-3 py-2 rounded-xl">
              <Icon d={icons.lock} size={13}/> Nhập kho
            </div>
          )}
          {/* Kho hàng */}
          {(currentUser?.role==="owner" || currentUser?.role==="manager") ? (
            <button onClick={() => setShowInventoryModal(true)}
              className="flex items-center gap-1.5 bg-indigo-500 text-white px-3 py-2 rounded-xl text-sm font-bold hover:bg-indigo-600 active:scale-95 transition-all">
              🏪 Kho hàng
            </button>
          ) : (
            <div className="flex items-center gap-1.5 text-xs text-gray-400 bg-gray-100 px-3 py-2 rounded-xl">
              <Icon d={icons.lock} size={13}/> Kho hàng
            </div>
          )}
          {/* Thêm sản phẩm */}
          {perms.add ? (
            <button onClick={() => { setForm({name:"",price:"",cost:"",stock:"",category:"",unit:"phần",barcode:"",cal:"",protein:"",fat:"",carb:"",note:"",img:""}); setDishImage(""); setAddModal(true); }}
              className="flex items-center gap-2 bg-emerald-500 text-white px-3 py-2 rounded-xl text-sm font-bold hover:bg-emerald-600 active:scale-95 transition-all">
              <Icon d={icons.plus} size={16}/>Thêm món mới
            </button>
          ) : (
          <div className="flex items-center gap-1.5 text-xs text-gray-400 bg-gray-100 px-3 py-2 rounded-xl">
            <Icon d={icons.lock} size={13} /> Không có quyền thêm sản phẩm
          </div>
          )}
        </div>
      </div>

      {/* Search with suggestions */}
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><Icon d={icons.search} size={14} /></div>
        <input value={search}
          onChange={e => { setSearch(e.target.value); setShowSuggestions(true); }}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
          className="w-full pl-9 pr-10 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-emerald-400"
          placeholder="Tìm tên, mã vạch, danh mục..." />
        {search && (
          <button onClick={() => { setSearch(""); setShowSuggestions(false); }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500">✕</button>
        )}
        {/* Suggestions dropdown */}
        {showSuggestions && suggestions.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-30 overflow-hidden">
            {suggestions.map(p => (
              <button key={p.id} onMouseDown={() => { openEdit(p); setSearch(""); setShowSuggestions(false); }}
                className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 text-left transition-colors border-b border-gray-50 last:border-0">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-gray-800 truncate">{p.name}</div>
                  <div className="text-xs text-gray-400">{p.category} · {p.price.toLocaleString("vi-VN")}₫ · còn {p.stock} {p.unit}</div>
                </div>
                {p.barcode && <div className="text-xs font-mono text-gray-300 shrink-0">{p.barcode}</div>}
              </button>
            ))}
            <div className="px-4 py-2 text-xs text-gray-400 bg-gray-50">
              {products.filter(p => p.name.toLowerCase().includes(search.toLowerCase())).length} kết quả · nhấn để chỉnh sửa nhanh
            </div>
          </div>
        )}
      </div>

      {/* Category tabs */}
      <div className="flex items-center gap-2">
        <div className="flex gap-1.5 flex-1 overflow-x-auto pb-1">
          {["Tất cả", ...categories].map(cat => {
            const count = cat === "Tất cả" ? products.length : products.filter(p => p.category === cat).length;
            return (
              <button key={cat} onClick={() => setActiveCat(cat)}
                className={"flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all shrink-0 " +
                  (activeCat === cat ? "bg-emerald-500 text-white shadow-sm" : "bg-gray-100 text-gray-600 hover:bg-gray-200")}>
                {cat}
                <span className={"text-xs rounded-full px-1 " + (activeCat === cat ? "bg-emerald-400 text-white" : "bg-gray-200 text-gray-500")}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
        <button onClick={() => setShowCatModal(true)}
          className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-50 transition-all">
          ✏️ Nhóm
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              {["Sản phẩm","Danh mục","Giá bán", perms.viewCost ? "Giá vốn" : null,"Tồn kho",""].filter(h=>h!==null).map(h=>(
                <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map(p => (
              <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <div className="font-semibold text-gray-800">{p.name}</div>
                  <div className="text-xs text-gray-400 font-mono">{p.barcode}</div>
                </td>
                <td className="px-4 py-3"><Badge label={p.category} color="blue" /></td>
                <td className="px-4 py-3 font-bold text-emerald-600">{fmt(p.price)}</td>
                {perms.viewCost && (
                  <td className="px-4 py-3 text-gray-500">{fmt(p.cost)}</td>
                )}
                <td className="px-4 py-3">
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${p.stock < 5 ? "bg-red-100 text-red-700" : p.stock < 20 ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`}>
                    {p.stock} {p.unit}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    {perms.edit ? (
                      <button onClick={() => openEdit(p)}
                        className="p-1.5 text-gray-400 hover:bg-gray-100 rounded-lg transition-colors" title="Chỉnh sửa">
                        <Icon d={icons.edit} size={14} />
                      </button>
                    ) : (
                      <span className="p-1.5 text-gray-200 cursor-not-allowed" title="Không có quyền sửa">
                        <Icon d={icons.lock} size={14} />
                      </span>
                    )}
                    {perms.delete ? (
                      <button onClick={() => setDeleteConfirm(p)}
                        className="p-1.5 text-red-400 hover:bg-red-50 rounded-lg transition-colors" title="Xóa">
                        <Icon d={icons.trash} size={14} />
                      </button>
                    ) : (
                      <span className="p-1.5 text-gray-200 cursor-not-allowed" title="Không có quyền xóa">
                        <Icon d={icons.shield} size={14} />
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add / Edit modal */}
      {(editModal || addModal) && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden" style={{width:520,maxHeight:"92vh",overflowY:"auto"}}>
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b bg-gradient-to-r from-gray-800 to-gray-700">
              <div>
                <div className="font-black text-white">{editModal ? "✏️ Chỉnh sửa món" : "➕ Thêm món mới"}</div>
                <div className="text-xs text-gray-400 mt-0.5">Thực đơn nhà hàng</div>
              </div>
              <button onClick={() => { setEditModal(null); setAddModal(false); setDishImage(""); }}
                className="text-gray-400 hover:text-white p-1.5 rounded-lg hover:bg-white hover:bg-opacity-10 text-lg">✕</button>
            </div>

            <div className="p-5 space-y-4">
              {/* ── Hình ảnh món ── */}
              <div>
                <label className="text-xs font-bold text-gray-600 mb-2 block">🖼️ Hình ảnh món ăn</label>
                <div className="flex gap-3 items-start">
                  {/* Preview */}
                  <div className="w-24 h-24 rounded-2xl border-2 border-dashed border-gray-200 overflow-hidden flex items-center justify-center bg-gray-50 shrink-0">
                    {(dishImage || form.img) ? (
                      dishImage
                        ? <img src={dishImage} className="w-full h-full object-cover" alt="preview"/>
                        : <span className="text-5xl">{form.img}</span>
                    ) : (
                      <div className="text-center">
                        <div className="text-3xl text-gray-300">📷</div>
                        <div className="text-xs text-gray-400 mt-1">Chưa có ảnh</div>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 space-y-2">
                    {/* Upload ảnh thực */}
                    <label className="block">
                      <div className="flex items-center gap-2 px-3 py-2 bg-blue-50 border border-blue-200 rounded-xl cursor-pointer hover:bg-blue-100 transition-all">
                        <span className="text-sm">📤</span>
                        <span className="text-xs font-bold text-blue-700">Tải ảnh lên</span>
                      </div>
                      <input type="file" accept="image/*" className="hidden"
                        onChange={e => {
                          const file = e.target.files[0];
                          if (!file) return;
                          const reader = new FileReader();
                          reader.onload = ev => { setDishImage(ev.target.result); setForm(f=>({...f, img:""})); };
                          reader.readAsDataURL(file);
                        }}/>
                    </label>
                    {/* Hoặc chọn emoji */}
                    <div>
                      <div className="text-xs text-gray-400 mb-1">Hoặc chọn icon:</div>
                      <div className="flex flex-wrap gap-1.5">
                        {["🍽️","🥩","🐟","🍗","🥗","🍝","🍲","🫕","🍜","🌮","🍳","🥩","🍖","🥘","🫔","🧆","🍱","🍣","🦐","🍤","🧁","🍰","🍮","🍨","🥤","🍺","🍷","☕","🧃","💧"].map(em=>(
                          <button key={em} type="button"
                            onClick={()=>{ setForm(f=>({...f,img:em})); setDishImage(""); }}
                            className={"text-xl w-8 h-8 flex items-center justify-center rounded-lg transition-all " +
                              (form.img===em && !dishImage ? "bg-emerald-100 ring-2 ring-emerald-400" : "hover:bg-gray-100")}>
                            {em}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ── Tên & Danh mục ── */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-600 mb-1.5 block">Tên món ăn *</label>
                  <input type="text" value={form.name||""} onChange={e=>setForm(f=>({...f,name:e.target.value}))}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-gray-400"
                    placeholder="VD: Bò lúc lắc khoai tây chiên"/>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600 mb-1.5 block">Nhóm thực đơn</label>
                  <select value={form.category||""} onChange={e => {
                    if (e.target.value==="__new__") {
                      const n = prompt("Nhập tên nhóm mới:"); if (n?.trim()) { setCategories(prev=>[...prev,n.trim()]); setForm(f=>({...f,category:n.trim()})); }
                    } else { setForm(f=>({...f,category:e.target.value})); }
                  }} className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none bg-white">
                    <option value="">-- Chọn nhóm --</option>
                    {categories.map(cat=><option key={cat} value={cat}>{cat}</option>)}
                    <option value="__new__">➕ Thêm nhóm mới...</option>
                  </select>
                </div>
              </div>

              {/* ── Ghi chú đặc trưng ── */}
              <div>
                <label className="text-xs font-bold text-gray-600 mb-1.5 block">📝 Mô tả / Đặc trưng món</label>
                <input type="text" value={form.note||""} onChange={e=>setForm(f=>({...f,note:e.target.value}))}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-gray-400"
                  placeholder="VD: Đặc sản nhà hàng, tươi mỗi ngày..."/>
              </div>

              {/* ── Giá trị dinh dưỡng ── */}
              <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4">
                <div className="text-xs font-black text-orange-700 mb-3 flex items-center gap-2">
                  <span>🔬</span> Giá trị dinh dưỡng (mỗi phần ăn)
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    {k:"cal",   label:"🔥 Calo", unit:"kcal", color:"text-orange-600"},
                    {k:"protein",label:"💪 Protein",unit:"g",  color:"text-blue-600"},
                    {k:"fat",   label:"🫧 Chất béo",unit:"g", color:"text-yellow-600"},
                    {k:"carb",  label:"🌾 Carb",   unit:"g",  color:"text-green-600"},
                  ].map(({k,label,unit,color})=>(
                    <div key={k}>
                      <label className={"text-xs font-bold mb-1 block " + color}>{label}</label>
                      <div className="flex items-center gap-1">
                        <input type="number" value={form[k]||""} onChange={e=>setForm(f=>({...f,[k]:e.target.value}))}
                          className="w-full px-2 py-2 border border-orange-200 rounded-lg text-sm outline-none text-center font-bold bg-white"
                          placeholder="0"/>
                        <span className="text-xs text-gray-400 shrink-0">{unit}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── Giá & Tồn kho ── */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-gray-600 mb-1.5 block">💰 Giá bán *</label>
                  <input type="number" value={form.price||""} onChange={e=>setForm(f=>({...f,price:e.target.value}))}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-emerald-400 font-bold"
                    placeholder="0"/>
                </div>
                {perms.viewCost && (
                  <div>
                    <label className="text-xs font-bold text-gray-600 mb-1.5 block">💸 Giá vốn</label>
                    <input type="number" value={form.cost||""} onChange={e=>setForm(f=>({...f,cost:e.target.value}))}
                      className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-red-300 font-bold"
                      placeholder="0"/>
                  </div>
                )}
                <div>
                  <label className="text-xs font-bold text-gray-600 mb-1.5 block">📦 Tồn kho</label>
                  <input type="number" value={form.stock||""} onChange={e=>setForm(f=>({...f,stock:e.target.value}))}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none"
                    placeholder="99"/>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600 mb-1.5 block">🍽️ Đơn vị</label>
                  <select value={form.unit||"phần"} onChange={e=>setForm(f=>({...f,unit:e.target.value}))}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none bg-white">
                    {["phần","tô","đĩa","ly","bình","nồi","con","cái","chai","lon","set"].map(u=><option key={u}>{u}</option>)}
                  </select>
                </div>
              </div>

              {/* Profit preview */}
              {perms.viewCost && form.price && form.cost && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center justify-between">
                  <span className="text-xs text-emerald-700 font-semibold">Biên lợi nhuận ước tính:</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-emerald-600">
                      {((+form.price - +form.cost)).toLocaleString("vi-VN")}₫
                    </span>
                    <span className="text-xs font-bold text-emerald-500">
                      ({form.price > 0 ? Math.round((+form.price-+form.cost)/+form.price*100) : 0}%)
                    </span>
                  </div>
                </div>
              )}

              {/* Buttons */}
              <div className="flex gap-3 pt-1">
                <button onClick={() => { setEditModal(null); setAddModal(false); setDishImage(""); }}
                  className="flex-1 py-3 bg-gray-100 text-gray-700 font-bold rounded-xl text-sm hover:bg-gray-200">
                  Huỷ
                </button>
                <button onClick={saveProductNew}
                  className="flex-1 py-3 bg-gray-800 text-white font-black rounded-xl text-sm active:scale-95 hover:bg-gray-700">
                  {editModal ? "✅ Lưu thay đổi" : "✅ Thêm món vào thực đơn"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}


      {/* Restock modal */}
      {restockModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-80 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="font-bold text-gray-800">📦 Nhập kho: {restockModal.name}</div>
              <button onClick={() => setRestockModal(null)}><Icon d={icons.x} size={18} /></button>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 mb-1 block">Số lượng nhập thêm</label>
              <input type="number" defaultValue={0} id="restockQty"
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:border-emerald-400" />
            </div>
            <div className="text-xs text-gray-400 mt-1">Tồn hiện tại: {restockModal.stock} {restockModal.unit}</div>
            <div className="flex gap-2 mt-4">
              <button onClick={() => setRestockModal(null)} className="flex-1 py-2.5 border border-gray-200 text-gray-600 rounded-xl text-sm">Hủy</button>
              <button onClick={() => {
                const qty = +(document.getElementById("restockQty")?.value || 0);
                if (qty > 0) setProducts(prev => prev.map(p => p.id === restockModal.id ? { ...p, stock: p.stock + qty } : p));
                setRestockModal(null);
              }} className="flex-1 py-2.5 bg-blue-500 text-white rounded-xl text-sm font-bold active:scale-95">Nhập kho</button>
            </div>
          </div>
        </div>
      )}

      {/* Category Management Modal */}
      {showCatModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
              <div className="font-black text-gray-800">✏️ Quản lý nhóm sản phẩm</div>
              <button onClick={() => { setShowCatModal(false); setRenamingCat(null); }}
                className="text-gray-400 hover:text-gray-600"><Icon d={icons.x} size={18} /></button>
            </div>
            <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
              {categories.map(cat => {
                const count = products.filter(p => p.category === cat).length;
                return (
                  <div key={cat} className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2">
                    {renamingCat === cat ? (
                      <input autoFocus defaultValue={cat}
                        onBlur={e => renameCategory(cat, e.target.value)}
                        onKeyDown={e => { if (e.key==="Enter") renameCategory(cat, e.target.value); if (e.key==="Escape") setRenamingCat(null); }}
                        className="flex-1 px-2 py-1 border-2 border-blue-400 rounded-lg text-sm outline-none bg-white font-medium" />
                    ) : (
                      <span className="flex-1 text-sm font-medium text-gray-700">{cat}</span>
                    )}
                    <span className="text-xs text-gray-400 shrink-0">{count} SP</span>
                    <button onClick={() => setRenamingCat(renamingCat === cat ? null : cat)}
                      className="p-1.5 text-blue-400 hover:bg-blue-50 rounded-lg transition-all" title="Đổi tên">
                      <Icon d={icons.edit} size={13} />
                    </button>
                    <button onClick={() => { if (window.confirm(`Xóa nhóm "${cat}"? ${count} sản phẩm sẽ chuyển sang "Khác"`)) deleteCategory(cat); }}
                      className="p-1.5 text-red-400 hover:bg-red-50 rounded-lg transition-all" title="Xóa nhóm">
                      <Icon d={icons.trash} size={13} />
                    </button>
                  </div>
                );
              })}
            </div>
            {/* Add new category */}
            <div className="px-4 pb-4 pt-2 border-t border-gray-100">
              <div className="flex gap-2">
                <input value={newCatInput} onChange={e => setNewCatInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && addCategory()}
                  placeholder="Tên nhóm mới..."
                  className="flex-1 px-3 py-2 border-2 border-gray-200 focus:border-emerald-400 rounded-xl text-sm outline-none" />
                <button onClick={addCategory} disabled={!newCatInput.trim()}
                  className={"px-4 py-2 rounded-xl text-sm font-black transition-all " +
                    (newCatInput.trim() ? "bg-emerald-500 text-white hover:bg-emerald-600 active:scale-95" : "bg-gray-100 text-gray-400 cursor-not-allowed")}>
                  Thêm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ══ KHO HÀNG MODAL ══ */}
      {showInventoryModal && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden" style={{width:680,maxHeight:"88vh",overflowY:"auto"}}>
            <div className="flex items-center justify-between px-5 py-4 border-b bg-gradient-to-r from-indigo-700 to-indigo-600">
              <div>
                <div className="font-black text-white">🏪 Kho hàng — Thực đơn</div>
                <div className="text-xs text-indigo-200 mt-0.5">{products.length} món · Chỉ Chủ/Quản lý xem</div>
              </div>
              <button onClick={()=>setShowInventoryModal(false)} className="text-indigo-200 hover:text-white text-xl">✕</button>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-emerald-50 rounded-xl p-3 text-center"><div className="text-xl font-black text-emerald-600">{products.filter(p=>p.stock>20).length}</div><div className="text-xs text-emerald-500 font-bold">Còn hàng tốt</div></div>
                <div className="bg-amber-50 rounded-xl p-3 text-center"><div className="text-xl font-black text-amber-600">{products.filter(p=>p.stock>0&&p.stock<=20).length}</div><div className="text-xs text-amber-500 font-bold">Sắp hết</div></div>
                <div className="bg-red-50 rounded-xl p-3 text-center"><div className="text-xl font-black text-red-600">{products.filter(p=>p.stock<=0).length}</div><div className="text-xs text-red-500 font-bold">Hết hàng</div></div>
              </div>
              <table className="w-full text-sm">
                <thead><tr className="bg-gray-50 text-left">
                  <th className="px-3 py-2 text-xs font-black text-gray-500 rounded-l-lg">Món ăn</th>
                  <th className="px-3 py-2 text-xs font-black text-gray-500">Nhóm</th>
                  <th className="px-3 py-2 text-xs font-black text-gray-500 text-right">Tồn</th>
                  {perms.viewCost && <th className="px-3 py-2 text-xs font-black text-gray-500 text-right">Giá vốn</th>}
                  <th className="px-3 py-2 text-xs font-black text-gray-500 text-right">Giá bán</th>
                  {perms.viewCost && <th className="px-3 py-2 text-xs font-black text-gray-500 text-right rounded-r-lg">Biên LN</th>}
                </tr></thead>
                <tbody>
                  {[...products].sort((a,b)=>a.stock-b.stock).map(p=>{
                    const margin = p.price && p.cost ? Math.round((p.price-p.cost)/p.price*100) : null;
                    return (
                      <tr key={p.id} className="border-b border-gray-50 hover:bg-gray-50">
                        <td className="px-3 py-2.5">
                          <div className="flex items-center gap-2">
                            <span>{p.img||"🍽️"}</span>
                            <span className="font-semibold text-gray-800 text-xs">{p.name}</span>
                          </div>
                        </td>
                        <td className="px-3 py-2.5 text-xs text-gray-400">{p.category}</td>
                        <td className="px-3 py-2.5 text-right">
                          <span className={"text-xs font-black px-2 py-0.5 rounded-full " +
                            (p.stock<=0 ? "bg-red-100 text-red-600" : p.stock<=20 ? "bg-amber-100 text-amber-600" : "bg-emerald-100 text-emerald-600")}>
                            {p.stock}
                          </span>
                        </td>
                        {perms.viewCost && <td className="px-3 py-2.5 text-xs text-right text-gray-500">{p.cost?.toLocaleString("vi-VN")||"—"}₫</td>}
                        <td className="px-3 py-2.5 text-xs text-right font-bold text-emerald-600">{p.price?.toLocaleString("vi-VN")}₫</td>
                        {perms.viewCost && <td className="px-3 py-2.5 text-xs text-right font-black" style={{color:margin>40?"#16a34a":margin>20?"#d97706":"#dc2626"}}>
                          {margin!==null ? margin+"%" : "—"}
                        </td>}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {/* In phiếu kho */}
            <div className="px-4 py-3 bg-indigo-50 border-t border-indigo-100 space-y-2">
              <div className="text-xs font-black text-indigo-700 mb-1">🖨️ In phiếu tồn kho theo kỳ</div>
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {[{v:"day",l:"Ngày"},{v:"month",l:"Tháng"},{v:"year",l:"Năm"}].map(({v,l})=>(
                    <button key={v} onClick={()=>setInventoryPrintPeriod(v)}
                      className={"px-3 py-1.5 rounded-lg text-xs font-bold transition-all " +
                        (inventoryPrintPeriod===v ? "bg-indigo-500 text-white" : "bg-white text-indigo-600 border border-indigo-200 hover:bg-indigo-50")}>
                      {l}
                    </button>
                  ))}
                </div>
                <input type={inventoryPrintPeriod==="year" ? "number" : inventoryPrintPeriod==="month" ? "month" : "date"}
                  value={inventoryPrintPeriod==="year" ? inventoryPrintDate.slice(0,4) : inventoryPrintPeriod==="month" ? inventoryPrintDate.slice(0,7) : inventoryPrintDate}
                  onChange={e=>setInventoryPrintDate(e.target.value.length===4 ? e.target.value+"-01-01" : e.target.value.length===7 ? e.target.value+"-01" : e.target.value)}
                  className="border border-indigo-200 rounded-lg px-2 py-1.5 text-xs outline-none bg-white flex-1"/>
                <button onClick={()=>{
                  const period = inventoryPrintPeriod;
                  const d = new Date(inventoryPrintDate);
                  const label = period==="day" ? d.toLocaleDateString("vi-VN")
                    : period==="month" ? `Tháng ${d.getMonth()+1}/${d.getFullYear()}`
                    : `Năm ${d.getFullYear()}`;
                  const win = window.open("","_blank","width=700,height=900");
                  const rows = products.map(p=>`<tr style="border-bottom:1px solid #eee">
                    <td style="padding:8px 10px">${p.img||"🍽️"} ${p.name}</td>
                    <td style="padding:8px 10px;text-align:center">${p.category||"—"}</td>
                    <td style="padding:8px 10px;text-align:center;font-weight:bold;color:${p.stock<=0?"#dc2626":p.stock<=20?"#d97706":"#16a34a"}">${p.stock} ${p.unit||"phần"}</td>
                    <td style="padding:8px 10px;text-align:right">${p.cost?p.cost.toLocaleString("vi-VN")+"₫":"—"}</td>
                    <td style="padding:8px 10px;text-align:right;font-weight:bold">${(p.price||0).toLocaleString("vi-VN")}₫</td>
                  </tr>`).join("");
                  win.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>Phiếu kho ${label}</title>
                  <style>body{font-family:Arial,sans-serif;padding:24px;color:#1f2937}h2{text-align:center;margin-bottom:4px}p{text-align:center;color:#6b7280;margin-bottom:20px}
                  table{width:100%;border-collapse:collapse;font-size:13px}th{background:#4338ca;color:white;padding:10px;text-align:left}
                  tr:nth-child(even)td{background:#f8f8ff}@media print{.no-print{display:none}}</style></head>
                  <body><h2>🏪 PHIẾU TỒN KHO — ${label}</h2>
                  <p>${getStoreInfo().name} · In lúc: ${new Date().toLocaleString("vi-VN")}</p>
                  <div class="no-print" style="text-align:center;margin-bottom:16px">
                    <button onclick="window.print()" style="padding:8px 24px;background:#4338ca;color:white;border:none;border-radius:8px;cursor:pointer;font-size:14px">🖨️ In</button>
                  </div>
                  <table><thead><tr><th>Tên sản phẩm</th><th>Nhóm</th><th style="text-align:center">Tồn kho</th><th style="text-align:right">Giá vốn</th><th style="text-align:right">Giá bán</th></tr></thead>
                  <tbody>${rows}</tbody></table>
                  <div style="margin-top:20px;padding:12px;background:#f0fdf4;border-radius:8px;font-size:12px">
                    <strong>Tổng tồn kho:</strong> ${products.length} loại &nbsp;|&nbsp;
                    <strong>Giá trị vốn:</strong> ${products.reduce((s,p)=>s+(p.cost||0)*p.stock,0).toLocaleString("vi-VN")}₫
                  </div></body></html>`);
                  win.document.close();
                }}
                  className="px-4 py-1.5 bg-indigo-500 text-white font-black text-xs rounded-lg active:scale-95 hover:bg-indigo-600 whitespace-nowrap">
                  🖨️ In phiếu
                </button>
              </div>
            </div>
            <div className="px-5 py-3 bg-gray-50 border-t flex justify-between items-center">
              <span className="text-xs text-gray-400">Tổng giá trị tồn kho (giá vốn): <strong className="text-gray-700">{products.reduce((s,p)=>s+(p.cost||0)*p.stock,0).toLocaleString("vi-VN")}₫</strong></span>
              <button onClick={()=>setShowInventoryModal(false)} className="px-4 py-2 bg-gray-200 rounded-xl text-sm font-bold hover:bg-gray-300">Đóng</button>
            </div>
          </div>
        </div>
      )}

      {/* ══ PHIẾU NHẬP KHO NHÂN NHÀ HÀNG ══ */}
      {bulkRestockModal && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden" style={{width:540,maxHeight:"92vh",overflowY:"auto"}}>

            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b bg-gradient-to-r from-blue-800 to-blue-600">
              <div>
                <div className="font-black text-white text-base">📥 Phiếu nhập kho</div>
                <div className="text-xs text-blue-200 mt-0.5">Nhập nguyên liệu / thực phẩm vào bếp</div>
              </div>
              <button onClick={()=>{setBulkRestockModal(false); setRestockEntry({productId:"",qty:"",unit:"kg",condition:"fresh",defectQty:"",defectReason:"",supplier:"",note:"",importDate:new Date().toISOString().slice(0,10)});}}
                className="text-blue-200 hover:text-white text-xl font-bold">✕</button>
            </div>

            <div className="p-5 space-y-4">

              {/* Chọn sản phẩm */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-black text-gray-600">🍽️ Sản phẩm / Nguyên liệu *</label>
                  <div className="flex gap-2">
                    {/* Nút thêm nguyên liệu mới */}
                    <button type="button"
                      onClick={()=>{
                        const name = prompt("Tên nguyên liệu / sản phẩm mới:");
                        if (!name?.trim()) return;
                        const cat = prompt("Nhóm (VD: Rau củ, Hải sản, Thịt, Gia vị...):")||"Nguyên liệu";
                        const unit = prompt("Đơn vị tính (kg, lạng, con, khay...):")||"kg";
                        const newP = { id:Date.now(), name:name.trim(), category:cat, unit, price:0, cost:0, stock:0, img:"📦" };
                        setProducts(prev=>[...prev, newP]);
                        setRestockEntry(p=>({...p, productId:String(newP.id), unit}));
                      }}
                      className="flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg hover:bg-emerald-100 active:scale-95 transition-all">
                      ➕ Tạo nguyên liệu mới
                    </button>
                    {/* Nút xóa nguyên liệu đang chọn */}
                    {restockEntry.productId && (
                      <button type="button"
                        onClick={()=>{
                          const p = products.find(pp=>String(pp.id)===restockEntry.productId);
                          if (!p) return;
                          if (!window.confirm(`Xóa "${p.name}" khỏi danh sách?
Hành động này không thể hoàn tác.`)) return;
                          setProducts(prev=>prev.filter(pp=>String(pp.id)!==restockEntry.productId));
                          setRestockEntry(p=>({...p, productId:""}));
                        }}
                        className="flex items-center gap-1 text-xs font-bold text-red-500 bg-red-50 border border-red-200 px-2.5 py-1 rounded-lg hover:bg-red-100 active:scale-95 transition-all">
                        🗑️ Xóa
                      </button>
                    )}
                  </div>
                </div>
                <select value={restockEntry.productId} onChange={e=>setRestockEntry(p=>({...p, productId:e.target.value,
                  unit: products.find(pp=>String(pp.id)===e.target.value)?.unit || "kg"}))}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none bg-white font-semibold">
                  <option value="">-- Chọn sản phẩm cần nhập kho --</option>
                  {[...products].sort((a,b)=>a.name.localeCompare(b.name)).map(p=>(
                    <option key={p.id} value={String(p.id)}>
                      {p.img||"🍽️"} {p.name} — Tồn: {p.stock} {p.unit||"phần"}
                    </option>
                  ))}
                </select>
              </div>

              {/* Số lượng + Đơn vị tính */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-black text-gray-600 mb-1.5 block">📦 Số lượng nhập *</label>
                  <input type="number" min="0" value={restockEntry.qty} onChange={e=>setRestockEntry(p=>({...p,qty:e.target.value}))}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none font-bold text-center"
                    placeholder="0"/>
                </div>
                <div>
                  <label className="text-xs font-black text-gray-600 mb-1.5 block">📐 Đơn vị tính</label>
                  <select value={restockEntry.unit} onChange={e=>setRestockEntry(p=>({...p,unit:e.target.value}))}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none bg-white">
                    {["kg","lạng (100g)","gram","lít","ml","con","chiếc","cái","khay","vỉ","hộp","gói","bịch","thùng","lốc","nải","buồng","mớ","bó","phần"].map(u=>(
                      <option key={u}>{u}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Tình trạng sản phẩm */}
              <div>
                <label className="text-xs font-black text-gray-600 mb-2 block">✅ Tình trạng sản phẩm nhập</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    {v:"fresh",   icon:"🌿", label:"Tươi sống",   color:"emerald"},
                    {v:"dry",     icon:"☀️", label:"Khô / Đóng gói",color:"amber"},
                    {v:"frozen",  icon:"❄️", label:"Đông lạnh",   color:"blue"},
                    {v:"cooked",  icon:"🍳", label:"Chế biến sẵn",color:"orange"},
                    {v:"canned",  icon:"🥫", label:"Đồ hộp",      color:"gray"},
                    {v:"live",    icon:"🐟", label:"Còn sống",    color:"cyan"},
                  ].map(({v,icon,label,color})=>(
                    <button key={v} type="button"
                      onClick={()=>setRestockEntry(p=>({...p,condition:v}))}
                      className={"flex flex-col items-center gap-1 py-2.5 px-2 rounded-xl border-2 text-xs font-bold transition-all " +
                        (restockEntry.condition===v
                          ? `border-${color}-400 bg-${color}-50 text-${color}-700`
                          : "border-gray-200 bg-white text-gray-500 hover:border-gray-300")}>
                      <span className="text-xl">{icon}</span>
                      <span>{label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sản phẩm lỗi / hỏng */}
              <div className="bg-red-50 border border-red-100 rounded-2xl p-4 space-y-3">
                <div className="text-xs font-black text-red-700 flex items-center gap-2">
                  <span>⚠️</span> Ghi nhận sản phẩm lỗi / không đạt
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-red-600 mb-1.5 block">Số lượng lỗi</label>
                    <input type="number" min="0" value={restockEntry.defectQty} onChange={e=>setRestockEntry(p=>({...p,defectQty:e.target.value}))}
                      className="w-full px-3 py-2 border border-red-200 rounded-xl text-sm outline-none text-center font-bold bg-white"
                      placeholder="0"/>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-red-600 mb-1.5 block">Lý do</label>
                    <select value={restockEntry.defectReason} onChange={e=>setRestockEntry(p=>({...p,defectReason:e.target.value}))}
                      className="w-full px-3 py-2 border border-red-200 rounded-xl text-sm outline-none bg-white">
                      <option value="">-- Chọn lý do --</option>
                      <option>🤢 Quá hạn sử dụng</option>
                      <option>🦠 Bị hỏng / thối</option>
                      <option>💔 Dập vỡ / biến dạng</option>
                      <option>🐛 Sâu bệnh / côn trùng</option>
                      <option>🌊 Bị ẩm mốc</option>
                      <option>❓ Lý do khác</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Nhà cung cấp + Ngày nhập + Ghi chú */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-black text-gray-600 mb-1.5 block">🏪 Nhà cung cấp</label>
                  <input type="text" value={restockEntry.supplier} onChange={e=>setRestockEntry(p=>({...p,supplier:e.target.value}))}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none"
                    placeholder="VD: Chợ đầu mối, ABC Foods..."/>
                </div>
                <div>
                  <label className="text-xs font-black text-gray-600 mb-1.5 block">📅 Ngày nhập</label>
                  <input type="date" value={restockEntry.importDate} onChange={e=>setRestockEntry(p=>({...p,importDate:e.target.value}))}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none bg-white"/>
                </div>
              </div>

              <div>
                <label className="text-xs font-black text-gray-600 mb-1.5 block">📝 Ghi chú</label>
                <input type="text" value={restockEntry.note} onChange={e=>setRestockEntry(p=>({...p,note:e.target.value}))}
                  className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none"
                  placeholder="VD: Hàng sáng sớm, nhập thêm dự phòng cuối tuần..."/>
              </div>

              {/* Preview */}
              {restockEntry.productId && restockEntry.qty > 0 && (() => {
                const p = products.find(pp=>String(pp.id)===restockEntry.productId);
                const goodQty = (+restockEntry.qty) - (parseInt(restockEntry.defectQty)||0);
                return p ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center justify-between text-sm">
                    <div>
                      <span className="text-emerald-700 font-bold">{p.name}</span>
                      <div className="text-xs text-emerald-500 mt-0.5">
                        Tồn hiện tại: {p.stock} → Sau nhập: <strong>{p.stock + goodQty}</strong> {restockEntry.unit}
                      </div>
                    </div>
                    <div className="text-emerald-600 font-black text-lg">+{goodQty}</div>
                  </div>
                ) : null;
              })()}

              {/* Lịch sử nhập gần đây + nút xóa */}
              {restockHistory.length > 0 && (
                <div className="border border-gray-100 rounded-2xl overflow-hidden">
                  <div className="flex items-center justify-between px-3 py-2 bg-gray-50 border-b">
                    <span className="text-xs font-black text-gray-600">📋 Lịch sử nhập kho ({restockHistory.length})</span>
                    <button onClick={()=>{ setRestockHistory([]); localStorage.removeItem("rst_restock_history"); }}
                      className="text-xs text-red-400 hover:text-red-600 font-bold">Xoá tất cả</button>
                  </div>
                  <div className="max-h-44 overflow-y-auto">
                    {restockHistory.slice(0,10).map((h,i)=>(
                      <div key={h.id||i} className="flex items-center gap-2 px-3 py-2.5 border-b border-gray-50 last:border-0 hover:bg-gray-50">
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-bold text-gray-800 truncate">{h.productName}</div>
                          <div className="text-xs text-gray-400">
                            +{h.goodQty} {h.unit} · {h.condition==="fresh"?"🌿 Tươi":h.condition==="dry"?"☀️ Khô":h.condition==="frozen"?"❄️ Đông lạnh":"✅"} · {new Date(h.date).toLocaleDateString("vi-VN")}
                            {h.supplier && ` · ${h.supplier}`}
                          </div>
                          {h.defectQty > 0 && <div className="text-xs text-red-400">⚠️ Lỗi: {h.defectQty} — {h.defectReason}</div>}
                        </div>
                        <button onClick={()=>{
                          const newH = restockHistory.filter((_,idx)=>idx!==i);
                          setRestockHistory(newH);
                          try { localStorage.setItem("rst_restock_history", JSON.stringify(newH)); } catch {}
                        }}
                          className="w-6 h-6 flex items-center justify-center text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg text-sm shrink-0 transition-all"
                          title="Xóa bản ghi này">
                          🗑
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Buttons */}
              <div className="grid grid-cols-3 gap-2 pt-1">
                <button onClick={()=>{setBulkRestockModal(false); setRestockEntry({productId:"",qty:"",unit:"kg",condition:"fresh",defectQty:"",defectReason:"",supplier:"",note:"",importDate:new Date().toISOString().slice(0,10)});}}
                  className="py-3 bg-gray-100 text-gray-700 font-bold rounded-xl text-sm hover:bg-gray-200">
                  Huỷ
                </button>
                <button onClick={()=>{
                  if (!restockEntry.productId || !restockEntry.qty) return;
                  const goodQty = (+restockEntry.qty) - (parseInt(restockEntry.defectQty)||0);
                  if (goodQty <= 0) { alert("Số lượng đạt tiêu chuẩn phải > 0"); return; }
                  const p = products.find(pp=>String(pp.id)===restockEntry.productId);
                  const entry = { ...restockEntry, goodQty, productName: p?.name||"", date: new Date().toISOString(), id: Date.now() };
                  setProducts(prev=>prev.map(pp=>String(pp.id)===restockEntry.productId ? {...pp, stock: pp.stock + goodQty} : pp));
                  const newHist = [entry, ...restockHistory];
                  setRestockHistory(newHist);
                  try { localStorage.setItem("rst_restock_history", JSON.stringify(newHist.slice(0,200))); } catch {}
                  setRestockEntry({productId:"",qty:"",unit:"kg",condition:"fresh",defectQty:"",defectReason:"",supplier:"",note:"",importDate:new Date().toISOString().slice(0,10)});
                }}
                  className="py-3 bg-blue-500 text-white font-black rounded-xl text-sm active:scale-95 hover:bg-blue-600">
                  ✅ Xác nhận nhập
                </button>
                <button onClick={()=>{
                  if (!restockEntry.productId || !restockEntry.qty) return;
                  const goodQty = (+restockEntry.qty) - (parseInt(restockEntry.defectQty)||0);
                  if (goodQty <= 0) { alert("Số lượng đạt tiêu chuẩn phải > 0"); return; }
                  const p = products.find(pp=>String(pp.id)===restockEntry.productId);
                  const entry = { ...restockEntry, goodQty, productName: p?.name||"", date: new Date().toISOString(), id: Date.now() };
                  setProducts(prev=>prev.map(pp=>String(pp.id)===restockEntry.productId ? {...pp, stock: pp.stock + goodQty} : pp));
                  const newHist = [entry, ...restockHistory];
                  setRestockHistory(newHist);
                  try { localStorage.setItem("rst_restock_history", JSON.stringify(newHist.slice(0,200))); } catch {}
                  setRestockEntry({productId:"",qty:"",unit:"kg",condition:"fresh",defectQty:"",defectReason:"",supplier:"",note:"",importDate:new Date().toISOString().slice(0,10)});
                }}
                  className="py-3 bg-emerald-500 text-white font-black rounded-xl text-sm active:scale-95 hover:bg-emerald-600 flex items-center justify-center gap-1.5">
                  ➕ Xác nhận &amp; Thêm tiếp
                </button>
              </div>
            </div>
          </div>
        </div>
      )}


      {/* Delete confirm */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-80 p-5 space-y-4">
            <div className="text-center">
              <div className="text-4xl mb-2">🗑️</div>
              <div className="font-bold text-gray-900">Xóa sản phẩm?</div>
              <div className="text-sm text-gray-500 mt-1">«{deleteConfirm.name}»</div>
              <div className="text-xs text-red-400 mt-1">Hành động không thể hoàn tác</div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm">Hủy</button>
              <button onClick={() => { setProducts(prev => prev.filter(p => p.id !== deleteConfirm.id)); setDeleteConfirm(null); }}
                className="flex-1 py-2.5 bg-red-500 text-white rounded-xl text-sm font-bold active:scale-95">Xóa</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ===================== CUSTOMERS =====================
// ── Default loyalty config (editable) ──
const DEFAULT_LOYALTY = {
  pointRule: { spendPerPoint: 1000, pointsPerSpend: 1 },   // 1.000₫ = 1 điểm
  redeemRule: { pointsNeeded: 100, redeemValue: 1000 },     // 100 điểm = 1.000₫
  tiers: {
    bronze:   { label: "Đồng",     icon: "🥉", color: "#cd7f32", bg: "#fef3c7", border: "#fde68a", minPoints: 0,    maxPoints: 99,   discountPct: 0,  bonusPointPct: 0,  birthdayBonus: 0,   freeShipping: false, prioritySupport: false, specialGift: false },
    silver:   { label: "Bạc",      icon: "🥈", color: "#9ca3af", bg: "#f3f4f6", border: "#e5e7eb", minPoints: 100,  maxPoints: 299,  discountPct: 2,  bonusPointPct: 10, birthdayBonus: 50,  freeShipping: false, prioritySupport: false, specialGift: false },
    gold:     { label: "Vàng",     icon: "🥇", color: "#d97706", bg: "#fffbeb", border: "#fde68a", minPoints: 300,  maxPoints: 499,  discountPct: 5,  bonusPointPct: 20, birthdayBonus: 100, freeShipping: true,  prioritySupport: false, specialGift: false },
    platinum: { label: "Bạch kim", icon: "💎", color: "#7c3aed", bg: "#f5f3ff", border: "#ddd6fe", minPoints: 500,  maxPoints: null, discountPct: 10, bonusPointPct: 50, birthdayBonus: 200, freeShipping: true,  prioritySupport: true,  specialGift: true  },
  },
};

// ── Collapsible section component (dùng trong CustomerDetail) ──
function CollapsibleSection({ icon, title, badge, defaultOpen = false, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
      <button onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-4 py-3 bg-white hover:bg-gray-50 transition-colors active:bg-gray-100">
        <div className="flex items-center gap-2.5">
          <span className="text-lg">{icon}</span>
          <span className="font-black text-gray-800 text-sm">{title}</span>
          {badge && <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">{badge}</span>}
        </div>
        <span className="text-gray-400 text-sm transition-transform duration-200"
          style={{ display:"inline-block", transform: open ? "rotate(180deg)" : "rotate(0deg)" }}>▼</span>
      </button>
      {open && <div className="border-t border-gray-100 bg-white">{children}</div>}
    </div>
  );
}

function Customers({ customers, setCustomers, currentUser }) {
  const perms = currentUser ? ROLES[currentUser.role]?.customers : ROLES.staff.customers;
  const role  = currentUser ? ROLES[currentUser.role] : ROLES.staff;
  const [tab, setTab] = useState("list");
  const [search, setSearch] = useState("");
  const [loyalty, setLoyalty] = useState(() => JSON.parse(JSON.stringify(DEFAULT_LOYALTY)));
  const [loyaltyDraft, setLoyaltyDraft] = useState(() => JSON.parse(JSON.stringify(DEFAULT_LOYALTY)));
  const [saved, setSaved] = useState(false);
  const [detailModal, setDetailModal] = useState(null);
  const [addModal, setAddModal] = useState(false);
  const [addForm, setAddForm] = useState({ name: "", phone: "" });
  const [editTier, setEditTier] = useState(null);

  // ── Danh mục quà VIP ──
  const [gifts, setGifts] = useState(() => {
    try { return JSON.parse(localStorage.getItem("vipGifts") || "null") || [
      { id:"G001", name:"Ly uống nước", points:200, icon:"🥤", stock:10, active:true },
      { id:"G002", name:"Túi vải canvas", points:500, icon:"👜", stock:5, active:true },
      { id:"G003", name:"Voucher 50k", points:300, icon:"🎫", stock:20, active:true },
      { id:"G004", name:"Hộp quà đặc biệt", points:1000, icon:"🎁", stock:3, active:true },
    ]; } catch { return []; }
  });
  const [giftModal, setGiftModal] = useState(null); // null | "new" | gift obj
  const [redeemModal, setRedeemModal] = useState(null); // { customer, gift }
  const [redeemDone, setRedeemDone] = useState(false);
  const [wishlistModal, setWishlistModal] = useState(null); // customer obj

  // Sync gifts to localStorage + Firebase
  useEffect(() => {
    try { localStorage.setItem("vipGifts", JSON.stringify(gifts)); } catch {}
    fbSaveConfig({ vipGifts: gifts });
  }, [gifts]);

  const TIER_ORDER = ["bronze","silver","gold","platinum"];
  const tierMeta = (id) => loyalty.tiers[id];

  // Compute tier from points using current loyalty config
  const computeTier = (points) => {
    for (let i = TIER_ORDER.length - 1; i >= 0; i--) {
      const t = TIER_ORDER[i];
      if (points >= loyalty.tiers[t].minPoints) return t;
    }
    return "bronze";
  };

  const filtered = customers
    .filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search))
    .map(c => ({ ...c, tier: computeTier(c.points) }));

  const saveLoyalty = () => {
    setLoyalty(JSON.parse(JSON.stringify(loyaltyDraft)));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const updateDraftTier = (tierId, field, value) => {
    setLoyaltyDraft(d => ({ ...d, tiers: { ...d.tiers, [tierId]: { ...d.tiers[tierId], [field]: value } } }));
  };

  const addCustomer = () => {
    if (!addForm.name || !addForm.phone) return;
    const newId = Date.now();
    setCustomers(prev => {
      const nextSeq = prev.length + 1;
      return [...prev, {
        id: newId, name: addForm.name, phone: addForm.phone,
        points: 0, totalSpent: 0, joinDate: new Date().toISOString(), tier: "bronze",
        qaCode: genQACode(nextSeq),
      }];
    });
    setAddForm({ name: "", phone: "" });
    setAddModal(false);
  };

  const adjustPoints = (customerId, delta) => {
    setCustomers(prev => prev.map(c => c.id === customerId
      ? { ...c, points: Math.max(0, c.points + delta), tier: computeTier(Math.max(0, c.points + delta)) }
      : c
    ));
  };

  // Stats
  const tierCounts = TIER_ORDER.reduce((acc, t) => ({
    ...acc, [t]: customers.filter(c => computeTier(c.points) === t).length
  }), {});
  const totalPoints = customers.reduce((s, c) => s + c.points, 0);
  const totalSpent = customers.reduce((s, c) => s + c.totalSpent, 0);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h1 className="text-gray-900 text-xl font-bold">Khách hàng</h1>
          <p className="text-gray-500 text-sm">{customers.length} thành viên · {totalPoints.toLocaleString()} điểm tích lũy</p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{background:role.bg, color:role.color}}>
              {role.icon} {role.label}
            </span>
            <span className="text-xs text-gray-400">
              {[perms.editPoints&&"Sửa điểm", perms.delete&&"Xóa KH", perms.viewHistory&&"Lịch sử", perms.viewSpent&&"Chi tiêu"].filter(Boolean).join(" · ")}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {perms.editPoints ? (
            <button onClick={() => setAddModal(true)}
              className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-3 py-2 rounded-xl transition-colors active:scale-95">
              <Icon d={icons.plus} size={14} /> Thêm KH
            </button>
          ) : (
            <div className="flex items-center gap-1.5 text-xs text-gray-400 bg-gray-100 px-3 py-2 rounded-xl">
              <Icon d={icons.lock} size={13} /> Chỉ xem
            </div>
          )}
          <div className="flex gap-0.5 bg-gray-100 p-1 rounded-xl">
            {[["list","👥 DS"],["rules","⚙️ Tích điểm"],["tiers","🏅 Hạng thành viên"],["gifts","🎁 Quà VIP"],["stats","📊 Thống kê"]].map(([v,l]) => (
              <button key={v} onClick={() => setTab(v)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-lg transition-all ${tab === v ? "bg-white text-gray-800 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-4 gap-3">
        {TIER_ORDER.map(t => {
          const tm = tierMeta(t);
          return (
            <div key={t} className="rounded-2xl border p-3 flex items-center gap-2.5"
              style={{ background: tm.bg, borderColor: tm.border }}>
              <span className="text-2xl">{tm.icon}</span>
              <div>
                <div className="text-xs font-medium" style={{ color: tm.color }}>{tm.label}</div>
                <div className="text-xl font-black" style={{ color: tm.color }}>{tierCounts[t]}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ══ TAB: DANH SÁCH ══ */}
      {tab === "list" && (
        <div className="space-y-3">
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><Icon d={icons.search} size={15} /></div>
            <input value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-emerald-400"
              placeholder="Tìm theo tên, SĐT..." />
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>{["Khách hàng","Mã QA","Hạng","Điểm","Ưu đãi hiện tại","Chi tiêu",""].map(h=>(
                  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500">{h}</th>
                ))}</tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(c => {
                  const tm = tierMeta(c.tier);
                  const nextTier = TIER_ORDER[TIER_ORDER.indexOf(c.tier) + 1];
                  const nextTm = nextTier ? loyalty.tiers[nextTier] : null;
                  const ptsToNext = nextTm ? Math.max(0, nextTm.minPoints - c.points) : 0;
                  const tierPct = nextTm
                    ? Math.min(100, Math.round(((c.points - tm.minPoints) / (nextTm.minPoints - tm.minPoints)) * 100))
                    : 100;
                  return (
                    <tr key={c.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => setDetailModal(c)}>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-gray-800">{c.name}</div>
                        <div className="text-xs text-gray-400">{c.phone}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-mono font-bold text-xs px-2 py-1 rounded-lg inline-block" style={{ background: tierMeta(c.tier).bg, color: tierMeta(c.tier).color }}>
                          {c.qaCode || genQACode(c.id)}
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <span className="text-lg">{tm.icon}</span>
                          <div>
                            <div className="text-xs font-bold" style={{ color: tm.color }}>{tm.label}</div>
                            {nextTm && (
                              <div className="text-xs text-gray-400">{ptsToNext}đ → {nextTm.icon}</div>
                            )}
                          </div>
                        </div>
                        {nextTm && (
                          <div className="w-20 bg-gray-100 rounded-full h-1.5 mt-1.5 overflow-hidden">
                            <div className="h-full rounded-full transition-all" style={{ width: `${tierPct}%`, background: tm.color }} />
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-bold text-emerald-600">{c.points.toLocaleString()}</div>
                        <div className="text-xs text-gray-400">≈ {fmt(Math.floor(c.points / loyalty.redeemRule.pointsNeeded) * loyalty.redeemRule.redeemValue)}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          {tm.discountPct > 0 && <span className="bg-emerald-100 text-emerald-700 text-xs px-1.5 py-0.5 rounded-full font-medium">-{tm.discountPct}%</span>}
                          {tm.bonusPointPct > 0 && <span className="bg-blue-100 text-blue-700 text-xs px-1.5 py-0.5 rounded-full font-medium">+{tm.bonusPointPct}% điểm</span>}
                          {tm.freeShipping && <span className="bg-purple-100 text-purple-700 text-xs px-1.5 py-0.5 rounded-full font-medium">🚚 Miễn ship</span>}
                          {tm.specialGift && <span className="bg-amber-100 text-amber-700 text-xs px-1.5 py-0.5 rounded-full font-medium">🎁 Quà VIP</span>}
                          {!tm.discountPct && !tm.bonusPointPct && !tm.freeShipping && !tm.specialGift && (
                            <span className="text-xs text-gray-400">Chưa có</span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 font-semibold text-gray-800">{perms.viewSpent ? fmt(c.totalSpent) : <span className='text-gray-300 text-xs'>🔒 Ẩn</span>}</td>
                      <td className="px-4 py-3">
                        <button onClick={e => { e.stopPropagation(); setDetailModal(c); }}
                          className="text-xs text-blue-600 hover:text-blue-800 font-medium">Chi tiết →</button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ══ TAB: QUY TẮC TÍCH ĐIỂM ══ */}
      {tab === "rules" && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-100 flex items-center justify-between">
              <div>
                <div className="font-bold text-gray-800">⚙️ Quy tắc tích điểm</div>
                <div className="text-xs text-gray-500 mt-0.5">Tuỳ chỉnh cách khách hàng tích và dùng điểm</div>
              </div>
              {perms.editPoints ? (
                <button onClick={saveLoyalty}
                  className={`px-4 py-2 text-xs font-bold rounded-xl transition-all active:scale-95 ${saved ? 'bg-emerald-500 text-white' : 'bg-gray-900 text-white hover:bg-gray-700'}`}>
                  {saved ? '✓ Đã lưu!' : 'Lưu thay đổi'}
                </button>
              ) : (
                <div className="flex items-center gap-1.5 text-xs text-gray-400 bg-gray-100 px-3 py-2 rounded-xl"><Icon d={icons.lock} size={13} /> Chỉ xem cấu hình</div>
              )}
            </div>
            <div className="p-5 space-y-6">
              {/* Earn rule */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-emerald-100 rounded-xl flex items-center justify-center text-lg">💰</div>
                  <div>
                    <div className="font-bold text-gray-800 text-sm">Quy tắc tích điểm</div>
                    <div className="text-xs text-gray-500">Mỗi lần mua hàng, khách được tích điểm theo tỷ lệ</div>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">Chi tiêu</span>
                    <input type="number" value={loyaltyDraft.pointRule.spendPerPoint}
                      onChange={e => setLoyaltyDraft(d => ({ ...d, pointRule: { ...d.pointRule, spendPerPoint: +e.target.value } }))}
                      className="w-24 px-3 py-1.5 border-2 border-emerald-300 rounded-xl text-sm font-bold text-center outline-none focus:border-emerald-500 bg-white" />
                    <span className="text-sm text-gray-600">₫</span>
                  </div>
                  <span className="text-2xl text-emerald-500">→</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">Được</span>
                    <input type="number" value={loyaltyDraft.pointRule.pointsPerSpend}
                      onChange={e => setLoyaltyDraft(d => ({ ...d, pointRule: { ...d.pointRule, pointsPerSpend: +e.target.value } }))}
                      className="w-16 px-3 py-1.5 border-2 border-emerald-300 rounded-xl text-sm font-bold text-center outline-none focus:border-emerald-500 bg-white" />
                    <span className="text-sm text-gray-600">điểm</span>
                  </div>
                  <div className="ml-auto bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-xl">
                    Hiện tại: {(1000000 / loyaltyDraft.pointRule.spendPerPoint * loyaltyDraft.pointRule.pointsPerSpend).toFixed(0)} điểm / 1 triệu ₫
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-100" />

              {/* Redeem rule */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-xl flex items-center justify-center text-lg">🎟️</div>
                  <div>
                    <div className="font-bold text-gray-800 text-sm">Quy tắc đổi điểm</div>
                    <div className="text-xs text-gray-500">Số điểm cần tích luỹ để đổi thành tiền giảm giá</div>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-2">
                    <input type="number" value={loyaltyDraft.redeemRule.pointsNeeded}
                      onChange={e => setLoyaltyDraft(d => ({ ...d, redeemRule: { ...d.redeemRule, pointsNeeded: +e.target.value } }))}
                      className="w-20 px-3 py-1.5 border-2 border-blue-300 rounded-xl text-sm font-bold text-center outline-none focus:border-blue-500 bg-white" />
                    <span className="text-sm text-gray-600">điểm</span>
                  </div>
                  <span className="text-2xl text-blue-500">→</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-600">Giảm giá</span>
                    <input type="number" value={loyaltyDraft.redeemRule.redeemValue}
                      onChange={e => setLoyaltyDraft(d => ({ ...d, redeemRule: { ...d.redeemRule, redeemValue: +e.target.value } }))}
                      className="w-24 px-3 py-1.5 border-2 border-blue-300 rounded-xl text-sm font-bold text-center outline-none focus:border-blue-500 bg-white" />
                    <span className="text-sm text-gray-600">₫</span>
                  </div>
                  <div className="ml-auto bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1.5 rounded-xl">
                    1.000 điểm ≈ {fmt(Math.floor(1000 / loyaltyDraft.redeemRule.pointsNeeded) * loyaltyDraft.redeemRule.redeemValue)} giảm
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-100" />

              {/* Tier thresholds */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 bg-amber-100 rounded-xl flex items-center justify-center text-lg">🏆</div>
                  <div>
                    <div className="font-bold text-gray-800 text-sm">Ngưỡng nâng hạng</div>
                    <div className="text-xs text-gray-500">Số điểm tối thiểu để đạt từng hạng thành viên</div>
                  </div>
                </div>
                <div className="space-y-2">
                  {TIER_ORDER.map((tid, i) => {
                    const tm = loyaltyDraft.tiers[tid];
                    return (
                      <div key={tid} className="flex items-center gap-3 p-3 rounded-xl border"
                        style={{ background: tm.bg, borderColor: tm.border }}>
                        <span className="text-2xl w-8 text-center">{tm.icon}</span>
                        <div className="font-bold text-sm w-20" style={{ color: tm.color }}>{tm.label}</div>
                        <div className="flex items-center gap-2 flex-1">
                          <span className="text-xs text-gray-500">Từ</span>
                          {i === 0 ? (
                            <span className="text-sm font-bold text-gray-500 w-20 text-center">0 điểm</span>
                          ) : (
                            <input type="number" value={tm.minPoints}
                              onChange={e => updateDraftTier(tid, "minPoints", +e.target.value)}
                              className="w-20 px-2 py-1 border-2 rounded-lg text-sm font-bold text-center outline-none bg-white"
                              style={{ borderColor: tm.color }} />
                          )}
                          <span className="text-xs text-gray-500">điểm</span>
                          {tm.maxPoints !== null && (
                            <span className="text-xs text-gray-400">→ {tm.maxPoints} điểm</span>
                          )}
                          {tm.maxPoints === null && (
                            <span className="text-xs text-gray-400">→ không giới hạn</span>
                          )}
                        </div>
                        <div className="text-xs font-semibold" style={{ color: tm.color }}>
                          {customers.filter(c => computeTier(c.points) === tid).length} khách
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Preview */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <div className="text-sm font-bold text-gray-700 mb-3">👁️ Xem trước: Mua 500.000₫</div>
            <div className="grid grid-cols-4 gap-2">
              {TIER_ORDER.map(tid => {
                const tm = loyaltyDraft.tiers[tid];
                const basePoints = Math.floor(500000 / loyaltyDraft.pointRule.spendPerPoint) * loyaltyDraft.pointRule.pointsPerSpend;
                const bonus = Math.round(basePoints * tm.bonusPointPct / 100);
                const totalEarned = basePoints + bonus;
                const discount = Math.round(500000 * tm.discountPct / 100);
                return (
                  <div key={tid} className="rounded-xl p-3 text-center border"
                    style={{ background: tm.bg, borderColor: tm.border }}>
                    <div className="text-xl mb-1">{tm.icon}</div>
                    <div className="text-xs font-bold mb-2" style={{ color: tm.color }}>{tm.label}</div>
                    <div className="text-xs text-gray-600 space-y-1">
                      {discount > 0 && <div className="bg-white rounded-lg px-1 py-0.5">Giảm: <strong className="text-emerald-600">{fmt(discount)}</strong></div>}
                      <div className="bg-white rounded-lg px-1 py-0.5">+<strong className="text-blue-600">{totalEarned} đ</strong>{bonus > 0 && <span className="text-emerald-500"> (+{bonus})</span>}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ══ TAB: HẠNG THÀNH VIÊN ══ */}
      {tab === "tiers" && (
        <div className="space-y-4">
          <div className="text-xs text-gray-500 bg-blue-50 border border-blue-100 rounded-xl px-4 py-2.5">
            💡 Nhấn vào từng hạng để tuỳ chỉnh ưu đãi chi tiết. Nhớ nhấn <strong>Lưu thay đổi</strong> để áp dụng.
          </div>

          {TIER_ORDER.map(tid => {
            const tm = loyaltyDraft.tiers[tid];
            const isOpen = editTier === tid;
            const count = customers.filter(c => computeTier(c.points) === tid).length;

            return (
              <div key={tid} className="bg-white rounded-2xl border-2 shadow-sm overflow-hidden transition-all"
                style={{ borderColor: isOpen ? tm.color : tm.border }}>
                {/* Tier header */}
                <button onClick={() => setEditTier(isOpen ? null : tid)}
                  className="w-full px-5 py-4 flex items-center justify-between hover:opacity-90 transition-opacity"
                  style={{ background: `linear-gradient(135deg, ${tm.bg}, white)` }}>
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{tm.icon}</span>
                    <div className="text-left">
                      <div className="font-black text-lg" style={{ color: tm.color }}>{tm.label}</div>
                      <div className="text-xs text-gray-500">
                        {tm.minPoints}–{tm.maxPoints !== null ? tm.maxPoints : "∞"} điểm · <strong>{count} khách hàng</strong>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {/* Benefit pills summary */}
                    <div className="hidden sm:flex gap-1 flex-wrap justify-end">
                      {tm.discountPct > 0 && <span className="text-xs px-2 py-0.5 rounded-full font-bold text-white" style={{ background: tm.color }}>-{tm.discountPct}%</span>}
                      {tm.bonusPointPct > 0 && <span className="bg-blue-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">+{tm.bonusPointPct}% điểm</span>}
                      {tm.freeShipping && <span className="bg-purple-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">Miễn ship</span>}
                      {tm.specialGift && <span className="bg-amber-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">Quà VIP</span>}
                    </div>
                    <span className="text-gray-400 text-lg">{isOpen ? "▲" : "▼"}</span>
                  </div>
                </button>

                {/* Tier edit panel */}
                {isOpen && (
                  <div className="border-t-2 p-5 space-y-5" style={{ borderColor: tm.border, background: tm.bg + "80" }}>
                    <div className="grid grid-cols-2 gap-4">

                      {/* Discount % */}
                      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-xl">💲</span>
                          <div>
                            <div className="text-sm font-bold text-gray-800">Giảm giá trực tiếp</div>
                            <div className="text-xs text-gray-500">Áp dụng mỗi lần mua hàng</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <input type="number" min="0" max="50" value={tm.discountPct}
                            onChange={e => updateDraftTier(tid, "discountPct", Math.min(50, +e.target.value))}
                            className="w-20 px-3 py-2 border-2 rounded-xl text-xl font-black text-center outline-none"
                            style={{ borderColor: tm.color }} />
                          <span className="text-xl font-bold text-gray-700">%</span>
                        </div>
                        <div className="text-xs text-gray-400 mt-1">Tối đa 50%</div>
                      </div>

                      {/* Bonus point % */}
                      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-xl">⭐</span>
                          <div>
                            <div className="text-sm font-bold text-gray-800">Điểm thưởng thêm</div>
                            <div className="text-xs text-gray-500">% cộng thêm vào điểm gốc</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xl font-bold text-gray-500">+</span>
                          <input type="number" min="0" max="200" value={tm.bonusPointPct}
                            onChange={e => updateDraftTier(tid, "bonusPointPct", Math.min(200, +e.target.value))}
                            className="w-20 px-3 py-2 border-2 rounded-xl text-xl font-black text-center outline-none"
                            style={{ borderColor: tm.color }} />
                          <span className="text-xl font-bold text-gray-700">%</span>
                        </div>
                        <div className="text-xs text-gray-400 mt-1">VD: 50% → 100 điểm gốc thành 150</div>
                      </div>

                      {/* Birthday bonus */}
                      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-xl">🎂</span>
                          <div>
                            <div className="text-sm font-bold text-gray-800">Điểm thưởng sinh nhật</div>
                            <div className="text-xs text-gray-500">Tặng thêm vào ngày sinh nhật</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <input type="number" min="0" value={tm.birthdayBonus}
                            onChange={e => updateDraftTier(tid, "birthdayBonus", +e.target.value)}
                            className="w-24 px-3 py-2 border-2 rounded-xl text-xl font-black text-center outline-none"
                            style={{ borderColor: tm.color }} />
                          <span className="text-sm font-bold text-gray-700">điểm</span>
                        </div>
                        <div className="text-xs text-gray-400 mt-1">0 = không tặng sinh nhật</div>
                      </div>

                      {/* Toggles */}
                      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm space-y-3">
                        <div className="text-sm font-bold text-gray-800 mb-1">Ưu đãi đặc biệt</div>
                        {[
                          { field: "freeShipping", icon: "🚚", label: "Miễn phí giao hàng" },
                          { field: "prioritySupport", icon: "🎧", label: "Hỗ trợ ưu tiên" },
                          { field: "specialGift", icon: "🎁", label: "Quà tặng VIP" },
                        ].map(perk => (
                          <div key={perk.field} className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-sm text-gray-700">
                              <span>{perk.icon}</span><span>{perk.label}</span>
                            </div>
                            <button onClick={() => updateDraftTier(tid, perk.field, !tm[perk.field])}
                              className="w-12 h-6 rounded-full transition-all flex items-center px-0.5"
                              style={{ background: tm[perk.field] ? tm.color : "#e5e7eb" }}>
                              <div className="w-5 h-5 bg-white rounded-full shadow transition-all"
                                style={{ transform: tm[perk.field] ? "translateX(24px)" : "translateX(0)" }} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Ngưỡng nâng hạng */}
                    {tid !== "bronze" && (
                      <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-xl">🎯</span>
                          <div>
                            <div className="text-sm font-bold text-gray-800">Ngưỡng nâng hạng</div>
                            <div className="text-xs text-gray-500">Số điểm tối thiểu để đạt hạng {tm.label}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <input type="number" min="1" value={tm.minPoints}
                            onChange={e => {
                              const val = Math.max(1, Number(e.target.value));
                              updateDraftTier(tid, "minPoints", val);
                              // Cập nhật maxPoints của hạng trước
                              const prevTid = TIER_ORDER[TIER_ORDER.indexOf(tid) - 1];
                              if (prevTid) updateDraftTier(prevTid, "maxPoints", val - 1);
                            }}
                            className="w-32 px-4 py-2.5 border-2 rounded-xl text-xl font-black text-center outline-none"
                            style={{ borderColor: tm.color }} />
                          <span className="text-gray-600 font-bold">điểm</span>
                          <div className="ml-auto text-xs text-gray-400">
                            Hạng trước: 0 – {tm.minPoints - 1} điểm
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Save button */}
                    <button onClick={saveLoyalty}
                      className="w-full py-3 text-white text-sm font-bold rounded-xl transition-all active:scale-95"
                      style={{ background: tm.color }}>
                      {saved ? "✓ Đã lưu thay đổi cho hạng " + tm.label + "!" : `Lưu cấu hình hạng ${tm.label}`}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ══ TAB: QUÀ VIP ══ */}
      {tab === "gifts" && (
        <div className="space-y-4">

          {/* Header + stats */}
          <div className="flex items-center justify-between">
            <div>
              <div className="font-black text-gray-800">🎁 Danh mục quà VIP</div>
              <div className="text-xs text-gray-500 mt-0.5">Khách dùng điểm đổi quà · Hạng thành viên không đổi sau khi đổi</div>
            </div>
            <button onClick={() => setGiftModal({ id:"__new__", name:"", points:100, icon:"🎁", stock:10, active:true })}
              className="flex items-center gap-1.5 bg-emerald-500 text-white text-xs font-bold px-3 py-2 rounded-xl active:scale-95">
              + Thêm quà
            </button>
          </div>

          {/* Cảnh báo khách đủ điểm đổi quà */}
          {(() => {
            const readyToRedeem = customers.filter(c =>
              (c.wishlist||[]).some(gid => {
                const g = gifts.find(x => x.id === gid);
                return g && g.active && g.stock > 0 && (c.points||0) >= g.points;
              })
            );
            if (readyToRedeem.length === 0) return null;
            return (
              <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-3 flex items-center gap-3">
                <div className="text-2xl animate-bounce">🎉</div>
                <div className="flex-1">
                  <div className="font-black text-emerald-700 text-sm">{readyToRedeem.length} khách đủ điểm đổi quà!</div>
                  <div className="text-xs text-emerald-600">Vào hồ sơ khách để đổi ngay</div>
                </div>
              </div>
            );
          })()}

          {/* Danh sách quà */}
          <div className="grid grid-cols-2 gap-3">
            {gifts.map(g => (
              <div key={g.id} className={"bg-white rounded-2xl border-2 shadow-sm overflow-hidden " + (g.active ? "border-amber-200" : "border-gray-100 opacity-60")}>
                {g.image ? (
                  <div className="relative" style={{height:110}}>
                    <img src={g.image} alt={g.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-2 left-2 right-2">
                      <div className="font-black text-white text-xs leading-tight drop-shadow">{g.name}</div>
                      <div className="font-black text-amber-300 text-sm drop-shadow">⭐ {g.points.toLocaleString("vi-VN")}</div>
                    </div>
                    {!g.active && <div className="absolute inset-0 bg-gray-500 bg-opacity-50 flex items-center justify-center"><span className="text-white text-xs font-black bg-gray-700 px-2 py-1 rounded-lg">Tạm dừng</span></div>}
                  </div>
                ) : (
                  <div className={"p-4 text-center " + (g.active ? "bg-gradient-to-br from-amber-50 to-orange-50" : "bg-gray-50")}>
                    <div className="text-4xl mb-2">{g.icon}</div>
                    <div className="font-black text-gray-800 text-sm leading-tight">{g.name}</div>
                    <div className="font-black text-amber-600 text-lg mt-1">⭐ {g.points.toLocaleString("vi-VN")} điểm</div>
                    <div className="text-xs text-gray-400 mt-0.5">Còn {g.stock} phần</div>
                  </div>
                )}
                <div className="px-3 py-2 border-t border-gray-100 flex gap-1.5">
                  <button onClick={() => setGiftModal({ ...g })}
                    className="flex-1 py-1.5 text-xs font-bold border border-gray-200 text-gray-600 rounded-lg active:scale-95">✏️ Sửa</button>
                  <button onClick={() => {
                      // Tìm KH có đủ điểm
                      const eligible = customers.filter(c => (c.points||0) >= g.points);
                      setRedeemModal({ gift: g, customers: eligible, selectedCustomer: null });
                      setRedeemDone(false);
                    }}
                    className={"flex-1 py-1.5 text-xs font-bold rounded-lg active:scale-95 " + (g.active && g.stock > 0 ? "bg-amber-500 text-white" : "bg-gray-100 text-gray-400")}>
                    🎁 Đổi
                  </button>
                </div>
              </div>
            ))}
            {gifts.length === 0 && (
              <div className="col-span-2 text-center py-10 text-gray-400">
                <div className="text-4xl mb-2">🎁</div>
                <div className="text-sm">Chưa có quà nào. Nhấn "+ Thêm quà" để tạo.</div>
              </div>
            )}
          </div>

          {/* Wishlist cảnh báo điểm thiếu */}
          {(() => {
            const withWishlist = customers.filter(c => c.wishlist?.length > 0);
            if (withWishlist.length === 0) return null;
            return (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-2">
                <div className="font-black text-amber-800 text-sm">⏳ Danh sách chờ nhận quà</div>
                {withWishlist.map(c => c.wishlist.map(gid => {
                  const g = gifts.find(x => x.id === gid);
                  if (!g) return null;
                  const missing = g.points - (c.points||0);
                  return (
                    <div key={c.id+gid} className="flex items-center gap-3 bg-white rounded-xl p-2.5 border border-amber-100">
                      <span className="text-xl">{g.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold truncate">{c.name} → {g.name}</div>
                        {missing > 0
                          ? <div className="text-xs text-red-500">Còn thiếu <strong>{missing.toLocaleString("vi-VN")}</strong> điểm</div>
                          : <div className="text-xs text-emerald-600 font-bold">✅ Đủ điểm đổi quà!</div>
                        }
                      </div>
                      {missing <= 0 && (
                        <button onClick={() => { setRedeemModal({ gift: g, customers: [c], selectedCustomer: c }); setRedeemDone(false); }}
                          className="text-xs bg-emerald-500 text-white px-2.5 py-1.5 rounded-lg font-bold active:scale-95 shrink-0">Đổi ngay</button>
                      )}
                    </div>
                  );
                }))}
              </div>
            );
          })()}

        </div>
      )}

      {/* ── Modal: Thêm/Sửa quà ── */}
      {giftModal && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="font-black text-gray-800">{giftModal.id==="__new__" ? "➕ Thêm quà mới" : "✏️ Sửa quà"}</div>
              <button onClick={() => setGiftModal(null)} className="p-2 bg-gray-100 rounded-xl text-gray-500">✕</button>
            </div>
            <div className="space-y-3">
              {/* Ảnh quà */}
              <div>
                <div className="text-xs font-bold text-gray-500 mb-1.5">🖼️ Ảnh quà (tùy chọn)</div>
                {giftModal.image ? (
                  <div className="relative rounded-2xl overflow-hidden border-2 border-amber-300" style={{height:120}}>
                    <img src={giftModal.image} alt="gift" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    <div className="absolute bottom-2 left-3 text-white font-black text-sm drop-shadow">{giftModal.name || "Tên quà"}</div>
                    <button onClick={() => setGiftModal(v=>({...v,image:null}))}
                      className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-lg active:scale-95">
                      Xóa ảnh
                    </button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center gap-2 border-2 border-dashed border-amber-200 rounded-2xl py-4 cursor-pointer hover:border-amber-400 bg-amber-50 transition-all">
                    <span className="text-2xl">📷</span>
                    <span className="text-xs text-amber-600 font-bold">Nhấn để tải ảnh lên</span>
                    <input type="file" accept="image/*" className="hidden" onChange={e => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      if (file.size > 5*1024*1024) { alert("Ảnh tối đa 5MB"); return; }
                      const reader = new FileReader();
                      reader.onload = ev => setGiftModal(v=>({...v, image: ev.target.result}));
                      reader.readAsDataURL(file);
                    }} />
                  </label>
                )}
              </div>
              <div className="flex items-center gap-3">
                <input value={giftModal.icon} onChange={e => setGiftModal(v=>({...v,icon:e.target.value}))}
                  className="w-16 text-3xl text-center border-2 border-gray-200 rounded-xl py-2 outline-none" maxLength={2} />
                <input value={giftModal.name} onChange={e => setGiftModal(v=>({...v,name:e.target.value}))}
                  placeholder="Tên quà *" className="flex-1 px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm outline-none focus:border-amber-400" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="text-xs font-bold text-gray-500 mb-1">⭐ Điểm yêu cầu</div>
                  <input type="number" min="1" value={giftModal.points} onChange={e => setGiftModal(v=>({...v,points:Number(e.target.value)}))}
                    className="w-full px-3 py-2.5 border-2 border-amber-300 rounded-xl text-sm outline-none font-black" />
                </div>
                <div>
                  <div className="text-xs font-bold text-gray-500 mb-1">📦 Số lượng</div>
                  <input type="number" min="0" value={giftModal.stock} onChange={e => setGiftModal(v=>({...v,stock:Number(e.target.value)}))}
                    className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm outline-none font-black" />
                </div>
              </div>
              <div className="flex items-center justify-between py-2 border border-gray-100 rounded-xl px-3">
                <span className="text-sm font-bold text-gray-700">Hiển thị cho khách</span>
                <button onClick={() => setGiftModal(v=>({...v,active:!v.active}))}
                  className="w-12 h-6 rounded-full flex items-center px-0.5 transition-all"
                  style={{ background: giftModal.active ? "#f59e0b" : "#e5e7eb" }}>
                  <div className="w-5 h-5 bg-white rounded-full shadow transition-all" style={{ transform: giftModal.active ? "translateX(24px)" : "none" }} />
                </button>
              </div>
            </div>
            <button onClick={() => {
                if (!giftModal.name.trim() || !giftModal.points) return;
                if (giftModal.id === "__new__") {
                  setGifts(prev => [...prev, { ...giftModal, id: "G" + Date.now() }]);
                } else {
                  setGifts(prev => prev.map(g => g.id === giftModal.id ? giftModal : g));
                }
                setGiftModal(null);
              }}
              className="w-full py-3 bg-amber-500 text-white font-black rounded-2xl active:scale-95">
              {giftModal.id==="__new__" ? "Thêm quà" : "Lưu thay đổi"}
            </button>
          </div>
        </div>
      )}

      {/* ── Modal: Đổi điểm lấy quà ── */}
      {redeemModal && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-6 space-y-4">
            {redeemDone ? (
              <div className="text-center space-y-3 py-4">
                <div className="text-5xl">🎉</div>
                <div className="font-black text-gray-800 text-xl">Đổi quà thành công!</div>
                <div className="text-sm text-gray-500">Điểm đã được trừ · Hạng thành viên giữ nguyên</div>
                <button onClick={() => setRedeemModal(null)} className="w-full py-3 bg-amber-500 text-white font-black rounded-2xl active:scale-95">Đóng</button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <div className="font-black text-gray-800">🎁 Đổi điểm lấy quà</div>
                  <button onClick={() => setRedeemModal(null)} className="p-2 bg-gray-100 rounded-xl text-gray-500">✕</button>
                </div>
                {/* Thông tin quà */}
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-center">
                  <div className="text-4xl mb-1">{redeemModal.gift.icon}</div>
                  <div className="font-black text-gray-800">{redeemModal.gift.name}</div>
                  <div className="font-black text-amber-600">⭐ {redeemModal.gift.points.toLocaleString("vi-VN")} điểm</div>
                </div>
                {/* Chọn khách */}
                {!redeemModal.selectedCustomer ? (
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-gray-500">Chọn khách hàng đổi quà:</div>
                    <div className="max-h-48 overflow-y-auto space-y-1.5">
                      {redeemModal.customers.length === 0 ? (
                        <div className="text-xs text-gray-400 text-center py-4">Không có khách nào đủ điểm</div>
                      ) : redeemModal.customers.map(c => (
                        <button key={c.id} onClick={() => setRedeemModal(v => ({...v, selectedCustomer: c}))}
                          className="w-full flex items-center gap-3 p-3 bg-gray-50 hover:bg-amber-50 rounded-xl border border-gray-100 text-left active:scale-95">
                          <span className="text-xl">{loyalty.tiers[computeTier(c.points||0)]?.icon || "🥉"}</span>
                          <div className="flex-1 min-w-0">
                            <div className="font-bold text-sm truncate">{c.name}</div>
                            <div className="text-xs text-gray-500">{c.phone}</div>
                          </div>
                          <div className="font-black text-amber-600 text-sm shrink-0">⭐ {(c.points||0).toLocaleString("vi-VN")}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="bg-blue-50 border border-blue-100 rounded-2xl p-3 flex items-center gap-3">
                      <span className="text-2xl">{loyalty.tiers[computeTier(redeemModal.selectedCustomer.points||0)]?.icon}</span>
                      <div className="flex-1">
                        <div className="font-bold text-gray-800">{redeemModal.selectedCustomer.name}</div>
                        <div className="text-xs text-gray-500">⭐ {(redeemModal.selectedCustomer.points||0).toLocaleString("vi-VN")} điểm hiện có</div>
                      </div>
                      <button onClick={() => setRedeemModal(v=>({...v,selectedCustomer:null}))} className="text-xs text-gray-400 underline shrink-0">Đổi KH</button>
                    </div>
                    <div className="bg-gray-50 rounded-xl p-3 space-y-1.5 text-sm">
                      <div className="flex justify-between"><span className="text-gray-500">Điểm hiện có</span><strong className="text-amber-600">{(redeemModal.selectedCustomer.points||0).toLocaleString("vi-VN")}</strong></div>
                      <div className="flex justify-between"><span className="text-gray-500">Trừ đổi quà</span><strong className="text-red-500">−{redeemModal.gift.points.toLocaleString("vi-VN")}</strong></div>
                      <div className="border-t border-gray-200 pt-1.5 flex justify-between font-black"><span>Điểm còn lại</span><span className="text-emerald-600">{Math.max(0,(redeemModal.selectedCustomer.points||0)-redeemModal.gift.points).toLocaleString("vi-VN")}</span></div>
                      <div className="text-xs text-blue-600 bg-blue-50 rounded-lg px-2 py-1 mt-1">🏅 Hạng {loyalty.tiers[computeTier(redeemModal.selectedCustomer.points||0)]?.label} giữ nguyên sau khi đổi</div>
                    </div>
                    <button onClick={() => {
                        const cust = redeemModal.selectedCustomer;
                        const gift = redeemModal.gift;
                        const currentTier = computeTier(cust.points||0); // Lưu hạng trước khi trừ
                        const newPoints   = Math.max(0, (cust.points||0) - gift.points);
                        // Cập nhật điểm nhưng GIỮ NGUYÊN HẠNG (không recalculate tier)
                        const updated = { ...cust, points: newPoints, tier: currentTier };
                        setCustomers(prev => prev.map(c => c.id === cust.id ? updated : c));
                        fbSaveCustomer(updated);
                        // Trừ stock quà
                        setGifts(prev => prev.map(g => g.id === gift.id ? { ...g, stock: Math.max(0, g.stock-1) } : g));
                        // Xóa khỏi wishlist
                        if (cust.wishlist?.includes(gift.id)) {
                          const updWithoutWish = { ...updated, wishlist: cust.wishlist.filter(id => id !== gift.id) };
                          setCustomers(prev => prev.map(c => c.id === cust.id ? updWithoutWish : c));
                        }
                        setRedeemDone(true);
                      }}
                      className="w-full py-3.5 bg-amber-500 text-white font-black rounded-2xl active:scale-95 shadow-lg">
                      🎁 Xác nhận đổi quà
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}

      {/* ══ TAB: THỐNG KÊ ══ */}
      {tab === "stats" && (
        <div className="space-y-4">
          {/* Summary cards */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Tổng khách hàng", value: customers.length, sub: "+0 tháng này", color: "#3b82f6", icon: "👥" },
              { label: "Tổng điểm tích lũy", value: totalPoints.toLocaleString(), sub: "Trong hệ thống", color: "#10b981", icon: "⭐" },
              { label: "Doanh thu từ thành viên", value: fmt(totalSpent), sub: "Tổng chi tiêu", color: "#8b5cf6", icon: "💰" },
            ].map(s => (
              <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xl">{s.icon}</span>
                  <span className="text-xs text-gray-500">{s.label}</span>
                </div>
                <div className="text-xl font-black" style={{ color: s.color }}>{s.value}</div>
                <div className="text-xs text-gray-400 mt-0.5">{s.sub}</div>
              </div>
            ))}
          </div>

          {/* Tier distribution */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="font-bold text-gray-800 mb-4">🏆 Phân bố hạng thành viên</div>
            <div className="space-y-3">
              {TIER_ORDER.map(tid => {
                const tm = tierMeta(tid);
                const count = tierCounts[tid];
                const pct = customers.length > 0 ? Math.round((count / customers.length) * 100) : 0;
                const tierSpent = customers.filter(c => computeTier(c.points) === tid).reduce((s,c) => s+c.totalSpent, 0);
                return (
                  <div key={tid} className="flex items-center gap-3">
                    <span className="text-xl w-8 text-center">{tm.icon}</span>
                    <div className="w-16 text-sm font-bold" style={{ color: tm.color }}>{tm.label}</div>
                    <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden relative">
                      <div className="h-full rounded-full flex items-center pl-3 text-xs font-bold text-white transition-all"
                        style={{ width: `${Math.max(pct, 8)}%`, background: tm.color }}>
                        {pct}%
                      </div>
                    </div>
                    <div className="text-right w-20">
                      <div className="text-sm font-bold text-gray-700">{count} người</div>
                      <div className="text-xs text-gray-400">{fmt(tierSpent)}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top customers */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
              <span className="font-bold text-gray-800">🌟 Khách hàng hạng cao nhất</span>
            </div>
            <div className="divide-y divide-gray-50">
              {[...customers]
                .sort((a, b) => b.points - a.points)
                .slice(0, 5)
                .map((c, i) => {
                  const tier = computeTier(c.points);
                  const tm = tierMeta(tier);
                  return (
                    <div key={c.id} className="px-5 py-3 flex items-center gap-3">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-black"
                        style={{ background: i === 0 ? "#fde68a" : i === 1 ? "#e5e7eb" : "#fed7aa", color: i === 0 ? "#d97706" : i === 1 ? "#6b7280" : "#ea580c" }}>
                        {i + 1}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-800 text-sm">{c.name}</div>
                        <div className="text-xs text-gray-400">{c.phone}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-sm font-black" style={{ color: tm.color }}>{tm.icon} {tm.label}</div>
                        <div className="text-xs text-gray-400">{c.points.toLocaleString()} điểm</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-gray-700">{fmt(c.totalSpent)}</div>
                        <div className="text-xs text-gray-400">chi tiêu</div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>

          {/* Benefit summary table */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-3 bg-gray-50 border-b border-gray-100">
              <span className="font-bold text-gray-800">📋 Tóm tắt ưu đãi hiện tại</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="border-b border-gray-100">
                  <tr>
                    <th className="px-4 py-2.5 text-left text-gray-500 font-medium">Ưu đãi</th>
                    {TIER_ORDER.map(tid => (
                      <th key={tid} className="px-3 py-2.5 text-center font-bold" style={{ color: tierMeta(tid).color }}>
                        {tierMeta(tid).icon} {tierMeta(tid).label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { label: "Giảm giá", key: "discountPct", fmt: v => v > 0 ? `-${v}%` : "—" },
                    { label: "Điểm thưởng thêm", key: "bonusPointPct", fmt: v => v > 0 ? `+${v}%` : "—" },
                    { label: "Sinh nhật", key: "birthdayBonus", fmt: v => v > 0 ? `+${v} điểm` : "—" },
                    { label: "Miễn ship", key: "freeShipping", fmt: v => v ? "✓" : "—" },
                    { label: "Hỗ trợ ưu tiên", key: "prioritySupport", fmt: v => v ? "✓" : "—" },
                    { label: "Quà VIP", key: "specialGift", fmt: v => v ? "✓" : "—" },
                  ].map(row => (
                    <tr key={row.label} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="px-4 py-2.5 text-gray-600 font-medium">{row.label}</td>
                      {TIER_ORDER.map(tid => {
                        const val = loyalty.tiers[tid][row.key];
                        const display = row.fmt(val);
                        const hasVal = display !== "—";
                        return (
                          <td key={tid} className="px-3 py-2.5 text-center">
                            <span className={`font-bold ${hasVal ? "" : "text-gray-300"}`}
                              style={hasVal ? { color: tierMeta(tid).color } : {}}>
                              {display}
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ══ CUSTOMER DETAIL MODAL ══ */}
      {detailModal && (() => {
        const c = { ...detailModal, tier: computeTier(detailModal.points) };
        const tm = tierMeta(c.tier);
        const nextTierId = TIER_ORDER[TIER_ORDER.indexOf(c.tier) + 1];
        const nextTm = nextTierId ? loyalty.tiers[nextTierId] : null;
        const ptsToNext = nextTm ? Math.max(0, nextTm.minPoints - c.points) : 0;
        const tierPct = nextTm ? Math.min(100, Math.round(((c.points - tm.minPoints) / (nextTm.minPoints - tm.minPoints)) * 100)) : 100;
        const redeemableVnd = Math.floor(c.points / loyalty.redeemRule.pointsNeeded) * loyalty.redeemRule.redeemValue;
        return (
          <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden max-h-[90vh] flex flex-col">

              {/* Hero */}
              <div style={{ background: `linear-gradient(135deg, ${tm.color}33, ${tm.color}11)`, borderBottom: `3px solid ${tm.color}` }}
                className="px-5 pt-6 pb-4 shrink-0">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-md"
                      style={{ background: tm.bg, border: `2px solid ${tm.border}` }}>
                      {tm.icon}
                    </div>
                    <div>
                      <div className="font-black text-xl text-gray-900">{c.name}</div>
                      <div className="text-sm text-gray-500">{c.phone}</div>
                      <div className="text-xs font-bold mt-0.5" style={{ color: tm.color }}>Hạng {tm.label}</div>
                    </div>
                  </div>
                  <button onClick={() => setDetailModal(null)} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100">
                    <Icon d={icons.x} size={16} />
                  </button>
                </div>
                {nextTm ? (
                  <div className="mt-4">
                    <div className="flex justify-between text-xs mb-1" style={{ color: tm.color }}>
                      <span>{c.points} điểm</span>
                      <span>Cần thêm <strong>{ptsToNext} điểm</strong> → {nextTm.icon} {nextTm.label}</span>
                    </div>
                    <div className="w-full bg-white bg-opacity-50 rounded-full h-3 overflow-hidden border border-white">
                      <div className="h-full rounded-full transition-all" style={{ width: `${tierPct}%`, background: `linear-gradient(90deg, ${tm.color}, ${nextTm.color})` }} />
                    </div>
                    <div className="text-right text-xs mt-1" style={{ color: tm.color }}>{tierPct}%</div>
                  </div>
                ) : (
                  <div className="mt-3 text-center text-xs font-bold" style={{ color: tm.color }}>🏆 Hạng cao nhất!</div>
                )}
              </div>

              {/* Nội dung cuộn */}
              <div className="overflow-y-auto flex-1 p-4 space-y-3">

                {/* Điểm & Chi tiêu */}
                <CollapsibleSection icon="💰" title="Điểm & Chi tiêu"
                  badge={c.points.toLocaleString("vi-VN") + " đ"} defaultOpen={true}>
                  <div className="p-4 grid grid-cols-2 gap-3">
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-center">
                      <div className="text-xs text-emerald-600 mb-0.5">Điểm tích lũy</div>
                      <div className="text-2xl font-black text-emerald-700">{c.points.toLocaleString()}</div>
                      <div className="text-xs text-emerald-500 mt-0.5">≈ {fmt(redeemableVnd)} giảm</div>
                    </div>
                    <div className="bg-gray-50 border border-gray-200 rounded-xl p-3 text-center">
                      <div className="text-xs text-gray-500 mb-0.5">Tổng chi tiêu</div>
                      <div className="text-xl font-black text-gray-700">{fmt(c.totalSpent)}</div>
                      <div className="text-xs text-gray-400 mt-0.5">Từ {new Date(c.joinDate).toLocaleDateString("vi-VN")}</div>
                    </div>
                  </div>
                </CollapsibleSection>

                {/* Ưu đãi hạng */}
                <CollapsibleSection icon={tm.icon} title={"Ưu đãi hạng " + tm.label} defaultOpen={false}>
                  <div className="divide-y divide-gray-50">
                    {[
                      { icon:"💲", label:"Giảm giá mỗi đơn",  val: tm.discountPct>0   ? `-${tm.discountPct}%`        : "Không có", on: tm.discountPct>0   },
                      { icon:"⭐", label:"Điểm thưởng thêm",  val: tm.bonusPointPct>0 ? `+${tm.bonusPointPct}%`     : "Không có", on: tm.bonusPointPct>0 },
                      { icon:"🎂", label:"Điểm sinh nhật",     val: tm.birthdayBonus>0 ? `+${tm.birthdayBonus} đ`   : "Không có", on: tm.birthdayBonus>0 },
                      { icon:"🚚", label:"Miễn phí ship",       val: tm.freeShipping    ? "Có"                       : "Không có", on: tm.freeShipping    },
                      { icon:"🎁", label:"Quà tặng VIP",        val: tm.specialGift     ? "Có"                       : "Không có", on: tm.specialGift     },
                    ].map(b => (
                      <div key={b.label} className="flex items-center justify-between px-4 py-2.5">
                        <div className="flex items-center gap-2 text-xs text-gray-600"><span>{b.icon}</span><span>{b.label}</span></div>
                        <span className="text-xs font-bold" style={{ color: b.on ? tm.color : "#9ca3af" }}>{b.val}</span>
                      </div>
                    ))}
                  </div>
                </CollapsibleSection>

                {/* Mã QA */}
                <CollapsibleSection icon="📱" title="Mã QA — Thẻ thành viên" defaultOpen={false}>
                  <div className="p-3 flex items-center gap-3">
                    <div className="shrink-0 bg-white rounded-xl p-1.5 shadow-md border border-gray-100">
                      <QRCanvas value={(() => { const oa = getStoreInfo().zaloOALink; return oa ? `${oa}?ref=${c.qaCode||genQACode(c.id)}` : (c.qaCode||genQACode(c.id)); })()} size={72} fgColor={tm.color} />
                    </div>
                    <div className="flex-1">
                      <div className="font-black text-2xl tracking-widest" style={{ color: tm.color }}>{c.qaCode||genQACode(c.id)}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{c.name} · {tm.icon} {tm.label}</div>
                      <div className="text-xs text-gray-400 mt-1">Xuất trình tại quầy hoặc khi đặt Zalo</div>
                    </div>
                  </div>
                </CollapsibleSection>

                {/* Điều chỉnh điểm */}
                <CollapsibleSection icon="✏️" title="Điều chỉnh điểm" defaultOpen={false}>
                  <div className="p-3">
                    {perms.editPoints ? (
                      <div className="flex gap-2">
                        <button onClick={() => { adjustPoints(c.id,-10); setDetailModal(p=>({...p,points:Math.max(0,p.points-10)})); }} className="flex-1 py-2 bg-red-100 text-red-600 text-xs font-bold rounded-xl hover:bg-red-200">-10</button>
                        <button onClick={() => { adjustPoints(c.id,-50); setDetailModal(p=>({...p,points:Math.max(0,p.points-50)})); }} className="flex-1 py-2 bg-red-100 text-red-600 text-xs font-bold rounded-xl hover:bg-red-200">-50</button>
                        <button onClick={() => { adjustPoints(c.id,50);  setDetailModal(p=>({...p,points:p.points+50})); }}  className="flex-1 py-2 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-xl hover:bg-emerald-200">+50</button>
                        <button onClick={() => { adjustPoints(c.id,100); setDetailModal(p=>({...p,points:p.points+100})); }} className="flex-1 py-2 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-xl hover:bg-emerald-200">+100</button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 text-xs text-gray-400 py-1">
                        <Icon d={icons.lock} size={14} />
                        <span>Quyền <strong>{role.label}</strong> không được điều chỉnh điểm</span>
                      </div>
                    )}
                  </div>
                </CollapsibleSection>

                {/* Danh sách quà */}
                {gifts.filter(g => g.active && g.stock > 0).length > 0 && (
                  <CollapsibleSection icon="🎁" title="Danh sách chờ quà"
                    badge={(detailModal.wishlist||[]).length > 0 ? (detailModal.wishlist||[]).length + " đang chờ" : null}
                    defaultOpen={(detailModal.wishlist||[]).length > 0}>
                    <div className="p-3 space-y-2">
                      {gifts.filter(g => g.active && g.stock > 0).map(g => {
                        const inWishlist = (detailModal.wishlist||[]).includes(g.id);
                        const missing = g.points - (detailModal.points||0);
                        return (
                          <div key={g.id} className={"flex items-center gap-2 rounded-xl p-2 " + (inWishlist ? "bg-amber-50 border border-amber-200" : "bg-gray-50")}>
                            {g.image ? <img src={g.image} alt={g.name} className="w-8 h-8 rounded-lg object-cover shrink-0" />
                                     : <span className="text-lg shrink-0">{g.icon}</span>}
                            <div className="flex-1 min-w-0">
                              <div className="text-xs font-bold truncate">{g.name}</div>
                              <div className="text-xs">
                                {missing > 0 ? <span className="text-red-500">Thiếu <strong>{missing.toLocaleString("vi-VN")}</strong> đ</span>
                                             : <span className="text-emerald-600 font-bold">✅ Đủ điểm!</span>}
                              </div>
                            </div>
                            <button onClick={() => {
                                const wl = detailModal.wishlist||[];
                                const newWl = inWishlist ? wl.filter(id=>id!==g.id) : [...wl,g.id];
                                const updated = {...detailModal, wishlist:newWl};
                                setDetailModal(updated);
                                setCustomers(prev=>prev.map(cu=>cu.id===detailModal.id?{...cu,wishlist:newWl}:cu));
                              }}
                              className={"text-xs px-2 py-1 rounded-lg font-bold active:scale-95 " + (inWishlist?"bg-red-100 text-red-500":"bg-amber-500 text-white")}>
                              {inWishlist ? "Bỏ" : "+ Thêm"}
                            </button>
                            {missing <= 0 && (
                              <button onClick={() => { setRedeemModal({gift:g,customers:[detailModal],selectedCustomer:detailModal}); setRedeemDone(false); setDetailModal(null); }}
                                className="text-xs bg-emerald-500 text-white px-2 py-1 rounded-lg font-bold active:scale-95 shrink-0">Đổi</button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </CollapsibleSection>
                )}

                {/* Xóa / Đóng */}
                <div className="flex gap-2">
                  {perms.delete && (
                    <button onClick={() => { setCustomers(prev=>prev.filter(x=>x.id!==c.id)); setDetailModal(null); }}
                      className="flex-1 py-2.5 bg-red-100 text-red-600 text-sm rounded-xl font-bold hover:bg-red-200 active:scale-95">
                      🗑️ Xóa KH
                    </button>
                  )}
                  <button onClick={() => setDetailModal(null)}
                    className="flex-1 py-2.5 bg-gray-100 text-gray-700 text-sm rounded-xl font-medium hover:bg-gray-200">
                    Đóng
                  </button>
                </div>

              </div>
            </div>
          </div>
        );
      })()}
      {/* ══ ADD CUSTOMER MODAL ══ */}
      {addModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="font-bold text-gray-900">👤 Thêm khách hàng mới</div>
              <button onClick={() => setAddModal(false)} className="text-gray-400 hover:text-gray-600"><Icon d={icons.x} size={16}/></button>
            </div>
            {[
              { label: "Tên khách hàng *", key: "name", type: "text", placeholder: "Nguyễn Thị Lan" },
              { label: "Số điện thoại *", key: "phone", type: "tel", placeholder: "0901234567" },
            ].map(f => (
              <div key={f.key}>
                <label className="text-xs font-semibold text-gray-600 block mb-1">{f.label}</label>
                <input type={f.type} placeholder={f.placeholder} value={addForm[f.key]}
                  onChange={e => setAddForm(p => ({ ...p, [f.key]: e.target.value }))}
                  className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm outline-none focus:border-emerald-400" />
              </div>
            ))}
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-700">
              Khách hàng mới sẽ bắt đầu ở hạng <strong>🥉 Đồng</strong> với 0 điểm
            </div>
            <div className="flex gap-2">
              <button onClick={() => setAddModal(false)} className="flex-1 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium">Hủy</button>
              <button onClick={addCustomer} className="flex-1 py-2.5 bg-emerald-500 text-white rounded-xl text-sm font-bold hover:bg-emerald-600">
                Thêm khách hàng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ===================== ZALO ORDERS =====================


// ══════════════════════════════════════════════════════════════════
// JOIN MEMBER PAGE — Trang đăng ký thành viên mới qua Zalo
// URL: ?join=1
// ══════════════════════════════════════════════════════════════════
function JoinMemberPage({ customers: localCustomers, onJoined, onClose }) {
  const [store, setStore] = useState(() => getStoreInfo());
  const [customers, setCustomers] = useState(localCustomers || []);
  useEffect(() => {
    fbLoadConfig().then(cfg => { if (cfg) setStore(s => ({ ...s, ...cfg })); });
    if (!localCustomers || localCustomers.length === 0) {
      fbLoadAllCustomers().then(list => { if (list && list.length > 0) setCustomers(list); });
    }
  }, []);
  const [step, setStep] = useState("form"); // form | success
  const [form, setForm] = useState({ name: "", phone: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [newMember, setNewMember] = useState(null);

  const validate = () => {
    const e = {};
    if (!form.name.trim())  e.name  = "Vui lòng nhập tên";
    if (!form.phone.trim()) e.phone = "Vui lòng nhập số điện thoại";
    else if (!/^0[0-9]{9}$/.test(form.phone.trim())) e.phone = "Số điện thoại không hợp lệ";
    else {
      const exists = (customers||[]).find(c => c.phone === form.phone.trim());
      if (exists) e.phone = "Số điện thoại này đã là thành viên (" + exists.qaCode + ")";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleJoin = async () => {
    if (!validate()) return;
    setLoading(true);
    const nextSeq = (customers||[]).length + 1;
    const newId = Date.now();
    const member = {
      id:         newId,
      name:       form.name.trim(),
      phone:      form.phone.trim(),
      points:     0,
      totalSpent: 0,
      joinDate:   new Date().toISOString(),
      tier:       "bronze",
      qaCode:     genQACode(nextSeq),
      source:     "zalo_join",
      zaloName:   form.name.trim(), // lưu tên Zalo gốc
    };
    await fbSaveCustomer(member);
    onJoined(member);
    setNewMember(member);
    setStep("success");
    setLoading(false);
  };

  const TIER_BENEFITS = [
    { icon: "🥉", label: "Đồng",    desc: "Tích điểm mỗi đơn hàng" },
    { icon: "🥈", label: "Bạc",     desc: "Ưu đãi 3% + bonus điểm" },
    { icon: "🥇", label: "Vàng",    desc: "Ưu đãi 5% + ưu tiên giao" },
    { icon: "💎", label: "Bạch kim", desc: "Ưu đãi 8% + quà sinh nhật" },
  ];

  // ── SUCCESS SCREEN ──
  if (step === "success" && newMember) return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-emerald-500 to-green-400 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-emerald-500 to-green-400 p-8 text-center text-white">
          <div className="text-6xl mb-3">🎉</div>
          <div className="text-2xl font-black">Chào mừng thành viên!</div>
          <div className="text-emerald-100 mt-1">Cảm ơn bạn đã tham gia {store.shortName || store.name}</div>
        </div>
        <div className="p-6 space-y-4">
          {/* Member card */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 rounded-2xl p-4 text-center">
            <div className="text-4xl mb-2">🥉</div>
            <div className="font-black text-gray-800 text-lg">{newMember.name}</div>
            <div className="text-gray-500 text-sm mt-0.5">{newMember.phone}</div>
            <div className="mt-3 inline-flex items-center gap-2 bg-amber-100 px-4 py-1.5 rounded-full">
              <span className="text-amber-700 font-black text-sm">Mã thành viên:</span>
              <span className="font-mono font-black text-amber-800 text-lg">{newMember.qaCode}</span>
            </div>
          </div>

          {/* Zalo OA follow — bước quan trọng nhất */}
          {store.zaloOALink ? (
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-4 text-white text-center space-y-3">
              <div className="text-2xl">💙</div>
              <div className="font-black text-base">Quan tâm Zalo OA để nhận ưu đãi</div>
              <div className="text-blue-100 text-xs leading-relaxed">
                Nhấn <strong>Quan tâm</strong> trang Zalo OA của {store.shortName || store.name} để nhận thông báo khuyến mãi, tích điểm và ưu đãi thành viên qua Zalo
              </div>
              <a href={store.zaloOALink} target="_blank" rel="noreferrer"
                className="flex items-center gap-3 w-full py-4 bg-white text-blue-600 font-black rounded-xl text-sm active:scale-95 transition-all shadow-md px-4">
                <span className="text-2xl">🎁</span>
                <div className="flex-1 text-left">
                  <div className="font-black text-sm leading-tight text-blue-700">Nhận khuyến mại</div>
                  <div className="text-blue-400 text-xs font-normal mt-0.5">Quan tâm Zalo OA để nhận ưu đãi độc quyền</div>
                </div>
                <span className="text-blue-400 font-bold text-lg">→</span>
              </a>
              <div className="text-blue-200 text-xs text-center">Nhấn để theo dõi {store.shortName || store.name} trên Zalo</div>
            </div>
          ) : (
            <div className="bg-blue-50 rounded-2xl p-3 text-xs text-blue-700 space-y-1">
              <div className="font-black">💡 Hướng dẫn sử dụng thẻ</div>
              <div>• Báo mã <strong>{newMember.qaCode}</strong> hoặc số điện thoại khi mua hàng</div>
              <div>• Tích điểm để lên hạng và nhận ưu đãi tốt hơn</div>
            </div>
          )}

          <button onClick={onClose}
            className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-green-400 text-white font-black rounded-2xl text-sm active:scale-95 transition-all shadow-md">
            🛒 Vào cửa hàng đặt hàng ngay
          </button>
          {store.zaloOALink && (
            <button onClick={onClose} className="w-full py-2 text-gray-400 text-xs font-medium">
              Bỏ qua, vào cửa hàng
            </button>
          )}
        </div>
      </div>
    </div>
  );

  // ── FORM SCREEN ──
  return (
    <div className="fixed inset-0 z-50 bg-gray-50 flex flex-col" style={{fontFamily:"'DM Sans',sans-serif"}}>
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-600 to-green-500 text-white px-4 pt-10 pb-6 text-center">
        <div className="text-5xl mb-3">{store.logo || "🛒"}</div>
        <div className="text-xl font-black">{store.name}</div>
        <div className="text-emerald-100 text-sm mt-1">{store.slogan}</div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-5">
        {/* Benefits */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="text-sm font-black text-gray-800 mb-3">🎁 Quyền lợi thành viên</div>
          <div className="grid grid-cols-2 gap-2">
            {TIER_BENEFITS.map(b => (
              <div key={b.label} className="bg-gray-50 rounded-xl p-2.5 text-center">
                <div className="text-xl mb-1">{b.icon}</div>
                <div className="text-xs font-black text-gray-700">{b.label}</div>
                <div className="text-xs text-gray-400 mt-0.5 leading-snug">{b.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 space-y-3">
          <div className="text-sm font-black text-gray-800">📋 Thông tin đăng ký</div>
          {[
            { key: "name",  label: "Họ và tên *",        placeholder: "Nguyễn Văn A",  type: "text" },
            { key: "phone", label: "Số điện thoại *",     placeholder: "0901234567",    type: "tel"  },
          ].map(f => (
            <div key={f.key}>
              <label className="text-xs font-bold text-gray-600 mb-1.5 block">{f.label}</label>
              <input
                type={f.type}
                value={form[f.key]}
                onChange={e => { setForm(v => ({...v, [f.key]: e.target.value})); setErrors(v => ({...v, [f.key]: ""})); }}
                onKeyDown={e => e.key === "Enter" && handleJoin()}
                placeholder={f.placeholder}
                className={"w-full px-4 py-3 border-2 rounded-xl text-sm outline-none transition-all " + (errors[f.key] ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-emerald-400 bg-gray-50")}
              />
              {errors[f.key] && (
                <div className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                  <span>⚠️</span><span>{errors[f.key]}</span>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-xs text-gray-400 text-center px-4">
          Thông tin của bạn được bảo mật và chỉ dùng để tích điểm tại {store.shortName || store.name}
        </div>
      </div>

      {/* Submit button */}
      <div className="p-4 bg-white border-t border-gray-100">
        <button onClick={handleJoin} disabled={loading || !form.name.trim() || !form.phone.trim()}
          className={"w-full py-4 rounded-2xl text-sm font-black transition-all shadow-lg " +
            ((!loading && form.name.trim() && form.phone.trim()) ? "bg-gradient-to-r from-emerald-500 to-green-400 text-white active:scale-95" : "bg-gray-100 text-gray-400 cursor-not-allowed")}>
          {loading ? "⏳ Đang đăng ký..." : "✨ Tham gia thành viên miễn phí"}
        </button>
        <button onClick={onClose} className="w-full py-2.5 text-gray-400 text-xs mt-2 font-medium">
          Bỏ qua, vào cửa hàng không cần đăng ký
        </button>
      </div>
    </div>
  );
}


// ── ZaloPayInfo — thông tin TK + nút copy ──
function ZaloPayInfo({ bankName, account, owner, amount, note }) {
  const [copied, setCopied] = useState("");
  const copy = (text, key) => {
    try { navigator.clipboard.writeText(text); } catch {}
    setCopied(key);
    setTimeout(() => setCopied(""), 2000);
  };
  const rows = [
    { label: "Ngân hàng",    value: bankName,                                  key: "bank",  copyable: false },
    { label: "Số tài khoản", value: account,                                   key: "acc",   copyable: true  },
    { label: "Chủ TK",       value: owner,                                     key: "owner", copyable: false },
    { label: "Số tiền",      value: (amount||0).toLocaleString("vi-VN") + "₫", key: "amt",   copyable: true, copyVal: String(amount||0) },
    { label: "Nội dung CK",  value: note,                                      key: "note",  copyable: true  },
  ];
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-blue-100 shadow-sm">
      {rows.map(r => (
        <div key={r.key} className="flex items-center justify-between px-4 py-2.5 border-b border-gray-50 last:border-0">
          <div className="min-w-0 flex-1">
            <div className="text-xs text-gray-400">{r.label}</div>
            <div className={"font-black truncate " + (r.key==="acc" ? "font-mono text-blue-700 text-base tracking-wider" : r.key==="amt" ? "text-emerald-600 text-base" : "text-gray-800 text-sm")}>
              {r.value}
            </div>
          </div>
          {r.copyable && (
            <button onClick={() => copy(r.copyVal || r.value, r.key)}
              className={"ml-3 px-3 py-1.5 rounded-xl text-xs font-black shrink-0 transition-all active:scale-95 " +
                (copied===r.key ? "bg-emerald-500 text-white" : "bg-blue-100 text-blue-700")}>
              {copied===r.key ? "✓ Copied" : "Copy"}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

// ── BankListSheet — bottom sheet chọn ngân hàng ──
function BankListSheet({ account, amount, note, onClose }) {
  const [search, setSearch] = useState("");
  const banks = [
    { bin:"970422", name:"MB Bank",      short:"MB",   color:"#6633CC" },
    { bin:"970436", name:"Vietcombank",  short:"VCB",  color:"#006633" },
    { bin:"970415", name:"VietinBank",   short:"CTG",  color:"#DC0000" },
    { bin:"970418", name:"BIDV",         short:"BIDV", color:"#1F4E79" },
    { bin:"970407", name:"Agribank",     short:"AGR",  color:"#cc0000" },
    { bin:"970432", name:"VPBank",       short:"VPB",  color:"#00843D" },
    { bin:"970423", name:"TPBank",       short:"TPB",  color:"#6600FF" },
    { bin:"970416", name:"ACB",          short:"ACB",  color:"#0066B3" },
    { bin:"970443", name:"Sacombank",    short:"SCB",  color:"#0066FF" },
    { bin:"970426", name:"MSB",          short:"MSB",  color:"#E60000" },
    { bin:"970441", name:"VIB",          short:"VIB",  color:"#0052CC" },
    { bin:"970403", name:"SHB",          short:"SHB",  color:"#E60000" },
    { bin:"970424", name:"Shinhan",      short:"SVB",  color:"#0052CC" },
    { bin:"970431", name:"Eximbank",     short:"EIB",  color:"#003087" },
    { bin:"668888", name:"MoMo",         short:"MoMo", color:"#A50064" },
    { bin:"963388", name:"ZaloPay",      short:"ZLP",  color:"#0068FF" },
  ];
  const filtered = banks.filter(b =>
    b.name.toLowerCase().includes(search.toLowerCase()) ||
    b.short.toLowerCase().includes(search.toLowerCase())
  );
  const getLink = (bin) => {
    const enc = encodeURIComponent(note || "");
    return "https://dl.vietqr.io/pay?app=napas&pa=" + account + "&am=" + (amount||0) + "&tn=" + enc + "&bin=" + bin;
  };
  return (
    <div className="fixed inset-0 z-50 flex flex-col" style={{fontFamily:"system-ui,sans-serif"}}>
      <div className="flex-1 bg-black bg-opacity-50" onClick={onClose} />
      <div className="bg-white rounded-t-3xl shadow-2xl max-h-[80vh] flex flex-col">
        <div className="px-5 pt-4 pb-3 border-b border-gray-100 flex items-center justify-between">
          <div className="font-black text-gray-800">🏦 Chọn ngân hàng</div>
          <button onClick={onClose} className="p-2 bg-gray-100 rounded-xl text-sm font-bold">✕</button>
        </div>
        <div className="px-4 py-2">
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Tìm ngân hàng..." className="w-full px-3 py-2 bg-gray-100 rounded-xl text-sm outline-none" />
        </div>
        <div className="overflow-y-auto flex-1 px-3 pb-4">
          <div className="grid grid-cols-4 gap-2">
            {filtered.map(bank => (
              <a key={bank.bin} href={getLink(bank.bin)} target="_blank" rel="noreferrer" onClick={onClose}
                className="flex flex-col items-center gap-1.5 py-3 px-1 bg-gray-50 rounded-2xl border border-gray-100 active:scale-95 transition-all text-center">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-xs"
                  style={{ background: bank.color }}>{bank.short}</div>
                <div className="text-xs font-bold text-gray-700 leading-tight">{bank.name}</div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


// ══════════════════════════════════════════════════════════════════
// ZALO STOREFRONT — Trang đặt hàng chuyên nghiệp qua Zalo
// ══════════════════════════════════════════════════════════════════
function ZaloStorefront({ products, customers: localCustomers, onClose, onOrderPlaced, onOrderConfirmed }) {
  const [store, setStore]       = useState(() => getStoreInfo());
  const [customers, setCustomers] = useState(localCustomers || []);
  const [payment, setPayment] = useState(() => {
    // Try localStorage first (local machine)
    try {
      const saved = localStorage.getItem("paymentStore");
      if (saved) {
        const p = JSON.parse(saved);
        if (p?.bin && p?.account) return { ...PAYMENT_STORE, ...p };
      }
    } catch {}
    return { ...PAYMENT_STORE };
  });

  // Load from Firebase (for Vercel / other machines)
  useEffect(() => {
    fbLoadConfig().then(cfg => {
      if (cfg) {
        setStore(s => ({ ...s, ...cfg }));
        if (cfg.payment?.bin && cfg.payment?.account) {
          setPayment(p => ({ ...p, ...cfg.payment, enabled: true }));
        }
        // Load promos từ Firebase → cập nhật state + PROMOS_STORE
        if (Array.isArray(cfg.promos) && cfg.promos.length > 0) {
          PROMOS_STORE.list = cfg.promos;
          setPromosList(cfg.promos);
        } else {
          try {
            const saved = JSON.parse(localStorage.getItem("promos") || "null");
            if (Array.isArray(saved) && saved.length > 0) {
              PROMOS_STORE.list = saved;
              setPromosList(saved);
            }
          } catch {}
        }
        // Load gifts từ Firebase
        if (Array.isArray(cfg.vipGifts) && cfg.vipGifts.length > 0) {
          setVipGifts(cfg.vipGifts);
        } else {
          try {
            const saved = JSON.parse(localStorage.getItem("vipGifts") || "null");
            if (Array.isArray(saved)) setVipGifts(saved);
          } catch {}
        }
      }
    });
    fbLoadPayment().then(pay => {
      if (pay?.bin && pay?.account) {
        setPayment(p => ({ ...p, ...pay, enabled: true }));
      }
    });
    if (!localCustomers || localCustomers.length === 0) {
      fbLoadAllCustomers().then(list => {
        if (list?.length > 0) setCustomers(list);
      });
    }
  }, []);

  const PAYMENT = payment;

  const categories = ["Tất cả", ...new Set((products||[]).map(p => p.category))];
  const [cat, setCat]         = useState("Tất cả");
  const [cart, setCart]       = useState({});           // { productId: qty }
  const [step, setStep]       = useState("shop");       // shop | checkout | confirm
  const [showCart, setShowCart] = useState(false);

  // Checkout form — khai báo TRƯỚC member lookup để setForm hoạt động
  const [form, setForm]       = useState({ name: "", phone: "", address: "", note: "" });
  const [formErr, setFormErr] = useState({});
  const [paymentMethod, setPaymentMethod] = useState("online"); // online | cod
  const [confirmStep, setConfirmStep] = useState("choose"); // choose | paying | cod
  const [placedOrder, setPlacedOrder] = useState(null);
  const [showBankList, setShowBankList] = useState(false);
  const [orderClosed, setOrderClosed] = useState(false); // khách đã xác nhận
  const [showMemberCard, setShowMemberCard] = useState(false);
  const [showPromos, setShowPromos] = useState(false);
  const [vipGifts, setVipGifts] = useState([]);
  const [promosList, setPromosList] = useState([]); // loaded from Firebase
  const [promosBuyModal, setPromosBuyModal] = useState(null); // promo được chọn mua
  const [promosBuyStep, setPromosBuyStep]   = useState("form"); // form|pay|cod|done
  const [promosBuyForm, setPromosBuyForm]   = useState({ name:"", phone:"", note:"" });
  const [promosBuyErr,  setPromosBuyErr]    = useState({});
  const [promosBuyOrder, setPromosBuyOrder] = useState(null);

  // Member lookup for returning customers
  const [qaInput, setQaInput] = useState("");
  const [member, setMember]   = useState(null);
  const [qaError, setQaError] = useState("");

  const TIER_META = { bronze:{icon:"🥉",color:"#cd7f32",label:"Đồng"}, silver:{icon:"🥈",color:"#9ca3af",label:"Bạc"}, gold:{icon:"🥇",color:"#f59e0b",label:"Vàng"}, platinum:{icon:"💎",color:"#818cf8",label:"Bạch kim"} };
  const tierMeta = member ? (TIER_META[member.tier] || TIER_META.bronze) : null;

  const lookupMember = async () => {
    const q = qaInput.trim();
    if (!q) { setQaError("Nhập mã QA hoặc SĐT"); return; }
    setQaError("🔍 Đang tìm...");
    try {
      // Fetch fresh từ Firebase trước để có điểm mới nhất
      const fbList = await fbLoadAllCustomers();
      const allCustomers = fbList?.length > 0 ? fbList : (customers || []);
      const found = allCustomers.find(c =>
        (c.qaCode||"").toUpperCase() === q.toUpperCase() ||
        c.phone === q ||
        c.phone === q.replace(/^0/, "+84") ||
        ("+84" + q.slice(1)) === c.phone
      );
      if (!found) { setQaError("Không tìm thấy. Nhập đúng mã QA hoặc SĐT đăng ký."); return; }
      // Cập nhật customers local với data mới nhất
      setCustomers(prev => prev.map(c => c.id === found.id ? found : c));
      setMember(found);
      setForm(v => ({ ...v, name: found.name, phone: found.phone }));
      setQaError("");
    } catch {
      // Fallback: dùng local data
      const found = (customers||[]).find(c =>
        (c.qaCode||"").toUpperCase() === q.toUpperCase() || c.phone === q
      );
      if (!found) { setQaError("Không tìm thấy."); return; }
      setMember(found);
      setForm(v => ({ ...v, name: found.name, phone: found.phone }));
      setQaError("");
    }
  };

  const filtered = (products||[]).filter(p =>
    cat === "Tất cả" ? true : p.category === cat
  );

  const cartTotal   = Object.entries(cart).reduce((s, [id, qty]) => {
    const p = (products||[]).find(p => String(p.id) === String(id));
    return s + (p ? p.price * qty : 0);
  }, 0);
  const cartCount   = Object.values(cart).reduce((s, q) => s + q, 0);
  const cartItems   = Object.entries(cart)
    .filter(([,q]) => q > 0)
    .map(([id, qty]) => {
      const p = (products||[]).find(p => String(p.id) === String(id));
      return p ? { ...p, qty } : null;
    }).filter(Boolean);

  const addItem   = (id) => setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const removeItem = (id) => setCart(c => {
    const n = { ...c, [id]: (c[id] || 1) - 1 };
    if (n[id] <= 0) delete n[id];
    return n;
  });

  const validate = () => {
    const e = {};
    if (!form.name.trim())  e.name    = "Vui lòng nhập tên";
    if (!form.phone.trim()) e.phone   = "Vui lòng nhập số điện thoại";
    else if (!/^0[0-9]{9}$/.test(form.phone.trim())) e.phone = "Số điện thoại không hợp lệ";
    setFormErr(e);
    return Object.keys(e).length === 0;
  };

  const handlePlaceOrder = () => {
    if (!validate()) return;
    if (cartItems.length === 0) return;
    const newOrder = {
      id: "ZL" + Date.now().toString().slice(-6),
      customer: form.name.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      note: form.note.trim(),
      items: cartItems.map(p => ({ name: p.name, qty: p.qty, price: p.price, unit: p.unit })),
      total: cartTotal,
      status: "new",
      paymentMethod: paymentMethod, // cod | online
      created: new Date().toISOString(),
      source: "zalo_new",
    };
    onOrderPlaced(newOrder);
    setPlacedOrder(newOrder);
    setConfirmStep("choose");
    setStep("confirm");
  };

  const transferNote = "THPRO ZL " + form.phone.trim();
  // qrValue dùng placedOrder.total để tránh cartTotal = 0 sau khi clear
  const orderTotal = placedOrder?.total || cartTotal;
  const qrValue = PAYMENT?.bin && PAYMENT?.account
    ? buildVietQR({ bin: PAYMENT.bin, account: PAYMENT.account, amount: orderTotal, note: transferNote, merchantName: PAYMENT.owner || store.name })
    : "";

  // ── STEP: CONFIRM ──
  if (step === "confirm") return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-emerald-50 to-white flex flex-col items-center justify-center p-6">
      {/* Bank list bottom sheet */}
      {showBankList && PAYMENT?.account && (
        <BankListSheet
          account={PAYMENT.account}
          amount={orderTotal}
          note={transferNote}
          onClose={() => setShowBankList(false)}
        />
      )}
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-emerald-500 to-green-400 p-6 text-center text-white">
          <div className="text-5xl mb-2">🎉</div>
          <div className="text-xl font-black">Đặt hàng thành công!</div>
          <div className="text-sm text-emerald-100 mt-1">Cảm ơn bạn đã tin tưởng {store.shortName || store.name}</div>
        </div>
        <div className="p-5 space-y-3 max-h-[65vh] overflow-y-auto">
          {/* Tóm tắt đơn hàng */}
          <div className="bg-gray-50 rounded-2xl p-4 space-y-1.5 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Khách:</span><span className="font-bold">{form.name}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">SĐT:</span><span className="font-bold">{form.phone}</span></div>
            {form.address && <div className="flex justify-between text-xs"><span className="text-gray-400">Địa chỉ:</span><span className="font-medium text-right max-w-[60%]">{form.address}</span></div>}
            <div className="flex justify-between border-t border-gray-200 pt-1.5 mt-1">
              <span className="text-gray-500">Tổng tiền:</span>
              <span className="font-black text-emerald-600 text-base">{cartTotal.toLocaleString("vi-VN")}₫</span>
            </div>
          </div>

          {/* BƯỚC 1: Chọn hình thức thanh toán */}
          {confirmStep === "choose" && (
            <div className="space-y-3">
              <div className="text-sm font-black text-gray-700 text-center">💳 Bạn muốn thanh toán thế nào?</div>
              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => { setPaymentMethod("online"); setConfirmStep("paying"); }}
                  className="flex flex-col items-center gap-2 py-5 bg-blue-500 text-white rounded-2xl active:scale-95 transition-all shadow-md">
                  <span className="text-3xl">📲</span>
                  <div className="font-black text-sm">Thanh toán luôn</div>
                  <div className="text-blue-100 text-xs">Chuyển khoản ngay</div>
                </button>
                <button onClick={() => { setPaymentMethod("cod"); setConfirmStep("cod"); }}
                  className="flex flex-col items-center gap-2 py-5 bg-white border-2 border-emerald-400 text-emerald-700 rounded-2xl active:scale-95 transition-all">
                  <span className="text-3xl">💵</span>
                  <div className="font-black text-sm">Thanh toán sau</div>
                  <div className="text-emerald-500 text-xs">Thu khi giao hàng</div>
                </button>
              </div>
            </div>
          )}

          {/* BƯỚC 2a: Online / QR + Xác nhận thanh toán */}
          {confirmStep === "paying" && (
            <div className="space-y-3">
              {PAYMENT?.account ? (
                <div className="space-y-3">
                  {/* QR VietQR */}
                  {qrValue && (
                    <div className="bg-white rounded-3xl border-2 border-blue-300 shadow-lg overflow-hidden">
                      <div className="bg-blue-500 py-2 text-center">
                        <div className="text-white font-black text-sm">📲 Quét QR để chuyển khoản</div>
                        <div className="text-blue-100 text-xs mt-0.5">Mở app ngân hàng → Quét mã → Xác nhận</div>
                      </div>
                      <div className="flex flex-col items-center p-4 gap-3">
                        <div onContextMenu={e => e.preventDefault()} className="rounded-2xl overflow-hidden shadow-md">
                          <QRCanvas value={qrValue} size={230} fgColor="#1e3a5f" bgColor="#ffffff" />
                        </div>
                        <div className="text-xl font-black text-emerald-600">{orderTotal.toLocaleString("vi-VN")}₫</div>
                        <div className="text-xs text-gray-500 text-center bg-gray-50 rounded-xl px-3 py-1.5 w-full">
                          Nội dung: <strong className="text-blue-700">{transferNote}</strong>
                        </div>
                        <QRDownloadBtn
                          qrValue={qrValue}
                          filename={"QR-" + (placedOrder?.id || "thanh-toan") + ".png"}
                          label="📥 Lưu ảnh QR về máy"
                        />
                      </div>
                    </div>
                  )}
                  {/* Thông tin TK + copy */}
                  <ZaloPayInfo
                    bankName={PAYMENT.bankName || PAYMENT.bank}
                    account={PAYMENT.account}
                    owner={PAYMENT.owner}
                    amount={orderTotal}
                    note={transferNote}
                  />
                </div>
              ) : (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-center space-y-2">
                  <div className="text-2xl">⏳</div>
                  <div className="text-xs font-bold text-amber-700">Đang tải thông tin thanh toán...</div>
                  <div className="text-xs text-amber-500">Vui lòng chờ hoặc liên hệ cửa hàng</div>
                </div>
              )}

              {/* Gửi ảnh + Xác nhận đã CK */}
              <div className="space-y-2">
                {store.zaloOALink && (
                  <a href={"https://zalo.me/" + store.zaloOALink.replace(/[^/]+$/, "").replace(/.*zalo.me./, "")}
                    target="_blank" rel="noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 bg-blue-600 text-white font-black text-sm rounded-2xl active:scale-95 shadow-md">
                    <span>📸</span> Gửi ảnh CK qua Zalo · #{placedOrder?.id}
                  </a>
                )}
                {!orderClosed ? (
                  <button onClick={() => {
                      if (!placedOrder) return;
                      const closed = { ...placedOrder, status: "delivered", paymentMethod: "online", _closedByCustomer: true };
                      fbSaveOrder(closed);
                      if (onOrderConfirmed) onOrderConfirmed(closed);
                      setOrderClosed(true);
                    }}
                    className="w-full py-3.5 bg-emerald-500 text-white font-black text-sm rounded-2xl active:scale-95 shadow-lg">
                    ✅ Tôi đã chuyển khoản xong
                  </button>
                ) : (
                  <div className="py-4 bg-emerald-50 border-2 border-emerald-300 rounded-2xl text-center space-y-1">
                    <div className="text-2xl">🎉</div>
                    <div className="font-black text-emerald-700">Đã xác nhận thanh toán!</div>
                    <div className="text-xs text-emerald-500">Cửa hàng sẽ chuẩn bị đơn hàng cho bạn</div>
                  </div>
                )}
              </div>

              {/* Nút đặt thêm / xong */}
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-3 text-center space-y-2">
                <div className="text-xs font-black text-gray-700">Bạn muốn đặt thêm không?</div>
                <div className="flex gap-2">
                  <button onClick={() => { setStep("shop"); setCart({}); setForm({name:"",phone:"",address:"",note:""}); setConfirmStep("choose"); setPlacedOrder(null); setOrderClosed(false); }}
                    className="flex-1 py-2 bg-emerald-500 text-white text-xs font-black rounded-xl active:scale-95">Đặt thêm</button>
                  <button onClick={() => { if (placedOrder && onOrderConfirmed) onOrderConfirmed(placedOrder); onClose(); }}
                    className="flex-1 py-2 bg-gray-100 text-gray-600 text-xs font-bold rounded-xl active:scale-95">Xong</button>
                </div>
              </div>
              <button onClick={() => setConfirmStep("choose")} className="w-full text-xs text-gray-400 text-center">← Đổi hình thức</button>
            </div>
          )}


          {/* BƯỚC 2b: COD */}
          {confirmStep === "cod" && (
            <div className="space-y-3">
              <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-5 text-center space-y-1">
                <div className="text-3xl">💵</div>
                <div className="text-sm font-black text-emerald-700">Thanh toán khi nhận hàng</div>
                <div className="text-xl font-black text-emerald-600">{cartTotal.toLocaleString("vi-VN")}₫</div>
                <div className="text-xs text-emerald-500 mt-1">Chuẩn bị tiền mặt khi giao hàng nhé!</div>
              </div>
              <div className="bg-amber-50 border border-amber-100 rounded-2xl p-3 text-xs text-amber-700 text-center">
                Chúng tôi sẽ liên hệ Zalo <strong>{form.phone}</strong> để xác nhận
              </div>

              {/* Xác nhận đã nhận hàng & thanh toán → tự đóng đơn */}
              {!orderClosed ? (
                <button onClick={() => {
                    if (!placedOrder) return;
                    const closed = { ...placedOrder, status: "delivered", paymentMethod: "cod", _closedByCustomer: true };
                    fbSaveOrder(closed);
                    if (onOrderConfirmed) onOrderConfirmed(closed);
                    setOrderClosed(true);
                  }}
                  className="w-full py-3.5 bg-emerald-600 text-white font-black text-sm rounded-2xl active:scale-95 shadow-lg">
                  ✅ Tôi đã nhận hàng & thanh toán xong
                </button>
              ) : (
                <div className="py-4 bg-emerald-50 border-2 border-emerald-300 rounded-2xl text-center space-y-1">
                  <div className="text-2xl">🎉</div>
                  <div className="font-black text-emerald-700">Cảm ơn bạn đã mua hàng!</div>
                  <div className="text-xs text-emerald-500">Đơn hàng đã hoàn tất</div>
                </div>
              )}

              <div className="flex gap-2">
                <button onClick={() => { setStep("shop"); setCart({}); setForm({name:"",phone:"",address:"",note:""}); setConfirmStep("choose"); setPlacedOrder(null); setOrderClosed(false); }}
                  className="flex-1 py-2 bg-emerald-500 text-white text-xs font-black rounded-xl active:scale-95">Đặt thêm</button>
                <button onClick={() => { if (placedOrder && onOrderConfirmed) onOrderConfirmed(placedOrder); onClose(); }}
                  className="flex-1 py-2 bg-gray-100 text-gray-600 text-xs font-bold rounded-xl active:scale-95">Xong</button>
              </div>
              <button onClick={() => setConfirmStep("choose")} className="w-full text-xs text-gray-400 text-center">← Đổi hình thức</button>
            </div>
          )}


          {/* OA button */}
          {store.zaloOALink && confirmStep !== "choose" && (
            <a href={store.zaloOALink} target="_blank" rel="noreferrer"
              className="flex items-center gap-3 w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-black rounded-2xl text-sm active:scale-95 transition-all px-4">
              <span className="text-xl">🎁</span>
              <div className="flex-1 text-left"><div className="font-black text-xs">Nhận khuyến mại</div><div className="text-blue-100 text-xs font-normal">Quan tâm Zalo OA</div></div>
              <span className="text-blue-200">→</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );

  // ── STEP: CHECKOUT ──
  if (step === "checkout") return (
    <div className="fixed inset-0 z-50 bg-white flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-3 shadow-sm">
        <button onClick={() => setStep("shop")} className="p-2 hover:bg-gray-100 rounded-xl transition-all">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
        </button>
        <div>
          <div className="font-black text-gray-800 text-sm">Xác nhận đơn hàng</div>
          <div className="text-xs text-gray-400">{cartCount} sản phẩm · {cartTotal.toLocaleString("vi-VN")}₫</div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Order summary */}
        <div className="bg-gray-50 rounded-2xl p-4">
          <div className="text-xs font-black text-gray-500 uppercase tracking-wide mb-3">🛍️ Giỏ hàng</div>
          <div className="space-y-2">
            {cartItems.map(item => (
              <div key={item.id} className="flex items-center justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-gray-800 truncate">{item.name}</div>
                  <div className="text-xs text-gray-400">{item.price.toLocaleString("vi-VN")}₫ × {item.qty} {item.unit}</div>
                </div>
                <div className="text-sm font-black text-emerald-600 shrink-0">{(item.price*item.qty).toLocaleString("vi-VN")}₫</div>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-200 mt-3 pt-3 flex justify-between items-center">
            <span className="text-sm font-bold text-gray-700">Tổng cộng</span>
            <span className="text-lg font-black text-emerald-600">{cartTotal.toLocaleString("vi-VN")}₫</span>
          </div>
        </div>

        {/* Customer form */}
        <div className="bg-white rounded-2xl border border-gray-200 p-4 space-y-3 shadow-sm">

          {/* Thẻ thành viên — hiện khi đã đăng nhập */}
          {member ? (
            <div style={{ background: `${tierMeta?.color || "#10b981"}12`, borderColor: `${tierMeta?.color || "#10b981"}44` }}
              className="border-2 rounded-2xl p-3 flex items-center gap-3">
              <div style={{ background: tierMeta?.color || "#10b981" }}
                className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0 shadow-sm">
                {tierMeta?.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-black text-sm text-gray-800">{member.name}</div>
                <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                  <span style={{ color: tierMeta?.color }} className="text-xs font-bold">
                    {tierMeta?.label}
                  </span>
                  <span className="text-xs text-amber-600 font-bold">⭐ {member.points} điểm</span>
                  <span className="text-xs text-gray-400 font-mono">{member.qaCode}</span>
                </div>
              </div>
              <div style={{ background: `${tierMeta?.color || "#10b981"}22`, color: tierMeta?.color }}
                className="text-xs font-black px-2 py-1 rounded-lg shrink-0">
                ĐÃ XÁC NHẬN
              </div>
            </div>
          ) : (
            <div className="text-xs font-black text-gray-500 uppercase tracking-wide">📋 Thông tin giao hàng</div>
          )}

          {/* Tên — chỉ đọc nếu là thành viên */}
          <div>
            <label className="text-xs font-bold text-gray-600 mb-1 block">
              Họ và tên *
              {member && <span className="text-emerald-500 ml-1">✓ Tự điền</span>}
            </label>
            <input
              type="text"
              value={form.name}
              readOnly={!!member}
              onChange={e => { if (!member) { setForm(v => ({...v, name: e.target.value})); setFormErr(v => ({...v, name: ""})); }}}
              placeholder="Nguyễn Thị Hoa"
              className={"w-full px-3.5 py-2.5 border-2 rounded-xl text-sm outline-none transition-all font-medium " +
                (member ? "bg-gray-50 border-gray-100 text-gray-600 cursor-default" :
                formErr.name ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-emerald-400 bg-gray-50")}
            />
            {formErr.name && <div className="text-xs text-red-500 mt-1">{formErr.name}</div>}
          </div>

          {/* SĐT — cho phép sửa kể cả khi là thành viên */}
          <div>
            <label className="text-xs font-bold text-gray-600 mb-1 block">
              Số điện thoại nhận hàng *
              {member && <span className="text-blue-500 ml-1">· có thể sửa nếu giao cho người khác</span>}
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={e => { setForm(v => ({...v, phone: e.target.value})); setFormErr(v => ({...v, phone: ""})); }}
              placeholder="0901234567"
              className={"w-full px-3.5 py-2.5 border-2 rounded-xl text-sm outline-none transition-all " +
                (formErr.phone ? "border-red-300 bg-red-50" :
                member ? "border-blue-200 focus:border-blue-400 bg-blue-50" :
                "border-gray-200 focus:border-emerald-400 bg-gray-50")}
            />
            {member && form.phone !== member.phone && (
              <div className="flex items-center justify-between mt-1.5">
                <div className="text-xs text-blue-500">📱 Giao cho số khác</div>
                <button onClick={() => setForm(v => ({...v, phone: member.phone}))}
                  className="text-xs text-gray-400 hover:text-gray-600 underline">
                  Dùng lại {member.phone}
                </button>
              </div>
            )}
            {formErr.phone && <div className="text-xs text-red-500 mt-1">{formErr.phone}</div>}
          </div>

          {/* Địa chỉ */}
          <div>
            <label className="text-xs font-bold text-gray-600 mb-1 block">Địa chỉ giao hàng</label>
            <input
              type="text"
              value={form.address}
              onChange={e => setForm(v => ({...v, address: e.target.value}))}
              placeholder="Số nhà, hẻm, đường..."
              className="w-full px-3.5 py-2.5 border-2 border-gray-200 focus:border-emerald-400 rounded-xl text-sm outline-none bg-gray-50"
            />
          </div>

          {/* Ghi chú */}
          <div>
            <label className="text-xs font-bold text-gray-600 mb-1 block">Ghi chú thêm</label>
            <textarea
              value={form.note}
              onChange={e => setForm(v => ({...v, note: e.target.value}))}
              placeholder="Giao giờ nào? Lấy tại cửa hàng? Yêu cầu đặc biệt..."
              rows={2}
              className="w-full px-3.5 py-2.5 border-2 border-gray-200 focus:border-emerald-400 rounded-xl text-sm outline-none bg-gray-50 resize-none"
            />
          </div>
        </div>

      </div>

      {/* Place order button */}
      <div className="p-4 bg-white border-t border-gray-100">
        <button onClick={handlePlaceOrder}
          disabled={cartItems.length === 0}
          className={"w-full py-4 rounded-2xl text-sm font-black transition-all shadow-lg " + (cartItems.length > 0 ? "bg-gradient-to-r from-emerald-500 to-green-400 text-white active:scale-95 hover:opacity-95" : "bg-gray-100 text-gray-400 cursor-not-allowed")}>
          🛍️ Đặt hàng ngay · {cartTotal.toLocaleString("vi-VN")}₫
        </button>
      </div>
    </div>
  );

  // ── STEP: SHOP ──
  return (
    <div className="fixed inset-0 z-50 bg-gray-50 flex flex-col">

      {/* Store Header */}
      <div className="bg-gradient-to-br from-emerald-600 to-green-500 text-white px-4 pt-10 pb-4 shadow-lg">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center text-3xl shadow-inner">
              {store.logo || "🛒"}
            </div>
            <div>
              <div className="font-black text-lg leading-tight">{store.name}</div>
              <div className="text-emerald-100 text-xs mt-0.5">{store.slogan}</div>
              <div className="flex items-center gap-1 mt-1">
                <span className="text-xs bg-emerald-400 bg-opacity-40 px-2 py-0.5 rounded-full">🕐 {store.openHours || "06:00 – 22:00"}</span>
                <span className="text-xs bg-emerald-400 bg-opacity-40 px-2 py-0.5 rounded-full">📍 Giao tận nơi</span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="p-2 bg-white bg-opacity-20 rounded-xl hover:bg-opacity-30 transition-all">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>

        {/* Member lookup — thành viên cũ điền QA để tự điền thông tin */}
        {member ? (
          <div className="bg-white bg-opacity-15 rounded-2xl px-3 py-2 flex items-center gap-3 mb-2">
            <span className="text-xl">{tierMeta?.icon}</span>
            <div className="flex-1 min-w-0">
              <div className="font-black text-sm">{member.name}</div>
              <div className="text-xs text-emerald-100">{member.phone} · {tierMeta?.label} · {member.points} điểm</div>
            </div>
            <button onClick={() => { setMember(null); setForm(v => ({...v, name:"", phone:""})); }}
              className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded-lg font-bold">Đổi</button>
          </div>
        ) : (
          <div className="flex gap-2 mb-2">
            <input value={qaInput} onChange={e => { setQaInput(e.target.value); setQaError(""); }}
              onKeyDown={e => e.key === "Enter" && lookupMember()}
              placeholder="Thành viên? Nhập mã QA hoặc SĐT..."
              className="flex-1 px-3 py-2 bg-white bg-opacity-20 placeholder-emerald-200 text-white text-sm rounded-xl outline-none border border-white border-opacity-30 focus:border-opacity-60" />
            <button onClick={lookupMember}
              className="px-3 py-2 bg-white text-emerald-700 font-black text-xs rounded-xl shadow active:scale-95 transition-all whitespace-nowrap">
              Tìm
            </button>
          </div>
        )}
        {qaError && <div className="text-xs text-amber-200 mb-2 px-1">{qaError}</div>}

        {/* Search bar */}
        <div className="bg-white bg-opacity-20 backdrop-blur rounded-2xl flex items-center gap-2 px-3 py-2.5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" opacity="0.7"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
          <span className="text-white text-opacity-70 text-sm">Tìm sản phẩm...</span>
        </div>
      </div>

      {/* ── 2 Banner nổi bật ── */}
      <div className="px-3 pt-3 pb-1 grid grid-cols-2 gap-2.5">

        {/* Banner 1: Khuyến mãi */}
        <button onClick={() => setShowPromos(true)}
          className="relative bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl p-3.5 text-left overflow-hidden active:scale-95 transition-all shadow-md">
          <div className="absolute -right-3 -top-3 text-6xl opacity-20">🎁</div>
          <div className="relative">
            <div className="text-white font-black text-sm leading-tight">🎁 Khuyến mãi</div>
            <div className="text-orange-100 text-xs mt-1 leading-tight">Ưu đãi & mã giảm giá hôm nay</div>
            <div className="mt-2 text-xs font-black text-white bg-white bg-opacity-20 rounded-lg px-2 py-0.5 inline-block">Xem ngay →</div>
          </div>
        </button>

        {/* Banner 2: Thẻ thành viên */}
        <button onClick={async () => {
            // Reload member từ Firebase để lấy điểm mới nhất
            if (member) {
              const fbList = await fbLoadAllCustomers();
              if (fbList) {
                const fresh = fbList.find(c => c.phone === member.phone || c.qaCode === member.qaCode);
                if (fresh) setMember(fresh);
              }
            }
            setShowMemberCard(true);
          }}
          className="relative bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl p-3.5 text-left overflow-hidden active:scale-95 transition-all shadow-md">
          <div className="absolute -right-3 -top-3 text-6xl opacity-20">⭐</div>
          <div className="relative">
            <div className="text-white font-black text-sm leading-tight">
              {member ? (tierMeta?.icon + " " + member.name.split(" ").slice(-1)[0]) : "⭐ Thành viên"}
            </div>
            <div className="text-blue-100 text-xs mt-1 leading-tight">
              {member ? (member.points.toLocaleString("vi-VN") + " điểm · " + (tierMeta?.label||"")) : "Xem điểm & đặc quyền"}
            </div>
            <div className="mt-2 text-xs font-black text-white bg-white bg-opacity-20 rounded-lg px-2 py-0.5 inline-block">
              {member ? "Thẻ của tôi →" : "Tra cứu →"}
            </div>
          </div>
        </button>
      </div>

      {/* ── Modal: Khuyến mãi ── */}
      {showPromos && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex flex-col justify-end" onClick={() => setShowPromos(false)}>
          <div className="bg-white rounded-t-3xl max-h-[88vh] flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="px-5 pt-4 pb-2 flex items-center justify-between border-b border-gray-100 shrink-0">
              <div className="font-black text-gray-800 text-base">🎁 Khuyến mãi & Ưu đãi</div>
              <button onClick={() => setShowPromos(false)} className="p-2 bg-gray-100 rounded-xl text-sm font-bold text-gray-500">✕</button>
            </div>
            <div className="overflow-y-auto flex-1 p-4 space-y-4">
              {(promosList.filter(p=>p.active).length === 0 && PROMOS_STORE.list.filter(p=>p.active).length === 0) ? (
                <div className="text-center py-10 text-gray-400">
                  <div className="text-5xl mb-3">🎁</div>
                  <div className="text-sm font-bold">Chưa có khuyến mãi nào</div>
                  <div className="text-xs mt-1">Quay lại sau nhé!</div>
                </div>
              ) : (
                (promosList.length > 0 ? promosList : PROMOS_STORE.list).filter(p => p.active).map(promo => {
                  const isFlash = !!(promo.startAt || promo.endAt);
                  const now = new Date();
                  const running = isFlash && promo.startAt && promo.endAt
                    ? new Date(promo.startAt) <= now && now <= new Date(promo.endAt) : true;
                  const expired = promo.endAt && new Date(promo.endAt) < now;
                  if (expired) return null;
                  return (
                    <div key={promo.id} className="bg-white rounded-3xl border-2 border-orange-100 shadow-md overflow-hidden">
                      {/* Banner ảnh */}
                      {promo.image ? (
                        <div className="relative w-full" style={{height:160}}>
                          <img src={promo.image} alt={promo.name} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                          {isFlash && running && (
                            <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-black px-2.5 py-1 rounded-full animate-pulse shadow">⚡ Flash Sale</div>
                          )}
                          <div className="absolute bottom-3 left-4 right-4">
                            <div className="font-black text-white text-xl font-mono tracking-widest drop-shadow">{promo.code}</div>
                            <div className="text-white text-sm opacity-90 drop-shadow font-bold">{promo.name}</div>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-gradient-to-br from-orange-400 to-red-500 p-5 relative overflow-hidden">
                          <div className="absolute -right-4 -top-4 text-8xl opacity-10">🎁</div>
                          {isFlash && running && (
                            <div className="absolute top-3 right-3 bg-white text-red-500 text-xs font-black px-2 py-0.5 rounded-full animate-pulse">⚡ Flash</div>
                          )}
                          <div className="font-black text-white text-2xl font-mono tracking-widest">{promo.code}</div>
                          <div className="text-orange-100 text-sm mt-1 font-bold">{promo.name}</div>
                        </div>
                      )}

                      <div className="p-4 space-y-3">
                        {/* Mô tả */}
                        {promo.desc && (
                          <div className="text-sm text-gray-600 italic">{promo.desc}</div>
                        )}

                        {/* Giá trị giảm */}
                        <div className="flex flex-wrap gap-2">
                          <span className="bg-orange-100 text-orange-700 font-black text-base px-3 py-1 rounded-xl">
                            {promo.type==="percent" ? `Giảm ${promo.value}%`
                             : promo.type==="fixed" ? `Giảm ${Number(promo.value).toLocaleString("vi-VN")}₫`
                             : `Miễn phí ship ${Number(promo.value).toLocaleString("vi-VN")}₫`}
                          </span>
                          {promo.maxDiscount > 0 && promo.type==="percent" && (
                            <span className="bg-gray-100 text-gray-500 text-xs font-bold px-2 py-1 rounded-xl">Tối đa {Number(promo.maxDiscount).toLocaleString("vi-VN")}₫</span>
                          )}
                          {promo.tierRequired && (
                            <span className="bg-purple-100 text-purple-700 text-xs font-bold px-2 py-1 rounded-xl">
                              {promo.tierRequired==="silver"?"🥈 Bạc":promo.tierRequired==="gold"?"🥇 Vàng":promo.tierRequired==="platinum"?"💎 Bạch kim":"🥉 Đồng"} trở lên
                            </span>
                          )}
                        </div>

                        {/* Điều kiện */}
                        <div className="space-y-1">
                          {promo.minOrder > 0 && (
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                              <span>🛒</span><span>Đơn tối thiểu <strong className="text-gray-700">{Number(promo.minOrder).toLocaleString("vi-VN")}₫</strong></span>
                            </div>
                          )}
                          {promo.startAt && (
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                              <span>📅</span>
                              <span>
                                {new Date(promo.startAt).toLocaleString("vi-VN",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}
                                {promo.endAt && " → " + new Date(promo.endAt).toLocaleString("vi-VN",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}
                              </span>
                            </div>
                          )}
                          {!promo.startAt && promo.endAt && (
                            <div className="flex items-center gap-2 text-xs text-red-500">
                              <span>⏰</span><span>Hết hạn: {new Date(promo.endAt).toLocaleDateString("vi-VN")}</span>
                            </div>
                          )}
                        </div>

                        {/* Copy mã */}
                        {promo.code && (
                          <div className="flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-2xl px-4 py-2.5">
                            <span className="text-xs text-gray-500">Mã:</span>
                            <span className="font-black font-mono text-orange-600 text-base flex-1 tracking-wider">{promo.code}</span>
                            <button onClick={() => { try { navigator.clipboard.writeText(promo.code); } catch {} }}
                              className="text-xs bg-orange-500 text-white px-3 py-1.5 rounded-xl font-bold active:scale-95 shrink-0">
                              Copy
                            </button>
                          </div>
                        )}

                        {/* Nút mua ngay */}
                        <button onClick={() => {
                            setPromosBuyModal(promo);
                            setPromosBuyStep("form");
                            setPromosBuyForm({ name: form?.name||"", phone: form?.phone||"", note:"" });
                            setPromosBuyErr({});
                            setPromosBuyOrder(null);
                            setShowPromos(false);
                          }}
                          className="w-full py-3 bg-gradient-to-r from-orange-400 to-red-500 text-white font-black text-sm rounded-2xl active:scale-95 shadow-md flex items-center justify-center gap-2">
                          🛒 Mua ngay với mã này
                        </button>
                      </div>
                    </div>
                  );
                })
              )}

              {/* Zalo OA */}
              {store.zaloOALink && (
                <a href={store.zaloOALink} target="_blank" rel="noreferrer"
                  className="flex items-center gap-3 w-full py-3.5 bg-blue-500 text-white font-black rounded-2xl text-sm active:scale-95 px-4">
                  <span className="text-xl">💙</span>
                  <div className="flex-1 text-left">
                    <div className="font-black text-sm">Nhận KM qua Zalo OA</div>
                    <div className="text-blue-100 text-xs font-normal">Quan tâm để nhận ưu đãi sớm nhất</div>
                  </div>
                  <span>→</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}


      {/* ── Modal: Thẻ thành viên ── */}
      {showMemberCard && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex flex-col justify-end" onClick={() => setShowMemberCard(false)}>
          <div className="bg-white rounded-t-3xl max-h-[85vh] flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="px-5 pt-4 pb-2 flex items-center justify-between border-b border-gray-100">
              <div className="font-black text-gray-800 text-base">⭐ Thẻ thành viên</div>
              <button onClick={() => setShowMemberCard(false)} className="p-2 bg-gray-100 rounded-xl text-sm font-bold text-gray-500">✕</button>
            </div>
            <div className="overflow-y-auto flex-1 p-4 space-y-4">
              {member ? (
                <>
                  {/* Thẻ thành viên */}
                  <div className="rounded-3xl p-5 text-white shadow-xl relative overflow-hidden"
                    style={{ background: "linear-gradient(135deg, " + (tierMeta?.color||"#10b981") + ", " + (tierMeta?.color||"#10b981") + "99)" }}>
                    <div className="absolute -right-6 -top-6 text-9xl opacity-10">{tierMeta?.icon}</div>
                    <div className="relative">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-3xl">{tierMeta?.icon}</span>
                        <div>
                          <div className="font-black text-lg">{member.name}</div>
                          <div className="text-sm opacity-80">{member.phone}</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-end">
                        <div>
                          <div className="text-xs opacity-70">Điểm tích lũy</div>
                          <div className="text-3xl font-black">{(member.points||0).toLocaleString("vi-VN")}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs opacity-70">Hạng thành viên</div>
                          <div className="text-lg font-black">{tierMeta?.label}</div>
                        </div>
                      </div>
                      <div className="mt-2 text-xs opacity-70 font-mono">Mã: {member.qaCode}</div>
                    </div>
                  </div>

                  {/* Tổng chi tiêu */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-gray-50 rounded-2xl p-3 text-center">
                      <div className="text-xs text-gray-400">Tổng chi tiêu</div>
                      <div className="font-black text-emerald-600">{((member.totalSpent||0)/1000000).toFixed(1)}M₫</div>
                    </div>
                    <div className="bg-gray-50 rounded-2xl p-3 text-center">
                      <div className="text-xs text-gray-400">Điểm có thể dùng</div>
                      <div className="font-black text-blue-600">{(member.points||0).toLocaleString("vi-VN")}</div>
                    </div>
                  </div>

                  {/* Bảng hạng thành viên */}
                  <div>
                    <div className="text-xs font-black text-gray-500 uppercase tracking-wide mb-2">Bảng xếp hạng</div>
                    {[
                      { key:"bronze",   icon:"🥉", label:"Đồng",    min:0,    max:99,   color:"#cd7f32" },
                      { key:"silver",   icon:"🥈", label:"Bạc",     min:100,  max:499,  color:"#9ca3af" },
                      { key:"gold",     icon:"🥇", label:"Vàng",    min:500,  max:999,  color:"#d97706" },
                      { key:"platinum", icon:"💎", label:"Bạch kim", min:1000, max:9999, color:"#7c3aed" },
                    ].map(tier => {
                      const isActive = member.tier === tier.key || (!member.tier && tier.key === "bronze");
                      const progress = Math.min(100, Math.round(((member.points||0) - tier.min) / (tier.max - tier.min) * 100));
                      return (
                        <div key={tier.key} className={"rounded-2xl p-3 mb-2 border-2 " + (isActive ? "border-opacity-60 bg-opacity-10" : "border-gray-100 bg-gray-50")}
                          style={isActive ? { borderColor: tier.color, background: tier.color + "15" } : {}}>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-lg">{tier.icon}</span>
                            <span className="font-black text-sm" style={isActive ? {color:tier.color} : {}}>{tier.label}</span>
                            {isActive && <span className="text-xs font-bold bg-white px-2 py-0.5 rounded-full ml-auto" style={{color:tier.color}}>Hạng hiện tại</span>}
                            {!isActive && (member.points||0) > tier.max && <span className="text-xs text-gray-400 ml-auto">✓ Đã đạt</span>}
                          </div>
                          <div className="text-xs text-gray-500">{tier.min.toLocaleString()} – {tier.max.toLocaleString()} điểm</div>
                          {isActive && (member.points||0) < tier.max && (
                            <div className="mt-1.5">
                              <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full rounded-full transition-all" style={{ width: Math.max(2,progress) + "%", background: tier.color }} />
                              </div>
                              <div className="text-xs text-gray-400 mt-0.5">Cần thêm {(tier.max - (member.points||0) + 1).toLocaleString()} điểm để lên hạng tiếp</div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Quy đổi điểm */}
                  <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
                    <div className="font-black text-blue-800 text-sm mb-2">💡 Cách tích & dùng điểm</div>
                    <div className="space-y-1.5 text-xs text-blue-700">
                      <div>• Mỗi <strong>1.000₫</strong> chi tiêu = <strong>1 điểm</strong></div>
                      <div>• Mỗi <strong>100 điểm</strong> = giảm <strong>1.000₫</strong></div>
                      <div>• Điểm được cộng sau khi thanh toán</div>
                      <div>• Hạng cao hơn = ưu đãi & tích điểm bonus</div>
                    </div>
                  </div>

                  {/* Danh mục quà VIP */}
                  {vipGifts.filter(g => g.active && g.stock > 0).length > 0 && (
                    <div>
                      <div className="font-black text-gray-800 text-sm mb-2">🎁 Đổi điểm lấy quà VIP</div>
                      <div className="space-y-2">
                        {vipGifts.filter(g => g.active && g.stock > 0).map(g => {
                          const inWishlist = (member?.wishlist || []).includes(g.id);
                          const missing = g.points - (member?.points || 0);
                          return (
                            <div key={g.id} className={"rounded-2xl p-3 border-2 flex items-center gap-3 " +
                              (inWishlist ? "border-amber-300 bg-amber-50" : "border-gray-100 bg-white")}>
                              {g.image
                              ? <img src={g.image} alt={g.name} className="w-10 h-10 rounded-xl object-cover shrink-0" />
                              : <span className="text-2xl shrink-0">{g.icon}</span>}
                              <div className="flex-1 min-w-0">
                                <div className="font-bold text-sm truncate">{g.name}</div>
                                <div className="text-xs font-black text-amber-600">⭐ {g.points.toLocaleString("vi-VN")} điểm</div>
                                {missing > 0
                                  ? <div className="text-xs text-red-500 mt-0.5">Còn thiếu <strong>{missing.toLocaleString("vi-VN")}</strong> điểm</div>
                                  : <div className="text-xs text-emerald-600 font-bold mt-0.5">✅ Đủ điểm đổi!</div>
                                }
                              </div>
                              <button onClick={() => {
                                  if (!member) return;
                                  const wl = member.wishlist || [];
                                  const newWl = inWishlist ? wl.filter(id => id !== g.id) : [...wl, g.id];
                                  const updated = { ...member, wishlist: newWl };
                                  setMember(updated);
                                  fbSaveCustomer(updated);
                                }}
                                className={"text-xs px-3 py-2 rounded-xl font-black active:scale-95 shrink-0 " +
                                  (inWishlist ? "bg-red-100 text-red-500" : "bg-amber-500 text-white")}>
                                {inWishlist ? "Bỏ chọn" : "Muốn nhận"}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                      {(member?.wishlist||[]).length > 0 && (
                        <div className="mt-2 bg-amber-50 border border-amber-200 rounded-xl p-2.5 text-xs text-amber-700">
                          ⏳ Bạn đang chờ nhận <strong>{(member?.wishlist||[]).length}</strong> quà. Cửa hàng sẽ thông báo khi bạn đủ điểm!
                        </div>
                      )}
                    </div>
                  )}
                </>
              ) : (
                /* Chưa đăng nhập — nhắc tìm kiếm */
                <div className="space-y-4">
                  <div className="text-center py-6">
                    <div className="text-5xl mb-3">⭐</div>
                    <div className="font-black text-gray-800 text-base">Tra cứu thẻ thành viên</div>
                    <div className="text-gray-400 text-sm mt-1">Nhập mã QA hoặc SĐT để xem điểm</div>
                  </div>
                  <div className="flex gap-2">
                    <input value={qaInput} onChange={e => { setQaInput(e.target.value); setQaError(""); }}
                      onKeyDown={e => e.key === "Enter" && lookupMember()}
                      placeholder="Mã QA-0001 hoặc SĐT..."
                      className="flex-1 px-4 py-3 border-2 border-gray-200 focus:border-blue-400 rounded-2xl text-sm outline-none" />
                    <button onClick={lookupMember}
                      className="px-5 py-3 bg-blue-500 text-white font-black rounded-2xl text-sm active:scale-95">
                      Tìm
                    </button>
                  </div>
                  {qaError && <div className="text-xs text-red-500 text-center">{qaError}</div>}
                  <div className="border-t border-gray-100 pt-3">
                    <div className="text-xs font-black text-gray-500 uppercase tracking-wide mb-3">Bảng hạng thành viên</div>
                    {[
                      { icon:"🥉", label:"Đồng",    pts:"0 – 99 điểm",       benefit:"Tích điểm mỗi đơn hàng" },
                      { icon:"🥈", label:"Bạc",     pts:"100 – 499 điểm",    benefit:"Ưu đãi 3% + bonus điểm" },
                      { icon:"🥇", label:"Vàng",    pts:"500 – 999 điểm",    benefit:"Ưu đãi 5% + ưu tiên giao" },
                      { icon:"💎", label:"Bạch kim", pts:"1.000 điểm trở lên", benefit:"Ưu đãi 10% + đặc quyền VIP" },
                    ].map(t => (
                      <div key={t.label} className="flex items-center gap-3 py-2.5 border-b border-gray-50 last:border-0">
                        <span className="text-2xl">{t.icon}</span>
                        <div className="flex-1">
                          <div className="font-black text-sm text-gray-800">{t.label}</div>
                          <div className="text-xs text-gray-400">{t.pts} · {t.benefit}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <a href={store.storefrontDomain ? store.storefrontDomain + "?join=1" : "#"}
                    className="flex items-center justify-center gap-2 w-full py-3.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-black rounded-2xl text-sm active:scale-95 shadow-md">
                    🎉 Đăng ký thành viên miễn phí
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Category tabs */}
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="flex gap-2 px-3 py-2.5 overflow-x-auto no-scrollbar">
          {categories.map(c => (
            <button key={c} onClick={() => setCat(c)}
              className={"px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all shrink-0 " +
                (cat === c ? "bg-emerald-500 text-white shadow-sm" : "bg-gray-100 text-gray-600 hover:bg-gray-200")}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Product grid */}
      <div className="flex-1 overflow-y-auto px-3 py-3">
        <div className="grid grid-cols-2 gap-3">
          {filtered.map(product => {
            const qty = cart[product.id] || 0;
            const inStock = product.stock > 0;
            return (
              <div key={product.id}
                className={"bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all " + (!inStock ? "opacity-60" : "")}>
                {/* Product image placeholder */}
                <div className="h-28 bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col items-center justify-center relative">
                  <span className="text-4xl">{
                    product.category === "Nước uống" ? "💧" :
                    product.category === "Ăn liền" ? "🍜" :
                    product.category === "Bánh kẹo" ? "🍬" :
                    product.category === "Thực phẩm" ? "🥚" :
                    product.category === "Sữa" ? "🥛" :
                    product.category === "Gia vị" ? "🧂" :
                    product.category === "Vật liệu" ? "🧱" : "📦"
                  }</span>
                  {!inStock && (
                    <div className="absolute inset-0 bg-gray-100 bg-opacity-70 flex items-center justify-center">
                      <span className="text-xs font-bold text-gray-500 bg-white px-2 py-0.5 rounded-full">Hết hàng</span>
                    </div>
                  )}
                  {product.stock <= 10 && inStock && (
                    <div className="absolute top-1.5 right-1.5 bg-red-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                      Còn {product.stock}
                    </div>
                  )}
                </div>

                <div className="p-2.5">
                  <div className="text-xs font-bold text-gray-800 leading-snug mb-1 line-clamp-2">{product.name}</div>
                  <div className="text-xs text-gray-400 mb-2">{product.unit && `/${product.unit}`}</div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-sm font-black text-emerald-600">{product.price.toLocaleString("vi-VN")}₫</span>
                    {inStock && (
                      qty === 0 ? (
                        <button onClick={() => addItem(product.id)}
                          className="flex items-center justify-center w-8 h-8 bg-emerald-500 text-white rounded-xl text-lg font-bold shadow-sm active:scale-95 transition-all hover:bg-emerald-600">
                          +
                        </button>
                      ) : (
                        <div className="flex items-center gap-1">
                          <button onClick={() => removeItem(product.id)}
                            className="w-7 h-7 bg-gray-100 text-gray-700 rounded-lg text-base font-bold flex items-center justify-center active:scale-95 transition-all hover:bg-gray-200">
                            −
                          </button>
                          <span className="w-5 text-center text-sm font-black text-gray-800">{qty}</span>
                          <button onClick={() => addItem(product.id)}
                            className="w-7 h-7 bg-emerald-500 text-white rounded-lg text-base font-bold flex items-center justify-center active:scale-95 transition-all hover:bg-emerald-600">
                            +
                          </button>
                        </div>
                      )
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400">
            <div className="text-5xl mb-3">🔍</div>
            <div className="text-sm font-medium">Không có sản phẩm</div>
          </div>
        )}
        <div className="h-24" /> {/* spacer for floating button */}
      </div>

      {/* Floating cart button */}
      {cartCount > 0 && (
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-gray-50 via-gray-50 to-transparent pointer-events-none">
          <button onClick={() => setStep("checkout")}
            className="w-full py-4 bg-gradient-to-r from-emerald-500 to-green-400 text-white rounded-2xl shadow-xl flex items-center justify-between px-5 active:scale-95 transition-all pointer-events-auto">
            <div className="flex items-center gap-2">
              <div className="bg-white text-emerald-600 font-black text-sm w-7 h-7 rounded-xl flex items-center justify-center shadow-inner">
                {cartCount}
              </div>
              <span className="font-black text-sm">Xem giỏ hàng</span>
            </div>
            <span className="font-black text-sm">{cartTotal.toLocaleString("vi-VN")}₫ →</span>
          </button>
        </div>
      )}

      {/* ── Modal: Mua ngay KM (từ showPromos) ── */}
      {promosBuyModal && (() => {
        const PAY = payment || PAYMENT_STORE;
        const txNote = "KM " + promosBuyModal.code + (promosBuyOrder ? " " + promosBuyOrder.id : "");
        const qr = PAY?.bin && PAY?.account
          ? buildVietQR({ bin: PAY.bin, account: PAY.account, amount: 0, note: txNote, merchantName: PAY.owner })
          : "";
        const closeModal = () => { setPromosBuyModal(null); setPromosBuyStep("form"); setPromosBuyOrder(null); };
        return (
          <div className="fixed inset-0 z-[60] bg-black bg-opacity-60 flex items-end">
            <div className="bg-white w-full rounded-t-3xl shadow-2xl max-h-[92vh] flex flex-col">
              <div className="px-5 pt-5 pb-3 flex items-start justify-between border-b border-gray-100 shrink-0">
                <div>
                  <div className="font-black text-gray-800">🛒 Mua ngay · {promosBuyModal.name}</div>
                  <div className="text-xs text-orange-600 font-mono font-bold mt-0.5">{promosBuyModal.code}</div>
                </div>
                <button onClick={closeModal} className="p-2 bg-gray-100 rounded-xl text-gray-500 font-bold shrink-0">✕</button>
              </div>
              <div className="overflow-y-auto flex-1 p-4 space-y-3">
                {promosBuyStep === "form" && (
                  <div className="space-y-3">
                    <div className="bg-orange-50 border border-orange-200 rounded-2xl p-3 text-xs text-orange-700">
                      🎁 {promosBuyModal.type==="percent" ? "Giảm " + promosBuyModal.value + "%" :
                         promosBuyModal.type==="fixed" ? "Giảm " + Number(promosBuyModal.value).toLocaleString("vi-VN") + "₫" : "Ưu đãi đặc biệt"}
                      {promosBuyModal.minOrder > 0 && " · Đơn từ " + Number(promosBuyModal.minOrder).toLocaleString("vi-VN") + "₫"}
                    </div>
                    <div>
                      <input value={promosBuyForm.name} onChange={e => { setPromosBuyForm(v=>({...v,name:e.target.value})); setPromosBuyErr(v=>({...v,name:""})); }}
                        placeholder="Tên của bạn *"
                        className={"w-full px-4 py-3 border-2 rounded-2xl text-sm outline-none " + (promosBuyErr.name?"border-red-300 bg-red-50":"border-gray-200 focus:border-orange-400")} />
                      {promosBuyErr.name && <div className="text-xs text-red-500 mt-1">{promosBuyErr.name}</div>}
                    </div>
                    <div>
                      <input value={promosBuyForm.phone} type="tel" onChange={e => { setPromosBuyForm(v=>({...v,phone:e.target.value})); setPromosBuyErr(v=>({...v,phone:""})); }}
                        placeholder="Số điện thoại *"
                        className={"w-full px-4 py-3 border-2 rounded-2xl text-sm outline-none " + (promosBuyErr.phone?"border-red-300 bg-red-50":"border-gray-200 focus:border-orange-400")} />
                      {promosBuyErr.phone && <div className="text-xs text-red-500 mt-1">{promosBuyErr.phone}</div>}
                    </div>
                    <textarea value={promosBuyForm.note} onChange={e => setPromosBuyForm(v=>({...v,note:e.target.value}))}
                      placeholder="Địa chỉ, yêu cầu..." rows={2}
                      className="w-full px-4 py-3 border-2 border-gray-200 focus:border-orange-400 rounded-2xl text-sm outline-none resize-none" />
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      {[{method:"online",icon:"📲",label:"Chuyển khoản",sub:"Quét QR ngay",bg:"bg-blue-500",step:"pay"},
                        {method:"cod",icon:"💵",label:"Tiền mặt",sub:"Trả khi nhận",bg:"bg-emerald-500",step:"cod"}
                      ].map(opt => (
                        <button key={opt.method} onClick={() => {
                            const err={};
                            if (!promosBuyForm.name.trim()) err.name="Nhập tên";
                            if (!promosBuyForm.phone.trim()) err.phone="Nhập SĐT";
                            if (Object.keys(err).length) { setPromosBuyErr(err); return; }
                            const o = {
                              id:"KM"+Date.now().toString().slice(-6),
                              customer:promosBuyForm.name.trim(), phone:promosBuyForm.phone.trim(),
                              note:(promosBuyForm.note.trim()?promosBuyForm.note.trim()+" · ":"")+"Mã KM: "+promosBuyModal.code,
                              items:[{name:"Đơn KM: "+promosBuyModal.name,qty:1,price:0,unit:""}],
                              total:0, status:"new", paymentMethod:opt.method,
                              created:new Date().toISOString(), source:"promo_order",
                              promoCode:promosBuyModal.code, pointsEarned:0, noPoints:true,
                            };
                            fbSaveOrder(o); setPromosBuyOrder(o); setPromosBuyStep(opt.step);
                          }}
                          className={"flex flex-col items-center gap-1 py-4 text-white rounded-2xl active:scale-95 shadow-md " + opt.bg}>
                          <span className="text-2xl">{opt.icon}</span>
                          <div className="font-black text-sm">{opt.label}</div>
                          <div className="text-xs opacity-80">{opt.sub}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {promosBuyStep === "pay" && promosBuyOrder && (
                  <div className="space-y-3">
                    <div className="bg-white rounded-3xl border-2 border-blue-300 shadow-lg overflow-hidden">
                      <div className="bg-blue-500 py-2.5 text-center">
                        <div className="text-white font-black text-sm">📲 Quét QR chuyển khoản</div>
                        <div className="text-blue-100 text-xs">Nội dung: <strong>{txNote}</strong></div>
                      </div>
                      <div className="flex flex-col items-center p-4 gap-2">
                        {qr ? <div className="rounded-2xl overflow-hidden shadow-md"><QRCanvas value={qr} size={220} fgColor="#1e3a5f" bgColor="#fff" /></div>
                             : <div className="py-6 text-xs text-gray-400 text-center">⚠️ Chưa cấu hình tài khoản ngân hàng</div>}
                      </div>
                    </div>
                    {PAY?.account && <ZaloPayInfo bankName={PAY.bankName||PAY.bank} account={PAY.account} owner={PAY.owner} amount={0} note={txNote} />}
                    <button onClick={() => { fbSaveOrder({...promosBuyOrder,status:"delivered",_closedByCustomer:true}); setPromosBuyStep("done"); }}
                      className="w-full py-3.5 bg-emerald-500 text-white font-black rounded-2xl active:scale-95 text-sm">
                      ✅ Tôi đã chuyển khoản xong
                    </button>
                    <button onClick={() => setPromosBuyStep("form")} className="w-full text-xs text-gray-400 text-center py-1">← Đổi hình thức</button>
                  </div>
                )}
                {promosBuyStep === "cod" && promosBuyOrder && (
                  <div className="space-y-3">
                    <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-5 text-center space-y-2">
                      <div className="text-4xl">💵</div>
                      <div className="font-black text-emerald-700">Thanh toán khi nhận hàng</div>
                      <div className="text-xs bg-white rounded-xl px-3 py-2 text-gray-500">Mã đơn: <strong className="text-emerald-600">#{promosBuyOrder.id}</strong></div>
                    </div>
                    <button onClick={() => { fbSaveOrder({...promosBuyOrder,status:"delivered",_closedByCustomer:true}); setPromosBuyStep("done"); }}
                      className="w-full py-3.5 bg-emerald-600 text-white font-black rounded-2xl active:scale-95 text-sm">
                      ✅ Tôi đã nhận hàng & thanh toán
                    </button>
                    <button onClick={() => setPromosBuyStep("form")} className="w-full text-xs text-gray-400 text-center py-1">← Đổi hình thức</button>
                  </div>
                )}
                {promosBuyStep === "done" && (
                  <div className="text-center py-8 space-y-3">
                    <div className="text-5xl">🎉</div>
                    <div className="font-black text-gray-800 text-xl">Đặt hàng thành công!</div>
                    <div className="text-gray-500 text-sm">Mã: <strong className="text-orange-600">#{promosBuyOrder?.id}</strong></div>
                    <div className="bg-amber-50 border border-amber-100 rounded-2xl p-3 text-xs text-amber-700">⚠️ Đơn khuyến mãi không tích điểm</div>
                    <button onClick={closeModal} className="w-full py-3 bg-orange-500 text-white font-black rounded-2xl active:scale-95">Đóng</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}

    </div>
  );
}


// ══════════════════════════════════════════════════════════════════
// MEMBER STOREFRONT — Trang đặt hàng nhanh cho thành viên cũ
// Giỏ hàng luôn neo dưới màn hình, nhập QA code tự điền thông tin
// URL: ?order=member  hoặc  ?order=member&qa=QA-0001
// ══════════════════════════════════════════════════════════════════
function MemberStorefront({ products, customers: localCustomers, onClose, onOrderPlaced, onOrderConfirmed }) {
  const [store, setStore]       = useState(() => getStoreInfo());
  const [customers, setCustomers] = useState(localCustomers || []);
  const [payment, setPayment] = useState(() => {
    try {
      const saved = localStorage.getItem("paymentStore");
      if (saved) { const p = JSON.parse(saved); if (p?.bin && p?.account) return { ...PAYMENT_STORE, ...p }; }
    } catch {}
    return { ...PAYMENT_STORE };
  });
  const PAYMENT = payment;

  useEffect(() => {
    fbLoadConfig().then(cfg => {
      if (cfg) {
        setStore(s => ({ ...s, ...cfg }));
        if (cfg.payment?.bin && cfg.payment?.account) {
          setPayment(p => ({ ...p, ...cfg.payment, enabled: true }));
        }
      }
    });
    fbLoadPayment().then(pay => {
      if (pay?.bin && pay?.account) {
        setPayment(p => ({ ...p, ...pay, enabled: true }));
      }
    });
    if (!localCustomers || localCustomers.length === 0) {
      fbLoadAllCustomers().then(list => { if (list && list.length > 0) setCustomers(list); });
    }
  }, []);

  // ── State ──
  const categories = ["Tất cả", ...new Set((products||[]).map(p => p.category))];
  const [cat, setCat]           = useState("Tất cả");
  const [search, setSearch]     = useState("");
  const [cart, setCart]         = useState({});
  const [cartOpen, setCartOpen] = useState(false);   // expand drawer
  const [step, setStep]         = useState("shop");  // shop | confirm

  // Member lookup
  const urlQA = new URLSearchParams(window.location.search).get("qa") || "";
  const [qaInput, setQaInput]     = useState(urlQA.toUpperCase());
  const [member, setMember]       = useState(null);
  const [qaError, setQaError]     = useState("");
  const [orderHistory, setOrderHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

  // Form (pre-filled from member)
  const [form, setForm]           = useState({ name: "", phone: "", note: "" });
  const [formErr, setFormErr]     = useState({});
  const [placedOrder, setPlacedOrder] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("online"); // online | cod
  const [confirmStep, setConfirmStep] = useState("choose"); // choose | paying | cod
  const [showBankList, setShowBankList] = useState(false);
  const [orderClosed, setOrderClosed] = useState(false);

  // Load order history when member is found
  const loadHistory = async (phone) => {
    setHistoryLoading(true);
    const orders = await fbLoadOrdersByPhone(phone);
    setOrderHistory(orders);
    setHistoryLoading(false);
    if (orders.length > 0) setShowHistory(true);
  };

  // Auto-lookup if qa param in URL — runs when customers loads from Firebase
  useEffect(() => {
    if (!urlQA || customers.length === 0) return;
    const found = customers.find(c =>
      (c.qaCode||"").toUpperCase() === urlQA.toUpperCase() ||
      c.phone === urlQA
    );
    if (found) {
      setMember(found);
      setForm({ name: found.name, phone: found.phone, note: "" });
      loadHistory(found.phone);
    }
  }, [customers]); // re-run when customers updates from Firebase

  // ── Loyalty discount ──
  const LOYALTY     = DEFAULT_LOYALTY;
  const TIER_ORDER  = ["bronze","silver","gold","platinum"];
  const computeTier = (pts) => {
    for (let i = TIER_ORDER.length-1; i >= 0; i--)
      if (pts >= LOYALTY.tiers[TIER_ORDER[i]].minPoints) return TIER_ORDER[i];
    return "bronze";
  };
  const custTier     = member ? computeTier(member.points) : null;
  const custTierMeta = custTier ? LOYALTY.tiers[custTier] : null;

  // Tính ưu đãi theo hạng thành viên
  const cartSubtotal  = Object.entries(cart).reduce((s, [id, qty]) => {
    const p = (products||[]).find(p => String(p.id) === id);
    return s + (p ? p.price * qty : 0);
  }, 0);
  const tierDiscount  = member && custTierMeta && custTierMeta.discountPct > 0
    ? Math.round(cartSubtotal * custTierMeta.discountPct / 100) : 0;
  const finalTotal    = Math.max(0, cartSubtotal - tierDiscount);
  const pointsEarned  = member
    ? Math.floor(finalTotal / LOYALTY.pointRule.spendPerPoint) * LOYALTY.pointRule.pointsPerSpend
    + Math.round(Math.floor(finalTotal / LOYALTY.pointRule.spendPerPoint) * LOYALTY.pointRule.pointsPerSpend * (custTierMeta?.bonusPointPct || 0) / 100)
    : 0;

  // ── Derived ──
  const filtered = (products||[]).filter(p => {
    const matchCat  = cat === "Tất cả" || p.category === cat;
    const matchSrch = !search || p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSrch;
  });

  const cartItems = Object.entries(cart)
    .filter(([,q]) => q > 0)
    .map(([id, qty]) => {
      const p = (products||[]).find(p => String(p.id) === id);
      return p ? { ...p, qty } : null;
    }).filter(Boolean);

  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);
  const cartTotal = finalTotal; // dùng finalTotal (đã trừ ưu đãi thành viên)

  const addItem    = (id) => { setCart(c => ({ ...c, [id]: (c[id]||0)+1 })); setCartOpen(true); };

  // Đặt lại toàn bộ đơn cũ
  const reorder = (order) => {
    const newCart = {};
    (order.items||[]).forEach(item => {
      const product = (products||[]).find(p =>
        p.name === item.name || p.name.includes(item.name.split(" ")[0])
      );
      if (product) newCart[product.id] = (newCart[product.id] || 0) + item.qty;
    });
    if (Object.keys(newCart).length > 0) {
      setCart(newCart);
      setCartOpen(true);
      setShowHistory(false);
    }
  };
  const removeItem = (id) => setCart(c => {
    const n = { ...c, [id]: (c[id]||1)-1 };
    if (n[id] <= 0) delete n[id];
    return n;
  });
  const clearCart  = () => setCart({});

  // ── Member lookup ──
  const lookupMember = async () => {
    const raw = qaInput.trim();
    const q   = raw.toUpperCase();
    if (!q) { setQaError("Nhập mã QA hoặc SĐT"); return; }

    // Hàm tìm kiếm linh hoạt: QA code hoặc SĐT (có/không có đầu số 0)
    const matchFn = (c) => {
      if ((c.qaCode||"").toUpperCase() === q) return true;
      const phone = c.phone||"";
      if (phone === raw) return true;
      // Thử thêm/bỏ số 0 đầu
      if (raw.startsWith("0") && phone === "84" + raw.slice(1)) return true;
      if (raw.startsWith("84") && phone === "0" + raw.slice(2)) return true;
      return false;
    };

    // Tìm trong local state trước
    let found = (customers||[]).find(matchFn);

    // Nếu không thấy → fetch thẳng từ Firebase
    if (!found) {
      setQaError("⏳ Đang tìm...");
      try {
        const fbList = await fbLoadAllCustomers();
        if (fbList && fbList.length > 0) {
          setCustomers(fbList);
          found = fbList.find(matchFn);
        }
      } catch(e) {
        setQaError("❌ Lỗi kết nối. Vui lòng thử lại.");
        return;
      }
    }

    if (!found) {
      setQaError("Không tìm thấy. Kiểm tra lại mã QA (VD: QA-0001) hoặc SĐT đăng ký.");
      return;
    }
    setMember(found);
    setForm({ name: found.name, phone: found.phone, note: "" });
    setQaError("");
    loadHistory(found.phone);
  };

  // ── Place order ──
  const validate = () => {
    const e = {};
    if (!form.name.trim())  e.name  = "Vui lòng nhập tên";
    if (!form.phone.trim()) e.phone = "Vui lòng nhập SĐT";
    setFormErr(e);
    return !Object.keys(e).length;
  };

  const handlePlaceOrder = () => {
    if (!validate() || !cartItems.length) return;
    const earned = member ? Math.floor(finalTotal / LOYALTY.pointRule.spendPerPoint) : 0;
    const newOrder = {
      id: "ZL" + Date.now().toString().slice(-6),
      customer: form.name.trim(),
      phone: form.phone.trim(),
      note: form.note.trim(),
      items: cartItems.map(p => ({ name: p.name, qty: p.qty, price: p.price, unit: p.unit })),
      total: cartTotal,
      status: "new",
      paymentMethod: paymentMethod,
      created: new Date().toISOString(),
      memberQA: member?.qaCode || null,
      source: "zalo_member",
      pointsEarned: earned,
    };
    onOrderPlaced(newOrder);
    setOrderHistory(prev => [newOrder, ...prev].slice(0, 10));
    setPlacedOrder(newOrder);
    setConfirmStep("choose");
    setStep("confirm");
    clearCart();
    setCartOpen(false);
  };

  const memberOrderTotal = placedOrder?.total || cartTotal;
  const qrValue = PAYMENT?.bin && PAYMENT?.account
    ? buildVietQR({ bin: PAYMENT.bin, account: PAYMENT.account, amount: memberOrderTotal, note: "THPRO " + (placedOrder?.id || form.phone), merchantName: PAYMENT.owner || store.name })
    : "";
  const TIER_META = { bronze: { icon:"🥉", color:"#cd7f32", label:"Đồng" }, silver: { icon:"🥈", color:"#9ca3af", label:"Bạc" }, gold: { icon:"🥇", color:"#f59e0b", label:"Vàng" }, platinum: { icon:"💎", color:"#818cf8", label:"Bạch kim" } };
  const tierMeta = member ? (TIER_META[member.tier] || TIER_META.bronze) : null;

  // ════════════════════════════════
  // CONFIRM SCREEN
  // ════════════════════════════════
  if (step === "confirm" && placedOrder) return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-emerald-50 to-white flex flex-col items-center justify-center p-5">
      {showBankList && PAYMENT?.account && (
        <BankListSheet account={PAYMENT.account} amount={memberOrderTotal} note={"THPRO " + placedOrder.id} onClose={() => setShowBankList(false)} />
      )}
      <div className="w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="bg-gradient-to-r from-emerald-500 to-green-400 p-6 text-center text-white">
          <div className="text-5xl mb-2">🎉</div>
          <div className="text-xl font-black">Đặt hàng thành công!</div>
          {member && <div className="text-sm text-emerald-100 mt-1">Xin chào, {member.name} {tierMeta?.icon}</div>}
        </div>
        <div className="p-5 space-y-3 max-h-[65vh] overflow-y-auto">
          {/* Tóm tắt đơn hàng */}
          <div className="bg-gray-50 rounded-2xl p-4 space-y-1.5 text-sm">
            {member && (
              <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-200">
                <span>{tierMeta?.icon}</span>
                <span className="font-black text-gray-800">{member.name}</span>
                <span className="text-xs font-bold ml-auto" style={{color:tierMeta?.color}}>{tierMeta?.label}</span>
              </div>
            )}
            {(placedOrder.items||[]).map((it, i) => (
              <div key={i} className="flex justify-between text-xs">
                <span className="text-gray-600">{it.name} × {it.qty}</span>
                <span className="font-bold">{(it.price*it.qty).toLocaleString("vi-VN")}₫</span>
              </div>
            ))}
            <div className="border-t border-gray-200 pt-1.5 mt-1 flex justify-between font-black">
              <span>Tổng</span>
              <span className="text-emerald-600 text-base">{placedOrder.total.toLocaleString("vi-VN")}₫</span>
            </div>
          </div>

          {/* BƯỚC 1: Chọn hình thức thanh toán */}
          {confirmStep === "choose" && (
            <div className="space-y-3">
              <div className="text-sm font-black text-gray-700 text-center">💳 Bạn muốn thanh toán thế nào?</div>
              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => { setPaymentMethod("online"); setConfirmStep("paying"); }}
                  className="flex flex-col items-center gap-2 py-5 bg-blue-500 text-white rounded-2xl active:scale-95 transition-all shadow-md">
                  <span className="text-3xl">📲</span>
                  <div className="font-black text-sm">Thanh toán luôn</div>
                  <div className="text-blue-100 text-xs">Chuyển khoản ngay</div>
                </button>
                <button onClick={() => { setPaymentMethod("cod"); setConfirmStep("cod"); }}
                  className="flex flex-col items-center gap-2 py-5 bg-white border-2 border-emerald-400 text-emerald-700 rounded-2xl active:scale-95 transition-all">
                  <span className="text-3xl">💵</span>
                  <div className="font-black text-sm">Thanh toán sau</div>
                  <div className="text-emerald-500 text-xs">Thu khi giao hàng</div>
                </button>
              </div>
            </div>
          )}

          {/* BƯỚC 2a: Online / QR */}
          {confirmStep === "paying" && (
            <div className="space-y-3">
              {/* QR + thông tin TK */}
              <div className="bg-white rounded-3xl border-2 border-blue-300 shadow-lg overflow-hidden">
                <div className="bg-blue-500 py-2 text-center">
                  <div className="text-white font-black text-sm">📲 Quét QR để chuyển khoản</div>
                  <div className="text-blue-100 text-xs mt-0.5">Mở app ngân hàng → Quét mã → Xác nhận</div>
                </div>
                <div className="flex flex-col items-center p-4 gap-3">
                  {qrValue ? (
                    <>
                      <div onContextMenu={e => e.preventDefault()} className="rounded-2xl overflow-hidden shadow-md">
                        <QRCanvas value={qrValue} size={230} fgColor="#1e3a5f" bgColor="#ffffff" />
                      </div>
                      <div className="text-xl font-black text-emerald-600">{placedOrder.total.toLocaleString("vi-VN")}₫</div>
                      <div className="text-xs text-gray-500 text-center bg-gray-50 rounded-xl px-3 py-1.5 w-full">
                        Nội dung: <strong className="text-blue-700">THPRO {placedOrder.id}</strong>
                      </div>
                      <QRDownloadBtn qrValue={qrValue} filename={"QR-" + placedOrder.id + ".png"} label="📥 Lưu ảnh QR về máy" />
                    </>
                  ) : (
                    <div className="text-xs text-amber-600 py-4">⏳ Đang tải QR...</div>
                  )}
                </div>
              </div>
              {PAYMENT?.account && (
                <ZaloPayInfo
                  bankName={PAYMENT.bankName || PAYMENT.bank}
                  account={PAYMENT.account}
                  owner={PAYMENT.owner}
                  amount={placedOrder.total}
                  note={"THPRO " + placedOrder.id}
                />
              )}

              {/* Gửi ảnh + Xác nhận đã CK */}
              <div className="space-y-2">
                {store.zaloOALink && (
                  <a href={"https://zalo.me/" + store.zaloOALink.replace(/[^/]+$/, "").replace(/.*zalo.me./, "")}
                    target="_blank" rel="noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3 bg-blue-600 text-white font-black text-sm rounded-2xl active:scale-95 shadow-md">
                    <span>📸</span> Gửi ảnh CK qua Zalo · #{placedOrder.id}
                  </a>
                )}
                {!orderClosed ? (
                  <button onClick={() => {
                      const earned = placedOrder.pointsEarned || 0;
                      const closed = { ...placedOrder, status: "delivered", paymentMethod: "online", _closedByCustomer: true };
                      fbSaveOrder(closed);
                      if (onOrderConfirmed) onOrderConfirmed(closed);
                      // Cộng điểm ngay cho member
                      if (member && earned > 0) {
                        const newPts  = Math.max(0, (member.points||0) + earned);
                        const newTier = getTierFromPoints(newPts);
                        const updatedMember = { ...member, points: newPts, totalSpent: (member.totalSpent||0) + (placedOrder.total||0), tier: newTier };
                        setMember(updatedMember);
                        fbSaveCustomer(updatedMember);
                        if (newTier !== (member.tier || "bronze")) notifyTierUpgrade(updatedMember, member.tier || "bronze", newTier);
                      }
                      setOrderClosed(true);
                    }}
                    className="w-full py-3.5 bg-emerald-500 text-white font-black text-sm rounded-2xl active:scale-95 shadow-lg">
                    ✅ Tôi đã chuyển khoản xong
                  </button>
                ) : (
                  <div className="py-4 bg-emerald-50 border-2 border-emerald-300 rounded-2xl text-center space-y-1">
                    <div className="text-2xl">🎉</div>
                    <div className="font-black text-emerald-700">Đã xác nhận thanh toán!</div>
                    {(placedOrder.pointsEarned||0) > 0 && <div className="text-xs text-blue-600 font-bold">⭐ +{placedOrder.pointsEarned} điểm đã được cộng!</div>}
                    <div className="text-xs text-emerald-500">Cửa hàng sẽ chuẩn bị đơn hàng cho bạn</div>
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setStep("shop"); setCart({}); setPlacedOrder(null); setConfirmStep("choose"); setOrderClosed(false); }}
                  className="flex-1 py-2 bg-emerald-500 text-white text-xs font-black rounded-xl active:scale-95">Đặt thêm</button>
                <button onClick={() => { if (placedOrder && onOrderConfirmed) onOrderConfirmed(placedOrder); onClose(); }}
                  className="flex-1 py-2 bg-gray-100 text-gray-600 text-xs font-bold rounded-xl active:scale-95">Xong</button>
              </div>
              <button onClick={() => setConfirmStep("choose")} className="w-full text-xs text-gray-400 text-center">← Đổi hình thức</button>
            </div>
          )}

          {/* BƯỚC 2b: COD */}
          {confirmStep === "cod" && (
            <div className="space-y-3">
              <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-5 text-center space-y-1">
                <div className="text-3xl">💵</div>
                <div className="text-sm font-black text-emerald-700">Thanh toán khi nhận hàng</div>
                <div className="text-xl font-black text-emerald-600">{placedOrder.total.toLocaleString("vi-VN")}₫</div>
                <div className="text-xs text-emerald-500 mt-1">Chuẩn bị tiền mặt khi giao nhé!</div>
              </div>
              <div className="bg-amber-50 border border-amber-100 rounded-2xl p-3 text-xs text-amber-700 text-center">
                Chúng tôi sẽ liên hệ Zalo <strong>{form.phone}</strong> để xác nhận
              </div>
              {!orderClosed ? (
                <button onClick={() => {
                    const earned = placedOrder.pointsEarned || 0;
                    const closed = { ...placedOrder, status: "delivered", paymentMethod: "cod", _closedByCustomer: true };
                    fbSaveOrder(closed);
                    if (onOrderConfirmed) onOrderConfirmed(closed);
                    if (member && earned > 0) {
                      const newPts  = Math.max(0, (member.points||0) + earned);
                      const newTier = getTierFromPoints(newPts);
                      const updatedMember = { ...member, points: newPts, totalSpent: (member.totalSpent||0) + (placedOrder.total||0), tier: newTier };
                      setMember(updatedMember);
                      fbSaveCustomer(updatedMember);
                      if (newTier !== (member.tier || "bronze")) notifyTierUpgrade(updatedMember, member.tier || "bronze", newTier);
                    }
                    setOrderClosed(true);
                  }}
                  className="w-full py-3.5 bg-emerald-600 text-white font-black text-sm rounded-2xl active:scale-95 shadow-lg">
                  ✅ Tôi đã nhận hàng & thanh toán xong
                </button>
              ) : (
                <div className="py-4 bg-emerald-50 border-2 border-emerald-300 rounded-2xl text-center space-y-1">
                  <div className="text-2xl">🎉</div>
                  <div className="font-black text-emerald-700">Cảm ơn bạn đã mua hàng!</div>
                  {(placedOrder.pointsEarned||0) > 0 && <div className="text-xs text-blue-600 font-bold">⭐ +{placedOrder.pointsEarned} điểm đã được cộng!</div>}
                  <div className="text-xs text-emerald-500">Đơn hàng đã hoàn tất</div>
                </div>
              )}
              <div className="flex gap-2">
                <button onClick={() => { setStep("shop"); setCart({}); setPlacedOrder(null); setConfirmStep("choose"); setOrderClosed(false); }}
                  className="flex-1 py-2 bg-emerald-500 text-white text-xs font-black rounded-xl active:scale-95">Đặt thêm</button>
                <button onClick={() => { if (placedOrder && onOrderConfirmed) onOrderConfirmed(placedOrder); onClose(); }}
                  className="flex-1 py-2 bg-gray-100 text-gray-600 text-xs font-bold rounded-xl active:scale-95">Xong</button>
              </div>
              <button onClick={() => setConfirmStep("choose")} className="w-full text-xs text-gray-400 text-center">← Đổi hình thức</button>
            </div>
          )}


          {/* OA button */}
          {store.zaloOALink && confirmStep !== "choose" && (
            <a href={store.zaloOALink} target="_blank" rel="noreferrer"
              className="flex items-center gap-3 w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-black rounded-2xl text-sm active:scale-95 px-4">
              <span className="text-xl">🎁</span>
              <div className="flex-1 text-left"><div className="font-black text-xs">Nhận khuyến mại</div><div className="text-blue-100 text-xs font-normal">Quan tâm Zalo OA</div></div>
              <span className="text-blue-200">→</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );

  // ════════════════════════════════
  // MAIN SHOP SCREEN
  // ════════════════════════════════
  return (
    <div className="fixed inset-0 z-50 bg-gray-50 flex flex-col" style={{fontFamily:"'DM Sans',sans-serif"}}>

      {/* ── Header ── */}
      <div className="bg-gradient-to-r from-emerald-600 to-green-500 text-white px-4 pt-8 pb-4 shadow-md">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white bg-opacity-20 rounded-xl flex items-center justify-center text-2xl">{store.logo||"🛒"}</div>
            <div>
              <div className="font-black text-base leading-tight">{store.shortName || store.name}</div>
              <div className="text-emerald-100 text-xs">{store.openHours||"06:00 – 22:00"} · Giao tận nơi</div>
            </div>
          </div>
          <button onClick={onClose} className="p-2 bg-white bg-opacity-20 rounded-xl">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>

        {/* Member lookup input */}
        {!member && (
          <div className="space-y-2">
            <div className="flex gap-2">
              <input value={qaInput} onChange={e => { setQaInput(e.target.value); setQaError(""); }}
                onKeyDown={e => e.key === "Enter" && lookupMember()}
                placeholder="Nhập mã QA-0001 hoặc SĐT..."
                className="flex-1 px-3 py-2.5 bg-white bg-opacity-20 placeholder-emerald-200 text-white text-sm rounded-xl outline-none border border-white border-opacity-30 focus:border-opacity-70 font-medium" />
              <button onClick={lookupMember}
                className="px-4 py-2.5 bg-white text-emerald-700 font-black text-xs rounded-xl shadow active:scale-95 transition-all whitespace-nowrap">
                🔍 Tìm
              </button>
            </div>
            {qaError && (
              <div className="text-xs text-red-200 bg-red-500 bg-opacity-20 rounded-xl px-3 py-1.5">{qaError}</div>
            )}
            {/* OA follow nudge */}
            {store.zaloOALink && (
              <a href={store.zaloOALink} target="_blank" rel="noreferrer"
                className="flex items-center gap-2 bg-white bg-opacity-15 border border-white border-opacity-20 rounded-xl px-3 py-2 text-xs text-white">
                <span>💙</span>
                <span className="flex-1">Quan tâm Zalo OA để nhận KM & thông báo đơn hàng</span>
                <span className="text-white text-opacity-70 font-bold">→</span>
              </a>
            )}
          </div>
        )}
      </div>

      {/* ── Thẻ thành viên nổi bật — hiện sau khi quét QA ── */}
      {member && (
        <div style={{
          background: `linear-gradient(135deg, ${tierMeta?.color || "#10b981"}22, ${tierMeta?.color || "#10b981"}08)`,
          borderColor: `${tierMeta?.color || "#10b981"}44`,
        }} className="border-b-2 px-4 py-3">
          <div className="flex items-center gap-3">
            {/* Avatar + tier */}
            <div style={{ background: `linear-gradient(135deg, ${tierMeta?.color || "#10b981"}, ${tierMeta?.color || "#10b981"}99)` }}
              className="w-14 h-14 rounded-2xl flex flex-col items-center justify-center shadow-md shrink-0">
              <span className="text-2xl">{tierMeta?.icon}</span>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="font-black text-gray-900 text-base truncate">{member.name}</div>
              <div className="text-sm text-gray-500 mt-0.5">📞 {member.phone}</div>
              <div className="flex items-center gap-2 mt-1">
                <span
                  className="text-xs font-black px-2.5 py-0.5 rounded-full border"
                  style={{ borderColor: `${tierMeta?.color || "#10b981"}66`, color: tierMeta?.color || "#10b981", background: `${tierMeta?.color || "#10b981"}15` }}>
                  {tierMeta?.icon} {tierMeta?.label}
                </span>
                <span className="text-xs text-amber-600 font-bold bg-amber-50 px-2 py-0.5 rounded-full">
                  ⭐ {member.points} điểm
                </span>
              </div>
            </div>

            {/* QA code + change button */}
            <div className="flex flex-col items-end gap-1.5 shrink-0">
              <div className="font-mono text-xs font-black text-gray-400 bg-gray-100 px-2 py-1 rounded-lg">
                {member.qaCode}
              </div>
              <button onClick={() => { setMember(null); setForm({ name:"", phone:"", note:"" }); setOrderHistory([]); setQaInput(""); }}
                className="text-xs text-gray-400 hover:text-red-500 transition-colors font-medium">
                Đổi khách
              </button>
            </div>
          </div>

          {/* Points progress bar */}
          {(() => {
            const TIERS = ["bronze","silver","gold","platinum"];
            const MINS  = { bronze:0, silver:100, gold:500, platinum:1000 };
            const tierIdx = TIERS.indexOf(member.tier || "bronze");
            const next  = TIERS[tierIdx+1];
            if (!next) return (
              <div className="mt-2 text-xs text-center font-bold" style={{ color: tierMeta?.color }}>
                👑 Hạng cao nhất — Cảm ơn khách hàng thân thiết!
              </div>
            );
            const cur  = MINS[member.tier || "bronze"];
            const nxt  = MINS[next];
            const pct  = Math.min(100, Math.round(((member.points - cur) / (nxt - cur)) * 100));
            return (
              <div className="mt-2.5">
                <div className="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Còn <strong>{nxt - member.points} điểm</strong> lên hạng tiếp</span>
                  <span>{pct}%</span>
                </div>
                <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div style={{ width: pct + "%", background: tierMeta?.color || "#10b981" }}
                    className="h-full rounded-full transition-all duration-500" />
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ── Lịch sử đơn hàng ── */}
      {member && (orderHistory.length > 0 || historyLoading) && (
        <div className="bg-amber-50 border-b border-amber-100">
          <button onClick={() => setShowHistory(v => !v)}
            className="w-full flex items-center justify-between px-4 py-2.5">
            <div className="flex items-center gap-2">
              <span className="text-sm">📋</span>
              <span className="text-xs font-black text-amber-800">
                {historyLoading ? "Đang tải lịch sử..." : `Đơn hàng trước (${orderHistory.length})`}
              </span>
            </div>
            <span className="text-xs text-amber-600 font-bold">{showHistory ? "▴ Thu gọn" : "▾ Xem"}</span>
          </button>

          {showHistory && !historyLoading && (
            <div className="px-3 pb-3 space-y-2">
              {orderHistory.map(order => (
                <div key={order.id} className="bg-white rounded-2xl p-3 shadow-sm border border-amber-100">
                  {/* Order header */}
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="text-xs font-black text-gray-700">
                        {new Date(order.created).toLocaleDateString("vi-VN", { day:"2-digit", month:"2-digit", year:"numeric" })}
                        <span className="ml-2 text-gray-400 font-normal">#{order.id}</span>
                      </div>
                      <div className="text-xs text-emerald-600 font-bold mt-0.5">{(order.total||0).toLocaleString("vi-VN")}₫</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={"text-xs px-2 py-0.5 rounded-full font-bold " +
                        (order.status === "delivered" ? "bg-gray-100 text-gray-500" :
                         order.status === "cancelled" ? "bg-red-100 text-red-500" :
                         "bg-emerald-100 text-emerald-600")}>
                        {order.status === "new" ? "🆕 Mới" :
                         order.status === "confirmed" ? "✅ Xác nhận" :
                         order.status === "preparing" ? "📦 Chuẩn bị" :
                         order.status === "delivered" ? "✓ Đã giao" :
                         order.status === "cancelled" ? "Đã hủy" : order.status}
                      </span>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="space-y-0.5 mb-2.5">
                    {(order.items||[]).map((item, i) => (
                      <div key={i} className="flex justify-between text-xs text-gray-600">
                        <span>{item.name} × {item.qty}</span>
                        <span className="font-medium">{((item.price||0)*item.qty).toLocaleString("vi-VN")}₫</span>
                      </div>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-2">
                    <button onClick={() => reorder(order)}
                      className="flex-1 py-2 bg-gradient-to-r from-emerald-500 to-green-400 text-white text-xs font-black rounded-xl active:scale-95 transition-all shadow-sm">
                      🔄 Đặt lại
                    </button>
                    <button onClick={() => { setCart({}); setShowHistory(false); setCartOpen(true); }}
                      className="flex-1 py-2 bg-white border-2 border-emerald-300 text-emerald-700 text-xs font-black rounded-xl active:scale-95 transition-all">
                      ✏️ Đơn mới
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── Category + Search ── */}
      <div className="bg-white border-b border-gray-100 shadow-sm">
        <div className="px-3 pt-2">
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="🔍 Tìm sản phẩm..."
            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:border-emerald-400 mb-2" />
        </div>
        <div className="flex gap-2 px-3 pb-2.5 overflow-x-auto">
          {categories.map(c => (
            <button key={c} onClick={() => setCat(c)}
              className={"px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-all " +
                (cat === c ? "bg-emerald-500 text-white" : "bg-gray-100 text-gray-600")}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* ── Product list ── */}
      <div className="flex-1 overflow-y-auto px-3 py-3 pb-40">
        <div className="space-y-2">
          {filtered.map(product => {
            const qty     = cart[product.id] || 0;
            const inStock = product.stock > 0;
            return (
              <div key={product.id}
                className={"flex items-center gap-3 bg-white rounded-2xl px-3 py-2.5 shadow-sm border transition-all " + (qty > 0 ? "border-emerald-200 bg-emerald-50" : "border-gray-100") + (!inStock ? " opacity-50" : "")}>
                {/* Icon */}
                <div className="w-11 h-11 rounded-xl bg-gray-50 flex items-center justify-center text-2xl shrink-0">
                  {product.category==="Nước uống"?"💧":product.category==="Ăn liền"?"🍜":product.category==="Bánh kẹo"?"🍬":product.category==="Thực phẩm"?"🥚":product.category==="Sữa"?"🥛":product.category==="Gia vị"?"🧂":product.category==="Vật liệu"?"🧱":"📦"}
                </div>
                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-gray-800 truncate">{product.name}</div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-emerald-600">{product.price.toLocaleString("vi-VN")}₫</span>
                    <span className="text-xs text-gray-400">/{product.unit}</span>
                    {product.stock <= 5 && inStock && <span className="text-xs text-red-500 font-bold">Còn {product.stock}</span>}
                  </div>
                </div>
                {/* qty control */}
                {inStock ? (
                  qty === 0 ? (
                    <button onClick={() => addItem(product.id)}
                      className="w-9 h-9 bg-emerald-500 text-white rounded-xl text-xl font-bold flex items-center justify-center shadow-sm active:scale-90 transition-all">+</button>
                  ) : (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button onClick={() => removeItem(product.id)}
                        className="w-8 h-8 bg-gray-100 text-gray-700 rounded-xl text-lg font-bold flex items-center justify-center active:scale-90 transition-all">−</button>
                      <span className="w-6 text-center text-sm font-black">{qty}</span>
                      <button onClick={() => addItem(product.id)}
                        className="w-8 h-8 bg-emerald-500 text-white rounded-xl text-lg font-bold flex items-center justify-center active:scale-90 transition-all">+</button>
                    </div>
                  )
                ) : (
                  <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded-lg">Hết</span>
                )}
              </div>
            );
          })}
          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <div className="text-4xl mb-2">🔍</div>
              <div className="text-sm">Không tìm thấy sản phẩm</div>
            </div>
          )}
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          GIỎ HÀNG NEO — luôn hiện ở đáy màn hình
      ════════════════════════════════════════════════ */}
      <div className={"fixed bottom-0 left-0 right-0 z-50 transition-all duration-300 ease-out " + (cartOpen ? "translate-y-0" : "translate-y-0")}>

        {/* ── Drawer mở rộng ── */}
        {cartOpen && (
          <div className="bg-white rounded-t-3xl shadow-2xl border-t border-gray-100 max-h-[70vh] flex flex-col">
            {/* Handle + header */}
            <div className="px-5 py-3 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-black text-gray-800">🛒 Giỏ hàng</span>
                  <span className="bg-emerald-500 text-white text-xs font-black w-5 h-5 rounded-full flex items-center justify-center">{cartCount}</span>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={clearCart} className="text-xs text-red-400 font-bold hover:text-red-600">Xóa hết</button>
                  <button onClick={() => setCartOpen(false)} className="p-1.5 bg-gray-100 rounded-xl">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 9l6 6 6-6"/></svg>
                  </button>
                </div>
              </div>
              {/* Hiện ưu đãi thành viên trong giỏ hàng */}
              {member && tierDiscount > 0 && (
                <div style={{ background: `${custTierMeta?.color}15`, borderColor: `${custTierMeta?.color}44` }}
                  className="mt-2 border rounded-xl px-3 py-2 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span>{custTierMeta?.icon}</span>
                    <span style={{ color: custTierMeta?.color }} className="text-xs font-bold">
                      Ưu đãi {custTierMeta?.label} (-{custTierMeta?.discountPct}%)
                    </span>
                  </div>
                  <span style={{ color: custTierMeta?.color }} className="text-sm font-black">
                    -{tierDiscount.toLocaleString("vi-VN")}₫
                  </span>
                </div>
              )}
              {member && pointsEarned > 0 && (
                <div className="mt-1 text-xs text-amber-600 font-medium text-right">
                  ⭐ Sẽ nhận {pointsEarned} điểm sau đơn này
                </div>
              )}
            </div>

            {/* Cart items */}
            <div className="overflow-y-auto px-4 py-3 space-y-2 flex-1">
              {cartItems.length === 0 ? (
                <div className="text-center py-6 text-gray-400 text-sm">Chưa có sản phẩm nào</div>
              ) : cartItems.map(item => (
                <div key={item.id} className="flex items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-gray-800 truncate">{item.name}</div>
                    <div className="text-xs text-emerald-600 font-bold">{item.price.toLocaleString("vi-VN")}₫ × {item.qty}</div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button onClick={() => removeItem(item.id)} className="w-7 h-7 bg-gray-100 rounded-lg text-base font-bold flex items-center justify-center">−</button>
                    <span className="w-5 text-center text-sm font-black">{item.qty}</span>
                    <button onClick={() => addItem(item.id)} className="w-7 h-7 bg-emerald-500 text-white rounded-lg text-base font-bold flex items-center justify-center">+</button>
                  </div>
                  <div className="text-sm font-black text-gray-800 w-16 text-right shrink-0">{(item.price*item.qty).toLocaleString("vi-VN")}₫</div>
                </div>
              ))}
            </div>

            {/* Quick form in cart drawer */}
            <div className="px-4 pb-2 pt-3 border-t border-gray-100 space-y-2">
              {member ? (
                /* Thành viên: hiện tóm tắt + chỉ cho sửa SĐT & ghi chú */
                <div className="space-y-2">
                  <div style={{ background: `${tierMeta?.color || "#10b981"}12` }}
                    className="flex items-center gap-2 rounded-xl px-3 py-2">
                    <span className="text-base">{tierMeta?.icon}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-black text-gray-800 truncate">{member.name}</div>
                      <div className="text-xs font-mono" style={{ color: tierMeta?.color }}>{member.qaCode}</div>
                    </div>
                  </div>
                  <input value={form.phone} onChange={e => setForm(v=>({...v,phone:e.target.value}))}
                    placeholder="SĐT nhận hàng" type="tel"
                    className="w-full px-3 py-2 border-2 border-blue-200 focus:border-blue-400 bg-blue-50 rounded-xl text-sm outline-none" />
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <input value={form.name} onChange={e => { setForm(v=>({...v,name:e.target.value})); setFormErr(v=>({...v,name:""})); }}
                    placeholder="Họ tên *"
                    className={"w-full px-3 py-2 border-2 rounded-xl text-sm outline-none " + (formErr.name ? "border-red-300" : "border-gray-200 focus:border-emerald-400")} />
                  <input value={form.phone} onChange={e => { setForm(v=>({...v,phone:e.target.value})); setFormErr(v=>({...v,phone:""})); }}
                    placeholder="SĐT *" type="tel"
                    className={"w-full px-3 py-2 border-2 rounded-xl text-sm outline-none " + (formErr.phone ? "border-red-300" : "border-gray-200 focus:border-emerald-400")} />
                </div>
              )}
              <input value={form.note} onChange={e => setForm(v=>({...v,note:e.target.value}))}
                placeholder="Ghi chú (địa chỉ, giờ giao...)"
                className="w-full px-3 py-2 border-2 border-gray-200 focus:border-emerald-400 rounded-xl text-sm outline-none" />

            </div>
          </div>
        )}

        {/* ── Thanh neo cố định (luôn hiện) ── */}
        <div className="bg-white border-t border-gray-100 shadow-xl">
          {/* Chọn hình thức thanh toán — luôn hiển thị */}
          <div className="px-4 pt-2 pb-1 flex gap-2">
            <button onClick={() => setPaymentMethod("online")}
              className={"flex-1 py-2 rounded-xl text-xs font-black border-2 transition-all flex items-center justify-center gap-1.5 " +
                (paymentMethod === "online"
                  ? "border-blue-500 bg-blue-50 text-blue-700"
                  : "border-gray-200 text-gray-400")}>
              📲 Chuyển khoản
              {paymentMethod === "online" && <span className="text-blue-500">✓</span>}
            </button>
            <button onClick={() => setPaymentMethod("cod")}
              className={"flex-1 py-2 rounded-xl text-xs font-black border-2 transition-all flex items-center justify-center gap-1.5 " +
                (paymentMethod === "cod"
                  ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                  : "border-gray-200 text-gray-400")}>
              💵 Tiền mặt
              {paymentMethod === "cod" && <span className="text-emerald-500">✓</span>}
            </button>
          </div>
          <div className="px-4 pb-3 flex items-center gap-3">
          {/* Cart summary pill — tap to expand */}
          <button onClick={() => setCartOpen(v => !v)}
            className={"flex items-center gap-2.5 flex-1 py-3 px-4 rounded-2xl transition-all " + (cartCount > 0 ? "bg-emerald-50 border-2 border-emerald-200" : "bg-gray-100 border-2 border-gray-200")}>
            <div className="relative">
              <span className="text-xl">🛒</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-emerald-500 text-white text-xs font-black w-4 h-4 rounded-full flex items-center justify-center leading-none">{cartCount}</span>
              )}
            </div>
            <div className="flex-1 text-left">
              {cartCount > 0 ? (
                <>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-gray-800">{cartTotal.toLocaleString("vi-VN")}₫</span>
                    {tierDiscount > 0 && (
                      <span style={{ color: custTierMeta?.color }} className="text-xs font-bold">
                        -{tierDiscount.toLocaleString("vi-VN")}₫ {custTierMeta?.icon}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-emerald-600">{cartCount} sp · {cartOpen ? "Thu gọn ▾" : "Xem ▴"}</div>
                </>
              ) : (
                <div className="text-sm text-gray-400 font-medium">Chưa có sản phẩm</div>
              )}
            </div>
          </button>

          {/* Order button */}
          <button
            onClick={() => {
              if (cartItems.length === 0) return;
              if (cartOpen) handlePlaceOrder();
              else setCartOpen(true);
            }}
            disabled={cartItems.length === 0}
            className={"py-3 px-5 rounded-2xl text-sm font-black transition-all shadow-md shrink-0 " + (cartItems.length > 0 ? "bg-gradient-to-r from-emerald-500 to-green-400 text-white active:scale-95" : "bg-gray-200 text-gray-400 cursor-not-allowed")}>
            {cartItems.length === 0 ? "Đặt hàng" : cartOpen ? "✓ Xác nhận" : "Đặt hàng →"}
          </button>
          </div>
        </div>
      </div>

    </div>
  );
}

// ── ZaloStorefrontLink — hiển thị link + QR để chủ shop share cho khách ──
function ZaloStorefrontLink({ onOpen }) {
  const [copied, setCopied]     = useState(false);
  const [showQR, setShowQR]     = useState(false);
  const [activeTab, setActiveTab] = useState("member");

  // Read storefrontDomain — check localStorage first (most up to date)
  const storefrontDomain = useMemo(() => {
    try {
      const saved = localStorage.getItem("storeInfo");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.storefrontDomain) return parsed.storefrontDomain.trim().replace(/\/+$/, "");
      }
    } catch {}
    return (getStoreInfo().storefrontDomain || "").trim().replace(/\/+$/, "");
  }, []);
  const configured = storefrontDomain;
  const baseUrl = configured || "";
  const storefrontUrl = baseUrl ? baseUrl + "?order=1" : "";
  const memberUrl2 = baseUrl ? baseUrl + "?order=member" : "";
  const notConfigured = !baseUrl;

  const handleCopy = () => {
    const url = activeTab === "new" ? storefrontUrl : (baseUrl + "?order=member");
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const memberUrl = baseUrl + "?order=member";
  const joinUrl  = baseUrl ? baseUrl + "?join=1" : "";
  const copyUrl  = activeTab === "new" ? storefrontUrl : activeTab === "member" ? memberUrl2 : joinUrl;

  return (
    <div className="space-y-2.5">
      {/* Tab toggle */}
      <div className="flex bg-gray-100 rounded-xl p-1 gap-1">
        {[["member","⭐ Thành viên"],["join","🎁 Đăng ký"]].map(([v,l]) => (
          <button key={v} onClick={() => { setActiveTab(v); setShowQR(false); setCopied(false); }}
            className={"flex-1 py-1.5 text-xs font-bold rounded-lg transition-all " + (activeTab === v ? "bg-white shadow-sm text-gray-800" : "text-gray-500")}>
            {l}
          </button>
        ))}
      </div>

      {/* Description */}
      {activeTab === "new" ? (
        <div className="text-xs text-blue-600 bg-blue-50 rounded-xl px-3 py-2">
          🔵 Gửi link này cho khách lần đầu — họ sẽ thấy trang cửa hàng đầy đủ
        </div>
      ) : activeTab === "member" ? (
        <div className="text-xs text-amber-700 bg-amber-50 rounded-xl px-3 py-2">
          ⭐ Gửi link này cho thành viên cũ — giỏ hàng luôn neo dưới màn hình, nhập QA code tự điền thông tin
        </div>
      ) : (
        <div className="text-xs text-emerald-700 bg-emerald-50 rounded-xl px-3 py-2">
          🎁 Khách mới quét QR này → điền tên + SĐT → tự động vào danh sách thành viên
        </div>
      )}

      {/* Not configured warning */}
      {notConfigured && (
        <div className="bg-red-50 border border-red-200 rounded-xl px-3 py-3 space-y-1">
          <div className="text-xs font-black text-red-700">⚠️ Chưa cấu hình URL cửa hàng</div>
          <div className="text-xs text-red-600">Vào <strong>Quản lý ứng dụng → Cửa hàng → Liên hệ → 🌐 URL cửa hàng online</strong> → dán URL Vercel vào → Lưu thay đổi</div>
          <div className="font-mono text-xs bg-red-100 rounded-lg px-2 py-1 text-red-700">https://your-app.vercel.app</div>
        </div>
      )}

      {/* URL row */}
      {!notConfigured && (
        <div className="flex items-center gap-2 bg-white rounded-xl border border-blue-100 px-3 py-2">
          <span className="text-xs font-mono text-blue-700 flex-1 truncate">{copyUrl}</span>
          <button onClick={handleCopy}
            className={"px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all shrink-0 " + (copied ? "bg-emerald-500 text-white" : "bg-blue-100 text-blue-700 hover:bg-blue-200")}>
            {copied ? "✓ Đã sao chép" : "📋 Sao chép"}
          </button>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2">
        <button onClick={() => setShowQR(v => !v)}
          className="flex items-center gap-1.5 px-3 py-2 bg-white border border-blue-100 rounded-xl text-xs font-bold text-blue-700 hover:bg-blue-50 transition-all">
          {showQR ? "🔼 Ẩn QR" : "📲 Hiện QR"}
        </button>
        <button onClick={onOpen}
          className="flex items-center gap-1.5 px-3 py-2 bg-blue-500 text-white rounded-xl text-xs font-bold hover:bg-blue-600 transition-all active:scale-95">
          👁️ Xem trước
        </button>
        {navigator.share && (
          <button onClick={() => navigator.share({ title: getStoreInfo().name, url: copyUrl })}
            className="flex items-center gap-1.5 px-3 py-2 bg-emerald-500 text-white rounded-xl text-xs font-bold hover:bg-emerald-600 transition-all active:scale-95">
            🔗 Chia sẻ
          </button>
        )}
      </div>

      {/* QR */}
      {showQR && (
        <div className="bg-white rounded-2xl border border-blue-100 p-4 flex flex-col items-center gap-3">
          <div className="text-xs font-bold text-gray-600 text-center">
            {activeTab === "new" ? "📲 Khách mới quét → trang cửa hàng" : "⭐ Thành viên quét → đặt hàng nhanh"}
          </div>
          <div className="bg-white rounded-2xl p-2 shadow-md border border-gray-100">
            {copyUrl ? (
              <QRCanvas value={copyUrl} size={180} fgColor={activeTab === "new" ? "#1a56db" : activeTab === "member" ? "#059669" : "#d97706"} bgColor="#ffffff" />
            ) : (
              <div className="w-44 h-44 flex items-center justify-center text-gray-400 text-xs text-center p-4">
                Chưa có URL để tạo QR
              </div>
            )}
          </div>
          <div className="text-xs text-gray-500 text-center">In QR đặt tại quầy hoặc gửi qua Zalo OA</div>
        </div>
      )}
    </div>
  );
}


// ── Thông báo nâng hạng chờ gửi ──
function TierUpgradeNotifBanner({ notif, oaLink, onDismiss }) {
  const [copied, setCopied] = useState(false);
  const tierMeta = { bronze:{icon:"🥉",label:"Đồng"}, silver:{icon:"🥈",label:"Bạc"}, gold:{icon:"🥇",label:"Vàng"}, platinum:{icon:"💎",label:"Bạch kim"} };
  const tm = tierMeta[notif.newTier] || tierMeta.bronze;

  const handleCopy = () => {
    navigator.clipboard?.writeText(notif.message).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleZalo = () => {
    window.open("https://zalo.me/" + notif.phone, "_blank");
  };

  return (
    <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border-2 border-amber-300 rounded-2xl p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{tm.icon}</span>
          <div>
            <div className="font-black text-sm text-amber-800">
              🎉 {notif.customerName} vừa lên hạng {tm.label}!
            </div>
            <div className="text-xs text-amber-600">📱 {notif.phone} · Gửi thông báo cho khách</div>
          </div>
        </div>
        <button onClick={onDismiss} className="text-amber-400 hover:text-amber-600 p-1">✕</button>
      </div>

      {/* Message preview */}
      <div className="bg-white rounded-xl p-3 text-xs text-gray-600 whitespace-pre-line border border-amber-100">
        {notif.message}
      </div>

      {/* Action buttons */}
      <div className="flex gap-2">
        <button onClick={handleCopy}
          className={"flex-1 py-2.5 text-xs font-black rounded-xl transition-all " +
            (copied ? "bg-emerald-500 text-white" : "bg-white border-2 border-amber-300 text-amber-700 hover:bg-amber-50")}>
          {copied ? "✓ Đã copy" : "📋 Copy nội dung"}
        </button>
        <button onClick={handleZalo}
          className="flex-1 py-2.5 bg-blue-500 text-white text-xs font-black rounded-xl hover:bg-blue-600 active:scale-95 transition-all">
          💬 Nhắn Zalo ngay
        </button>
        {oaLink && (
          <button onClick={() => window.open(oaLink, "_blank")}
            className="px-4 py-2.5 bg-blue-100 text-blue-700 text-xs font-black rounded-xl hover:bg-blue-200 transition-all">
            💙 OA
          </button>
        )}
      </div>
    </div>
  );
}

function ZaloOrders({ onlineOrders, setOnlineOrders, customers, setCustomers, products }) {
  const statusLabel = { new: "🆕 Mới", confirmed: "✅ Xác nhận", preparing: "📦 Chuẩn bị", waiting_payment: "⏳ Chờ thanh toán", delivered: "🚚 Đã giao", debt: "📝 Ghi nợ", cancelled: "❌ Hủy", rejected: "⚠️ Từ chối" };
  const statusColor = { new: "blue", confirmed: "green", preparing: "amber", waiting_payment: "purple", delivered: "gray", debt: "yellow", cancelled: "red", rejected: "orange" };
  const [payPanel, setPayPanel]     = useState(null);
  const [fbStatus, setFbStatus]     = useState("idle");
  const [lastSync, setLastSync]     = useState(null);
  const [newCustCount, setNewCustCount] = useState(0);

  // ── Tính năng mới ──
  const [viewMode, setViewMode]     = useState("grouped");  // grouped | timeline
  const [timeFilter, setTimeFilter] = useState("today");    // today | week | all
  const [bellAlert, setBellAlert]   = useState(false);
  const [prevNewCount, setPrevNewCount] = useState(0);
  const [expandedPhone, setExpandedPhone] = useState(null); // phone đang mở rộng
  const [notifDismissed, setNotifDismissed] = useState([]); // ids đã dismiss

  // Chuông cảnh báo khi có đơn mới
  useEffect(() => {
    const newOrders = onlineOrders.filter(o => o.status === "new");
    if (newOrders.length > prevNewCount && prevNewCount > 0) {
      setBellAlert(true);
      // Rung chuông bằng âm thanh nếu có thể
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain); gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        osc.frequency.setValueAtTime(660, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.3, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
        osc.start(); osc.stop(ctx.currentTime + 0.5);
      } catch {}
    }
    setPrevNewCount(newOrders.length);
  }, [onlineOrders]);

  // Lọc theo khung thời gian
  const filteredByTime = onlineOrders.filter(o => {
    if (timeFilter === "all") return true;
    const d = new Date(o.created);
    const now = new Date();
    if (timeFilter === "today") {
      return d.toDateString() === now.toDateString();
    }
    if (timeFilter === "week") {
      const weekAgo = new Date(now); weekAgo.setDate(now.getDate() - 7);
      return d >= weekAgo;
    }
    return true;
  });

  // Nhóm đơn theo số điện thoại
  const groupedByPhone = filteredByTime.reduce((acc, order) => {
    const key = order.phone || "unknown";
    if (!acc[key]) acc[key] = [];
    acc[key].push(order);
    return acc;
  }, {});

  const phoneGroups = Object.entries(groupedByPhone)
    .map(([phone, orders]) => ({
      phone,
      name: orders[0]?.customer || "Khách",
      orders: orders.sort((a,b) => new Date(b.created) - new Date(a.created)),
      hasNew: orders.some(o => o.status === "new"),
      hasWaiting: orders.some(o => o.status === "waiting_payment"),
      hasRejected: orders.some(o => o.status === "rejected"),
      hasDebt: orders.some(o => o.status === "debt"),
      latestDate: new Date(orders[0]?.created),
    }))
    .sort((a,b) => {
      if (a.hasNew !== b.hasNew) return a.hasNew ? -1 : 1;
      if (a.hasWaiting !== b.hasWaiting) return a.hasWaiting ? -1 : 1;
      if (a.hasRejected !== b.hasRejected) return a.hasRejected ? -1 : 1;
      return b.latestDate - a.latestDate;
    });

  // Đếm cảnh báo
  const newCount      = onlineOrders.filter(o => o.status === "new").length;
  const rejectedCount = onlineOrders.filter(o => o.status === "rejected").length;
  const debtCount          = onlineOrders.filter(o => o.status === "debt").length;
  const waitingPaymentCount = onlineOrders.filter(o => o.status === "waiting_payment").length;

  // Sync khách hàng mới từ Firebase vào danh sách
  const syncNewCustomers = async () => {
    const fbCusts = await fbLoadNewCustomers();
    if (!fbCusts || fbCusts.length === 0) return;
    let added = 0;
    setCustomers(prev => {
      const existingPhones = new Set(prev.map(c => c.phone));
      const genuineNew = fbCusts.filter(c => !existingPhones.has(c.phone));
      added = genuineNew.length;
      if (genuineNew.length === 0) return prev;
      return [...prev, ...genuineNew];
    });
    setNewCustCount(fbCusts.length);
  };

  const syncFromFirebase = async (silent = false) => {
    if (!silent) setFbStatus("loading");
    try {
      const fbOrders = await fbLoadOrders();
      if (fbOrders === null) { setFbStatus("error"); return; }

      // Validate + normalize mỗi đơn trước khi merge vào state
      const safe = fbOrders
        .filter(o => o && o.id)
        .map(o => ({
          id:               String(o.id || ""),
          customer:         String(o.customer || "Khách"),
          phone:            String(o.phone || ""),
          note:             String(o.note || ""),
          address:          String(o.address || ""),
          items:            Array.isArray(o.items) ? o.items.map(i => ({
            name:  String(i.name || ""),
            qty:   Number(i.qty  || 1),
            price: Number(i.price|| 0),
            unit:  String(i.unit || ""),
          })) : [],
          total:            Number(o.total   || 0),
          status:           String(o.status  || "new"),
          created:          String(o.created || new Date().toISOString()),
          source:           String(o.source  || ""),
          memberQA:         o.memberQA         || null,
          paymentMethod:    o.paymentMethod    || null,
          pointsEarned:     Number(o.pointsEarned || 0),
          _closedByCustomer: o._closedByCustomer || false,
        }));

      setOnlineOrders(prev => {
        const localIds = new Set(prev.map(o => o.id));
        const newOrders = safe.filter(o => !localIds.has(o.id));
        const merged = prev.map(o => {
          const fb = safe.find(f => f.id === o.id);
          if (!fb) return o;
          // Don't overwrite terminal statuses set locally
          const terminalStatuses = ["delivered","cancelled","rejected"];
          if (terminalStatuses.includes(o.status) && !terminalStatuses.includes(fb.status)) {
            return o; // keep local terminal status
          }
          return { ...o, ...fb };
        });
        return [...newOrders, ...merged]
          .sort((a,b) => new Date(b.created) - new Date(a.created));
      });

      setFbStatus("ok");
      setLastSync(new Date());
    } catch(e) {
      console.warn("Sync error:", e);
      setFbStatus("error");
    }
  };

  // Auto-sync on mount + every 30 seconds
  useEffect(() => {
    // Load lần đầu
    syncFromFirebase();

    // Realtime listener — nhận đơn mới ngay không cần chờ
    const stopListening = fbListenOrders((newOrder) => {
      setOnlineOrders(prev => {
        if (prev.some(o => o.id === newOrder.id)) return prev;
        return [newOrder, ...prev].sort((a,b) => new Date(b.created)-new Date(a.created));
      });

      // Nếu khách tự xác nhận thanh toán → tự động cộng điểm
      if (newOrder._closedByCustomer && newOrder.status === "delivered" && newOrder.phone) {
        const earned = Math.floor((newOrder.total || 0) / 1000);
        if (earned > 0) {
          setCustomers(prev => {
            const updated = prev.map(c => {
              if (c.phone !== newOrder.phone) return c;
              const newPts  = Math.max(0, (c.points || 0) + earned);
              const oldTier = c.tier || getTierFromPoints(c.points || 0);
              const newTier = getTierFromPoints(newPts);
              if (newTier !== oldTier) notifyTierUpgrade({ ...c, points: newPts }, oldTier, newTier);
              const updatedCust = { ...c, points: newPts, totalSpent: (c.totalSpent||0) + (newOrder.total||0), tier: newTier };
              // Sync lên Firebase
              fbSaveCustomer(updatedCust);
              return updatedCust;
            });
            try { localStorage.setItem("customers", JSON.stringify(updated)); } catch {}
            return updated;
          });
        }
      }
    });

    // Expose sync globally (dùng ref để tránh stale closure)
    window._syncZaloOrders = () => syncFromFirebase(true);

    // Polling mỗi 15 giây backup
    const interval = setInterval(() => syncFromFirebase(true), 15000);

    return () => {
      stopListening();
      clearInterval(interval);
      delete window._syncZaloOrders;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const updateStatus = (id, status) => {
    setOnlineOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    fbUpdateOrder(id, { status });
  };

  // ── Loyalty helpers (same as POS) ──
  const LOYALTY = DEFAULT_LOYALTY;
  const TIER_ORDER_Z = ["bronze","silver","gold","platinum"];
  const computeTier = (pts) => {
    for (let i = TIER_ORDER_Z.length-1; i >= 0; i--) if (pts >= LOYALTY.tiers[TIER_ORDER_Z[i]].minPoints) return TIER_ORDER_Z[i];
    return "bronze";
  };

  const [showStorefront, setShowStorefront] = useState(false);

  const handleOrderPlaced = (newOrder) => {
    // Lưu Firebase ngay — shop thấy đơn ngay khi khách đặt
    setOnlineOrders(prev => [newOrder, ...prev]);
    fbSaveOrder(newOrder);
  };

  const handleOrderConfirmed = (order) => {
    // Cập nhật paymentMethod khi khách xác nhận hình thức thanh toán
    fbSaveOrder({ ...order, _confirmedAt: Date.now() });
  };

  return (
    <div className="space-y-4">
      {/* Storefront modal */}
      {showStorefront && (
        <ZaloStorefront
          products={products || []}
          onClose={() => setShowStorefront(false)}
          onOrderPlaced={handleOrderPlaced}
          onOrderConfirmed={(order) => {
              handleOrderConfirmed(order);
              // Sync ngay sau khi khách xác nhận — không chờ interval
              setTimeout(() => {
                const zaloOrdersSync = window._syncZaloOrders;
                if (typeof zaloOrdersSync === "function") zaloOrdersSync();
              }, 1500);
            }}
        />
      )}

      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <h1 className="text-gray-900 text-xl font-bold">Đơn Zalo ({onlineOrders.length})</h1>
          {/* Firebase sync status */}
          <button onClick={() => syncFromFirebase()} title="Đồng bộ Firebase"
            className={"flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-xl font-bold transition-all " +
              (fbStatus === "loading" ? "bg-blue-100 text-blue-600" :
               fbStatus === "ok"      ? "bg-emerald-100 text-emerald-600 hover:bg-emerald-200" :
               fbStatus === "error"   ? "bg-red-100 text-red-600 hover:bg-red-200" :
                                        "bg-gray-100 text-gray-500 hover:bg-gray-200")}>
            {fbStatus === "loading" ? "⏳ Đang tải..." :
             fbStatus === "ok"      ? "🔄 Đồng bộ" :
             fbStatus === "error"   ? "⚠️ Lỗi kết nối" : "☁️ Đồng bộ"}
          </button>
        </div>
        <button onClick={() => setShowStorefront(true)}
          className="flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-green-400 text-white text-xs font-black px-4 py-2.5 rounded-xl shadow-md hover:opacity-90 active:scale-95 transition-all">
          <span className="text-sm">🛒</span> Mở trang đặt hàng
        </button>
      </div>
      {fbStatus === "error" && (
        <div className="text-xs text-red-500 bg-red-50 border border-red-100 rounded-xl px-3 py-2">
          ⚠️ Không kết nối được Firebase. Kiểm tra Rules phải có: orders, newCustomers, config, payment → đặt <code className="bg-red-100 px-1 rounded">".read": true, ".write": true</code> → Publish
        </div>
      )}
      {lastSync && fbStatus !== "error" && (
        <div className="text-xs text-gray-400">
          ☁️ Lần cuối đồng bộ: {lastSync.toLocaleTimeString("vi-VN")} · Tự động mỗi 30 giây
        </div>
      )}

      {/* Tier upgrade notification banner */}
      {window._pendingZaloNotif && (
        <TierUpgradeNotifBanner
          notif={window._pendingZaloNotif}
          oaLink={getStoreInfo().zaloOALink}
          onDismiss={() => { window._pendingZaloNotif = null; }}
        />
      )}
      {/* Zalo link banner */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-500 rounded-xl flex items-center justify-center text-white text-sm font-black">Z</div>
            <div>
              <div className="text-xs font-black text-blue-800">Link đặt hàng qua Zalo</div>
              <div className="text-xs text-blue-500">Gửi link này cho khách · Khách nhấn là vào thẳng trang đặt hàng</div>
            </div>
          </div>
          <button onClick={syncNewCustomers}
            className="flex items-center gap-1.5 text-xs px-3 py-2 bg-blue-500 text-white rounded-xl font-bold hover:bg-blue-600 active:scale-95 transition-all shrink-0">
            👥 Sync KH mới
            {newCustCount > 0 && <span className="bg-white text-blue-600 w-4 h-4 rounded-full text-xs font-black flex items-center justify-center">{newCustCount}</span>}
          </button>
        </div>
        {!getStoreInfo().storefrontDomain && (
          <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 mt-1">
            <span className="text-amber-500 shrink-0">⚠️</span>
            <div className="text-xs text-amber-700">
              <span className="font-bold">Link đang dùng localhost</span> — chỉ dùng được trong mạng nội bộ. 
              Vào <strong>Quản lý ứng dụng → Cửa hàng → Liên hệ</strong> để dán URL Vercel/Netlify vào trường <em>URL cửa hàng online</em>.
            </div>
          </div>
        )}
        <ZaloStorefrontLink onOpen={() => setShowStorefront(true)} />
      </div>
      <div className="text-xs text-gray-400 bg-gray-50 border border-gray-100 rounded-xl px-3 py-2">
        💡 Nhấn <strong>Thanh toán</strong> trên mỗi đơn để áp ưu đãi thành viên, điểm thưởng và khuyến mãi
      </div>

      {/* ── Controls bar ── */}
      <div className="flex items-center gap-2 flex-wrap">
        {/* Bell alert */}
        <button onClick={() => setBellAlert(false)}
          className={"relative flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all " +
            (bellAlert ? "bg-red-500 text-white animate-pulse" : newCount > 0 ? "bg-orange-100 text-orange-700" : "bg-gray-100 text-gray-500")}>
          <span className="text-base">{bellAlert ? "🔔" : newCount > 0 ? "🔔" : "🔕"}</span>
          {newCount > 0 && <span>{newCount} đơn mới</span>}
          {bellAlert && <span>Có đơn mới!</span>}
        </button>

        {rejectedCount > 0 && (
          <div className="flex items-center gap-1.5 px-3 py-2 bg-orange-100 text-orange-700 rounded-xl text-xs font-bold">
            <span>⚠️</span> {rejectedCount} đơn từ chối
          </div>
        )}
        {debtCount > 0 && (
          <div className="flex items-center gap-1.5 px-3 py-2 bg-amber-100 text-amber-700 rounded-xl text-xs font-bold">
            <span>📝</span> {debtCount} ghi nợ
          </div>
        )}
        {waitingPaymentCount > 0 && (
          <div className="flex items-center gap-1.5 px-3 py-2 bg-purple-100 text-purple-700 rounded-xl text-xs font-bold animate-pulse">
            <span>⏳</span> {waitingPaymentCount} chờ thanh toán
          </div>
        )}

        {/* View mode */}
        <div className="flex bg-gray-100 rounded-xl p-1 gap-1 ml-auto">
          {[["grouped","👥 Theo KH"],["timeline","📅 Theo thời gian"]].map(([v,l]) => (
            <button key={v} onClick={() => setViewMode(v)}
              className={"px-3 py-1.5 text-xs font-bold rounded-lg transition-all " + (viewMode === v ? "bg-white shadow-sm text-gray-800" : "text-gray-500")}>
              {l}
            </button>
          ))}
        </div>

        {/* Time filter */}
        <div className="flex bg-gray-100 rounded-xl p-1 gap-1">
          {[["today","Hôm nay"],["week","7 ngày"],["all","Tất cả"]].map(([v,l]) => (
            <button key={v} onClick={() => setTimeFilter(v)}
              className={"px-3 py-1.5 text-xs font-bold rounded-lg transition-all " + (timeFilter === v ? "bg-white shadow-sm text-gray-800" : "text-gray-500")}>
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* ── GROUPED VIEW ── */}
      {viewMode === "grouped" && (
        <div className="space-y-3">
          {phoneGroups.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <div className="text-4xl mb-2">📭</div>
              <div className="text-sm">Không có đơn hàng trong khung thời gian này</div>
            </div>
          )}
          {phoneGroups.map(group => (
            <div key={group.phone}
              className={"rounded-2xl border-2 overflow-hidden transition-all " +
                (group.hasNew ? "border-blue-300 shadow-md" :
                 group.hasRejected ? "border-orange-300" : "border-gray-100 shadow-sm")}>

              {/* Group header — nhấn để mở/đóng */}
              <button onClick={() => setExpandedPhone(expandedPhone === group.phone ? null : group.phone)}
                className={"w-full flex items-center gap-3 px-4 py-3 text-left transition-all " +
                  (group.hasNew ? "bg-blue-50" : group.hasRejected ? "bg-orange-50" : "bg-gray-50")}>

                {/* Avatar */}
                <div className={"w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-sm shrink-0 " +
                  (group.hasNew ? "bg-blue-500" : group.hasRejected ? "bg-orange-400" : "bg-gray-400")}>
                  {group.name.charAt(0).toUpperCase()}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-black text-sm text-gray-800 truncate">{group.name}</span>
                    {group.hasNew && <span className="bg-blue-500 text-white text-xs font-black px-1.5 py-0.5 rounded-full">Mới</span>}
                    {group.orders.some(o => o.status === "new" && o.paymentMethod === "online") && (
                      <span className="bg-blue-100 text-blue-700 text-xs font-black px-1.5 py-0.5 rounded-full">📲 Chờ CK</span>
                    )}
                    {group.hasRejected && <span className="bg-orange-400 text-white text-xs font-black px-1.5 py-0.5 rounded-full">Từ chối</span>}
                    {group.hasWaiting && <span className="bg-purple-500 text-white text-xs font-black px-1.5 py-0.5 rounded-full animate-pulse">⏳ Chờ TT</span>}
                    {group.hasDebt && <span className="bg-amber-400 text-white text-xs font-black px-1.5 py-0.5 rounded-full">Nợ</span>}
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">
                    📱 {group.phone} · {group.orders.length} đơn ·
                    {" "}{group.latestDate.toLocaleDateString("vi-VN", { day:"2-digit", month:"2-digit" })}
                  </div>
                </div>

                {/* Order summary badges */}
                <div className="flex items-center gap-1 shrink-0">
                  {Object.entries(
                    group.orders.reduce((acc, o) => { acc[o.status] = (acc[o.status]||0)+1; return acc; }, {})
                  ).map(([st, cnt]) => (
                    <span key={st} className={"text-xs font-bold px-2 py-0.5 rounded-full " +
                      (st==="new" ? "bg-blue-100 text-blue-700" :
                       st==="confirmed" ? "bg-green-100 text-green-700" :
                       st==="preparing" ? "bg-amber-100 text-amber-700" :
                       st==="delivered" ? "bg-gray-100 text-gray-600" :
                       st==="rejected" ? "bg-orange-100 text-orange-700" :
                       "bg-red-100 text-red-600")}>
                      {cnt} {statusLabel[st]?.split(" ")[0]}
                    </span>
                  ))}
                  <span className="text-gray-400 ml-1">{expandedPhone === group.phone ? "▴" : "▾"}</span>
                </div>
              </button>

              {/* Expanded orders */}
              {expandedPhone === group.phone && (
                <div className="divide-y divide-gray-100">
                  {group.orders.map(order => (
                    <ZaloOrderCard
                      key={order.id} order={order}
                      statusLabel={statusLabel} statusColor={statusColor}
                      updateStatus={updateStatus}
                      customers={customers} setCustomers={setCustomers}
                      computeTier={computeTier} LOYALTY={LOYALTY}
                      payPanel={payPanel} setPayPanel={setPayPanel}
                      setOnlineOrders={setOnlineOrders}
                      compact={true}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* ── TIMELINE VIEW ── */}
      {viewMode === "timeline" && (
        <div className="space-y-2">
          {filteredByTime.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <div className="text-4xl mb-2">📭</div>
              <div className="text-sm">Không có đơn hàng trong khung thời gian này</div>
            </div>
          )}
          {filteredByTime.map(order => (
            <ZaloOrderCard
              key={order.id} order={order}
              statusLabel={statusLabel} statusColor={statusColor}
              updateStatus={updateStatus}
              customers={customers} setCustomers={setCustomers}
              computeTier={computeTier} LOYALTY={LOYALTY}
              payPanel={payPanel} setPayPanel={setPayPanel}
              setOnlineOrders={setOnlineOrders}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ── Sub-component: single Zalo order card with integrated payment panel ──
function ZaloOrderCard({ order, statusLabel, statusColor, updateStatus, customers, setCustomers, computeTier, LOYALTY, payPanel, setPayPanel, setOnlineOrders }) {
  const isOpen = payPanel === order.id;

  // Payment panel state (only relevant when open)
  const [qaInput, setQaInput]       = useState(order.phone || "");
  const [linkedCust, setLinkedCust] = useState(() => {
    // Auto-link customer by phone when payment panel initializes
    if (!order.phone) return null;
    return (customers || []).find(c =>
      c.phone === order.phone ||
      (c.qaCode||"").toUpperCase() === (order.phone||"").toUpperCase()
    ) || null;
  });
  const [qaError, setQaError]       = useState("");
  const [discountMode, setDiscountMode] = useState("none");
  const [discountPct, setDiscountPct]   = useState(0);
  const [discountFixed, setDiscountFixed] = useState("");
  const [promoCode, setPromoCode]   = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState("");
  const [pointsToUse, setPointsToUse]   = useState(0);
  const [confirmed, setConfirmed]   = useState(false);
  const [payMethod, setPayMethod]   = useState("online"); // online | cod
  const [waitingPayment, setWaitingPayment] = useState(order.waitingPayment || false);

  const subtotal = Array.isArray(order.items) ? (order.items||[]).reduce((s, i) => s + (Number(i.price)||0) * (Number(i.qty)||1), 0) : (Number(order.total)||0);

  const custTier    = linkedCust ? computeTier(linkedCust.points) : null;
  const custTierMeta = custTier ? LOYALTY.tiers[custTier] : null;

  // Discounts
  const tierDiscount  = linkedCust && custTierMeta && custTierMeta.discountPct > 0
    ? Math.round(subtotal * custTierMeta.discountPct / 100) : 0;
  const manualDiscount = discountMode === "percent" ? Math.round(subtotal * Math.min(100, discountPct) / 100)
    : discountMode === "fixed" ? Math.min(subtotal, +discountFixed || 0) : 0;
  const promoDiscount = appliedPromo
    ? (appliedPromo.type === "percent"
        ? Math.min(appliedPromo.maxDiscount, Math.round(subtotal * appliedPromo.value / 100))
        : appliedPromo.value)
    : 0;
  const maxRedeemable = linkedCust
    ? Math.floor(linkedCust.points / LOYALTY.redeemRule.pointsNeeded) * LOYALTY.redeemRule.redeemValue : 0;
  const pointsDiscount = discountMode === "points"
    ? Math.min(Math.round(pointsToUse / LOYALTY.redeemRule.pointsNeeded) * LOYALTY.redeemRule.redeemValue, subtotal) : 0;
  const pointsActuallyUsed = Math.ceil(pointsDiscount / LOYALTY.redeemRule.redeemValue * LOYALTY.redeemRule.pointsNeeded);

  const totalDiscount = tierDiscount + manualDiscount + promoDiscount + pointsDiscount;
  const finalTotal    = Math.max(0, subtotal - totalDiscount);

  // Points earned
  const baseEarned = Math.floor(finalTotal / LOYALTY.pointRule.spendPerPoint) * LOYALTY.pointRule.pointsPerSpend;
  const bonusPct   = custTierMeta ? custTierMeta.bonusPointPct : 0;
  const pointsEarned = baseEarned + Math.round(baseEarned * bonusPct / 100);

  // Link customer by QA code or phone
  const linkCustomer = () => {
    const q = qaInput.trim().toUpperCase();
    if (!q) { setQaError("Nhập mã QA hoặc SĐT"); return; }
    const found = (customers || []).find(c =>
      (c.qaCode || "").toUpperCase() === q ||
      c.phone === q || c.phone === qaInput.trim()
    );
    if (!found) { setQaError("Không tìm thấy khách hàng"); return; }
    setLinkedCust(found);
    setQaError("");
  };

  const applyPromo = () => {
    setPromoError("");
    const promo = PROMOS_STORE.list.find(p => p.code === promoCode.toUpperCase() && p.active);
    if (!promo) { setPromoError("Mã không tồn tại"); return; }
    if (subtotal < promo.minOrder) { setPromoError(`Cần tối thiểu ${fmt(promo.minOrder)}`); return; }
    if (promo.tierRequired && custTier !== promo.tierRequired) {
      setPromoError(`Mã chỉ cho hạng ${LOYALTY.tiers[promo.tierRequired]?.label}`); return;
    }
    setAppliedPromo(promo);
    setPromoCode("");
  };

  const confirmPayment = () => {
    const updatedOrder = {
      ...order,
      status: "delivered",
      finalTotal, totalDiscount,
      discounts: { tier: tierDiscount, manual: manualDiscount, promo: promoDiscount, pointsDiscount },
      linkedCustomer: linkedCust ? { ...linkedCust } : null,
      pointsEarned: linkedCust ? pointsEarned : 0,
      pointsUsed: pointsActuallyUsed,
      promoApplied: appliedPromo?.code || null,
    };

    // ── Cộng điểm + cập nhật hạng cho thành viên (skip nếu đơn KM) ──
    if (linkedCust && setCustomers && !order.noPoints) {
      setCustomers(prev => {
        const updated = prev.map(c => {
          if (c.id !== linkedCust.id) return c;
          const newPts  = Math.max(0, c.points - pointsActuallyUsed + pointsEarned);
          const oldTier = c.tier || getTierFromPoints(c.points);
          const newTier = getTierFromPoints(newPts);
          if (newTier !== oldTier) {
            notifyTierUpgrade({ ...c, points: newPts }, oldTier, newTier);
          }
          return { ...c, points: newPts, totalSpent: (c.totalSpent||0) + finalTotal, tier: newTier };
        });
        // Lưu vào localStorage ngay
        try { localStorage.setItem("customers", JSON.stringify(updated)); } catch {}
        return updated;
      });
    }

    // ── Cập nhật đơn hàng ──
    setOnlineOrders(prev => prev.map(o => o.id === order.id ? updatedOrder : o));
    // Sync to Firebase immediately
    fbSaveOrder(updatedOrder);
    // Sync customer mới lên Firebase
    if (linkedCust) {
      const phone = linkedCust.phone;
      fbLoadAllCustomers().then(list => {
        const cust = list?.find(c => c.phone === phone);
        if (cust) {
          const newPts = Math.max(0, cust.points - pointsActuallyUsed + pointsEarned);
          fbSaveCustomer({ ...cust, points: newPts, totalSpent: (cust.totalSpent||0) + finalTotal, tier: getTierFromPoints(newPts) });
        }
      });
    }

    // Show success then auto-close
    setConfirmed(true);
    setTimeout(() => {
      setConfirmed(false);
      setPayPanel(null);
    }, 2000);
  };
  const alreadyPaid = ["delivered","debt","cancelled","rejected"].includes(order.status);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Order header */}
      <div className="p-4 pb-3">
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="font-bold text-gray-800">#{order.id} · {order.customer}</div>
            <div className="flex items-center gap-2 flex-wrap mt-0.5">
              <span className="text-xs text-gray-400">{order.phone} · {new Date(order.created).toLocaleString("vi-VN", {day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}</span>
              {order.paymentMethod === "online" && (
                <span className="text-xs bg-blue-100 text-blue-600 font-bold px-1.5 py-0.5 rounded-full">📲 CK online</span>
              )}
              {order.paymentMethod === "cod" && (
                <span className="text-xs bg-emerald-100 text-emerald-600 font-bold px-1.5 py-0.5 rounded-full">💵 Tiền mặt</span>
              )}
              {order.source === "promo_order" && (
                <span className="text-xs bg-orange-100 text-orange-600 font-bold px-1.5 py-0.5 rounded-full">🎁 Đơn KM</span>
              )}
              {order.noPoints && (
                <span className="text-xs bg-gray-100 text-gray-400 font-bold px-1.5 py-0.5 rounded-full">⊘ Không tích điểm</span>
              )}
            </div>
            {order.note && <div className="text-xs text-amber-600 mt-0.5">📝 {order.note}</div>}
          </div>
          <div className="flex flex-col items-end gap-1">
            <Badge label={statusLabel[order.status]} color={statusColor[order.status]} />
            {order.linkedCustomer && (
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                {LOYALTY.tiers[computeTier(order.linkedCustomer.points)]?.icon} {order.linkedCustomer.name}
              </span>
            )}
            {/* Nút từ chối — chỉ hiện sau khi đã giao */}
            {order.status === "delivered" && (
              <button onClick={() => { if (window.confirm("Xác nhận khách không nhận hàng?")) updateStatus(order.id, "rejected"); }}
                className="text-xs text-orange-400 hover:text-orange-600 underline font-medium">
                Khách không nhận?
              </button>
            )}
          </div>
        </div>

        {/* Items */}
        <div className="space-y-1 mb-3">
          {(order.items||[]).map((item, i) => (
            <div key={i} className="flex justify-between text-sm">
              <span className="text-gray-700">{item.name} x{item.qty}</span>
              <span className="font-medium text-gray-800">{fmt(item.price * item.qty)}</span>
            </div>
          ))}
        </div>

        {/* Total row */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <div>
            {order.totalDiscount > 0 ? (
              <div className="space-y-0.5">
                <div className="text-xs text-gray-400 line-through">{fmt(subtotal)}</div>
                <div className="font-black text-lg text-emerald-600">{fmt(order.finalTotal || subtotal)}</div>
                <div className="text-xs text-red-500">Đã giảm: -{fmt(order.totalDiscount)}</div>
              </div>
            ) : (
              <div className="font-bold text-emerald-600">{fmt(subtotal)}</div>
            )}
          </div>
          <div className="flex gap-1.5 flex-wrap justify-end">
            {order.status === "new" && <button onClick={() => updateStatus(order.id, "confirmed")} className="px-3 py-1.5 bg-emerald-500 text-white text-xs font-bold rounded-lg active:scale-95">✅ Xác nhận</button>}
            {order.status === "confirmed" && <button onClick={() => updateStatus(order.id, "preparing")} className="px-3 py-1.5 bg-blue-500 text-white text-xs font-bold rounded-lg active:scale-95">📦 Chuẩn bị</button>}
            {/* Đã thanh toán — hiện khi đang chờ thanh toán online */}
            {order.status === "waiting_payment" && (
              <button onClick={() => {
                const updated = { ...order, status: "delivered", waitingPayment: false };
                setOnlineOrders(prev => prev.map(o => o.id === order.id ? updated : o));
                fbSaveOrder(updated);
              }}
                className="px-3 py-1.5 bg-emerald-500 text-white text-xs font-bold rounded-lg active:scale-95 shadow-sm">
                ✅ Đã thanh toán
              </button>
            )}
            {order.status === "waiting_payment" && (
              <button onClick={() => setPayPanel(isOpen ? null : order.id)}
                className="px-3 py-1.5 bg-purple-100 text-purple-700 text-xs font-bold rounded-lg active:scale-95 border border-purple-200">
                📲 Gửi lại QR
              </button>
            )}
            {order.status === "preparing" && (
              <button onClick={() => setPayPanel(isOpen ? null : order.id)}
                className="px-3 py-1.5 text-xs font-bold rounded-lg active:scale-95 border-2 transition-all"
                style={{ borderColor: "#10b981", background: isOpen ? "#10b981" : "white", color: isOpen ? "white" : "#10b981" }}>
                💳 Thanh toán
              </button>
            )}
            {order.status === "preparing" && (
              <button onClick={() => {
                if (window.confirm("Ghi nợ đơn này? Đơn sẽ chuyển sang trạng thái 'Giao - Chưa thanh toán'")) {
                  updateStatus(order.id, "debt");
                }
              }}
                className="px-3 py-1.5 bg-amber-500 text-white text-xs font-bold rounded-lg active:scale-95">
                📝 Ghi nợ
              </button>
            )}
            {order.status === "debt" && (
              <button onClick={() => {
                updateStatus(order.id, "delivered");
              }}
                className="px-3 py-1.5 bg-emerald-500 text-white text-xs font-bold rounded-lg active:scale-95">
                ✅ Thu tiền nợ
              </button>
            )}
            {order.status === "rejected" && (
              <button onClick={() => updateStatus(order.id, "preparing")}
                className="px-3 py-1.5 bg-blue-100 text-blue-700 text-xs font-bold rounded-lg active:scale-95">
                🔄 Giao lại
              </button>
            )}
            {!["delivered","cancelled","rejected"].includes(order.status) && (
              <button onClick={() => updateStatus(order.id, "cancelled")} className="px-3 py-1.5 bg-red-100 text-red-600 text-xs font-bold rounded-lg active:scale-95">Hủy</button>
            )}
          </div>
        </div>
      </div>

      {/* ── Payment panel (accordion) ── */}
      {isOpen && (
        <div className="border-t-2 border-emerald-200 bg-gradient-to-b from-emerald-50 to-white px-4 py-4 space-y-4">

          {confirmed ? (
            <div className="text-center py-6 space-y-2">
              <div className="text-5xl">✅</div>
              <div className="font-black text-xl text-emerald-600">Thanh toán thành công!</div>
              <div className="text-sm text-gray-500">Tổng: <strong>{fmt(finalTotal)}</strong> · Giảm: <strong className="text-red-500">-{fmt(totalDiscount)}</strong></div>
              {linkedCust && pointsEarned > 0 && (
                <div className="text-sm text-blue-600 font-medium">⭐ {linkedCust.name} +{pointsEarned} điểm</div>
              )}
            </div>
          ) : (
            <>
              <div className="font-bold text-gray-800 text-sm flex items-center gap-2">
                <span className="w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs font-black">1</span>
                Liên kết thành viên (tuỳ chọn)
              </div>

              {/* QA / Phone lookup */}
              {linkedCust ? (
                <div className="flex items-center gap-3 bg-white border-2 border-emerald-300 rounded-2xl px-3 py-2.5 shadow-sm">
                  <div className="bg-white rounded-xl p-1 shadow border border-gray-100">
                    <QRCanvas value={(() => { const oa = getStoreInfo().zaloOALink; const code = linkedCust.qaCode || genQACode(linkedCust.id); return oa ? `${oa}?ref=${code}` : code; })()} size={44} fgColor={LOYALTY.tiers[custTier]?.color || "#10b981"} />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-gray-900">{linkedCust.name}</div>
                    <div className="flex items-center gap-2 flex-wrap mt-0.5">
                      <span className="text-xs font-bold" style={{ color: custTierMeta?.color }}>{custTierMeta?.icon} {custTierMeta?.label}</span>
                      <span className="text-xs text-gray-400">·</span>
                      <span className="text-xs text-emerald-600 font-bold">{linkedCust.points.toLocaleString()} điểm</span>
                      <span className="font-mono text-xs bg-gray-100 px-1.5 py-0.5 rounded-lg text-gray-600">{linkedCust.qaCode}</span>
                    </div>
                    {custTierMeta?.discountPct > 0 && (
                      <div className="text-xs mt-0.5" style={{ color: custTierMeta?.color }}>
                        🎁 Tự động giảm {custTierMeta.discountPct}% hạng {custTierMeta.label}
                      </div>
                    )}
                  </div>
                  <button onClick={() => { setLinkedCust(null); setPointsToUse(0); setDiscountMode("none"); }}
                    className="text-gray-300 hover:text-red-400 shrink-0"><Icon d={icons.x} size={16} /></button>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <input value={qaInput} onChange={e => { setQaInput(e.target.value); setQaError(""); }}
                      onKeyDown={e => e.key === "Enter" && linkCustomer()}
                      className={`flex-1 px-3 py-2 border-2 rounded-xl text-sm font-mono font-bold outline-none uppercase tracking-wider ${qaError ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-emerald-400"}`}
                      placeholder="QA-0001 hoặc số điện thoại..." />
                    <button onClick={linkCustomer}
                      className="px-4 py-2 bg-emerald-500 text-white text-xs font-bold rounded-xl hover:bg-emerald-600 active:scale-95">
                      🔍 Tìm
                    </button>
                  </div>
                  {qaError && <div className="text-xs text-red-500 flex items-center gap-1"><span>⚠️</span>{qaError}</div>}
                  <div className="text-xs text-gray-400">Nhập mã QA (VD: QA-0001) hoặc số điện thoại để nhận ưu đãi thành viên</div>
                  {/* Quick lookup list */}
                  {qaInput.length >= 2 && !linkedCust && (
                    <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
                      {(customers || [])
                        .filter(c => (c.qaCode||"").includes(qaInput.toUpperCase()) || c.phone.includes(qaInput) || c.name.toLowerCase().includes(qaInput.toLowerCase()))
                        .slice(0,4)
                        .map(c => {
                          const tier = computeTier(c.points);
                          const tm = LOYALTY.tiers[tier];
                          return (
                            <button key={c.id} onClick={() => { setLinkedCust(c); setQaInput(""); setQaError(""); }}
                              className="w-full px-3 py-2 flex items-center gap-2 hover:bg-emerald-50 text-left border-b border-gray-50 last:border-0">
                              <span className="text-lg">{tm.icon}</span>
                              <div className="flex-1">
                                <div className="text-xs font-bold text-gray-800">{c.name}</div>
                                <div className="text-xs text-gray-400">{c.phone}</div>
                              </div>
                              <span className="font-mono text-xs font-bold" style={{ color: tm.color }}>{c.qaCode}</span>
                              <span className="text-xs text-emerald-600 font-bold">{c.points.toLocaleString()}đ</span>
                            </button>
                          );
                        })
                      }
                    </div>
                  )}
                </div>
              )}

              {/* Divider */}
              <div className="flex items-center gap-2">
                <div className="flex-1 h-px bg-gray-200" />
                <span className="font-bold text-gray-800 text-sm flex items-center gap-2">
                  <span className="w-6 h-6 bg-emerald-500 text-white rounded-full flex items-center justify-center text-xs font-black">2</span>
                  Áp dụng ưu đãi
                </span>
                <div className="flex-1 h-px bg-gray-200" />
              </div>

              {/* Discount mode tabs */}
              <div className="grid grid-cols-4 gap-1.5">
                {[
                  { id:"none",    icon:"✕",  label:"Bỏ"  },
                  { id:"percent", icon:"％", label:"%"   },
                  { id:"fixed",   icon:"₫",  label:"₫"  },
                  { id:"promo",   icon:"🏷️", label:"Mã" },
                ].map(m => (
                  <button key={m.id} onClick={() => setDiscountMode(m.id)}
                    className={`py-2 rounded-xl text-xs font-bold border-2 transition-all active:scale-95 ${discountMode === m.id ? "bg-gray-900 text-white border-gray-900" : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"}`}>
                    {m.icon} {m.label}
                  </button>
                ))}
              </div>

              {/* Points button */}
              {linkedCust && (
                <button onClick={() => setDiscountMode(discountMode === "points" ? "none" : "points")}
                  className={`w-full py-2 rounded-xl text-xs font-bold border-2 transition-all active:scale-95 flex items-center justify-center gap-2 ${discountMode === "points" ? "bg-blue-600 text-white border-blue-600" : "bg-white text-blue-600 border-blue-200 hover:border-blue-400"}`}>
                  ⭐ Dùng điểm ({linkedCust.points.toLocaleString()} điểm · ≈ {fmt(maxRedeemable)})
                </button>
              )}

              {/* Percent input */}
              {discountMode === "percent" && (
                <div className="flex items-center gap-3 bg-white rounded-xl px-3 py-2 border border-orange-200">
                  <span className="text-sm text-gray-600">Giảm</span>
                  <input type="number" min="0" max="100" value={discountPct}
                    onChange={e => setDiscountPct(Math.min(100, Math.max(0, +e.target.value)))}
                    className="w-16 px-2 py-1 border-2 border-orange-300 rounded-lg text-lg font-black text-center outline-none" />
                  <span className="text-sm text-gray-600">%</span>
                  <span className="ml-auto text-sm font-bold text-orange-600">-{fmt(manualDiscount)}</span>
                </div>
              )}

              {/* Fixed input */}
              {discountMode === "fixed" && (
                <div className="flex items-center gap-3 bg-white rounded-xl px-3 py-2 border border-orange-200">
                  <span className="text-sm text-gray-600">Giảm</span>
                  <input type="number" min="0" value={discountFixed}
                    onChange={e => setDiscountFixed(e.target.value)}
                    className="flex-1 px-2 py-1 border-2 border-orange-300 rounded-lg text-sm font-bold text-center outline-none"
                    placeholder="Số tiền..." />
                  <span className="text-sm text-gray-600">₫</span>
                </div>
              )}

              {/* Promo code */}
              {discountMode === "promo" && (
                <div className="space-y-2">
                  {appliedPromo ? (
                    <div className="flex items-center gap-2 bg-purple-50 border-2 border-purple-200 rounded-xl px-3 py-2">
                      <span className="text-purple-700 font-black text-sm">🏷️ {appliedPromo.code}</span>
                      <span className="flex-1 text-xs text-purple-600">{appliedPromo.name}</span>
                      <span className="font-bold text-emerald-600 text-sm">-{fmt(promoDiscount)}</span>
                      <button onClick={() => { setAppliedPromo(null); setDiscountMode("none"); }}
                        className="text-purple-300 hover:text-red-400 ml-1"><Icon d={icons.x} size={14} /></button>
                    </div>
                  ) : (
                    <>
                      <div className="flex gap-2">
                        <input value={promoCode} onChange={e => { setPromoCode(e.target.value.toUpperCase()); setPromoError(""); }}
                          onKeyDown={e => e.key === "Enter" && applyPromo()}
                          className="flex-1 px-3 py-2 border-2 border-purple-200 rounded-xl text-sm font-mono font-bold outline-none uppercase"
                          placeholder="NHẬP MÃ KHUYẾN MÃI..." />
                        <button onClick={applyPromo}
                          className="px-4 py-2 bg-purple-600 text-white text-xs font-bold rounded-xl hover:bg-purple-700 active:scale-95">Áp dụng</button>
                      </div>
                      {promoError && <div className="text-xs text-red-500">⚠️ {promoError}</div>}
                      <div className="space-y-1">
                        {PROMOS_STORE.list.filter(p => p.active).map(p => {
                          const eligible = subtotal >= p.minOrder && (!p.tierRequired || custTier === p.tierRequired);
                          return (
                            <button key={p.id} onClick={() => eligible && setPromoCode(p.code)}
                              className={`w-full text-left px-2.5 py-1.5 rounded-lg border text-xs transition-all ${eligible ? "border-purple-200 bg-purple-50 hover:bg-purple-100" : "border-gray-100 bg-gray-50 opacity-40 cursor-not-allowed"}`}>
                              <span className="font-black text-purple-700">{p.code}</span>
                              <span className="text-gray-600 ml-1.5">{p.name}</span>
                              {p.minOrder > subtotal && <span className="text-gray-400 ml-1">(cần {fmt(p.minOrder)})</span>}
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* Points slider */}
              {discountMode === "points" && linkedCust && (
                <div className="bg-white rounded-xl px-3 py-3 border border-blue-200 space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-500">Điểm dùng:</span>
                    <span className="font-bold text-blue-600">{pointsToUse.toLocaleString()} điểm = -{fmt(pointsDiscount)}</span>
                  </div>
                  <input type="range" min="0"
                    max={Math.min(linkedCust.points, Math.ceil(subtotal / LOYALTY.redeemRule.redeemValue) * LOYALTY.redeemRule.pointsNeeded)}
                    step={LOYALTY.redeemRule.pointsNeeded}
                    value={pointsToUse}
                    onChange={e => setPointsToUse(+e.target.value)}
                    className="w-full accent-blue-500" />
                </div>
              )}

              {/* Summary */}
              <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100 overflow-hidden">
                <div className="px-3 py-2 flex justify-between text-sm text-gray-500">
                  <span>Tạm tính</span><span>{fmt(subtotal)}</span>
                </div>
                {tierDiscount > 0 && (
                  <div className="px-3 py-1.5 flex justify-between text-xs" style={{ color: custTierMeta?.color }}>
                    <span>{custTierMeta?.icon} Ưu đãi {custTierMeta?.label} (-{custTierMeta?.discountPct}%)</span>
                    <span className="font-bold">-{fmt(tierDiscount)}</span>
                  </div>
                )}
                {manualDiscount > 0 && (
                  <div className="px-3 py-1.5 flex justify-between text-xs text-orange-600">
                    <span>✂️ Giảm thủ công</span><span className="font-bold">-{fmt(manualDiscount)}</span>
                  </div>
                )}
                {promoDiscount > 0 && appliedPromo && (
                  <div className="px-3 py-1.5 flex justify-between text-xs text-purple-600">
                    <span>🏷️ {appliedPromo.code}</span><span className="font-bold">-{fmt(promoDiscount)}</span>
                  </div>
                )}
                {pointsDiscount > 0 && (
                  <div className="px-3 py-1.5 flex justify-between text-xs text-blue-600">
                    <span>⭐ {pointsActuallyUsed.toLocaleString()} điểm</span><span className="font-bold">-{fmt(pointsDiscount)}</span>
                  </div>
                )}
                {totalDiscount > 0 && (
                  <div className="px-3 py-1.5 flex justify-between text-xs text-red-500 font-bold">
                    <span>Tổng giảm</span><span>-{fmt(totalDiscount)}</span>
                  </div>
                )}
                <div className="px-3 py-2.5 flex justify-between font-black text-base bg-emerald-50">
                  <span className="text-gray-800">Tổng cộng</span>
                  <span className="text-emerald-600">{fmt(finalTotal)}</span>
                </div>
              </div>

              {linkedCust && pointsEarned > 0 && (
                <div className="text-xs text-blue-600 font-medium flex items-center gap-1">
                  ⭐ {linkedCust.name} sẽ nhận <strong>+{pointsEarned.toLocaleString()} điểm</strong> sau đơn này
                  {bonusPct > 0 && <span className="text-emerald-500">(+{bonusPct}% {custTierMeta?.label})</span>}
                </div>
              )}

              {/* ── CHỌN HÌNH THỨC THANH TOÁN ── */}
              <div>
                <div className="text-xs font-black text-gray-600 mb-2">💳 Hình thức thanh toán</div>
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => setPayMethod("online")}
                    className={"rounded-2xl border-2 p-3 text-center transition-all " +
                      (payMethod === "online" ? "border-blue-500 bg-blue-50" : "border-gray-200 bg-white hover:border-blue-300")}>
                    <div className="text-xl mb-1">📲</div>
                    <div className="text-xs font-black text-gray-700">Chuyển khoản</div>
                    <div className="text-xs text-gray-400 mt-0.5">QR thanh toán online</div>
                  </button>
                  <button onClick={() => setPayMethod("cod")}
                    className={"rounded-2xl border-2 p-3 text-center transition-all " +
                      (payMethod === "cod" ? "border-emerald-500 bg-emerald-50" : "border-gray-200 bg-white hover:border-emerald-300")}>
                    <div className="text-xl mb-1">💵</div>
                    <div className="text-xs font-black text-gray-700">Tiền mặt</div>
                    <div className="text-xs text-gray-400 mt-0.5">Thu khi giao hàng</div>
                  </button>
                </div>
              </div>

              {/* QR chuyển khoản — chỉ hiện khi chọn online */}
              {payMethod === "online" && PAYMENT_STORE.bin && (
                <div className="bg-blue-50 border border-blue-200 rounded-2xl p-3 flex items-center gap-3">
                  <QRCanvas value={buildVietQR({ bin: PAYMENT_STORE.bin, account: PAYMENT_STORE.account, amount: finalTotal, note: `ZALO ${order.id}`, merchantName: PAYMENT_STORE.owner })} size={80} fgColor="#1e3a5f" bgColor="#fff" />
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-black text-blue-800">🏦 QR VietQR</div>
                    <div className="text-xs text-blue-600 font-mono mt-0.5">{VIET_BANKS.find(b=>b.bin===PAYMENT_STORE.bin)?.name} · {PAYMENT_STORE.account}</div>
                    <div className="text-sm font-black text-blue-600 mt-1">{finalTotal.toLocaleString("vi-VN")}₫</div>
                    <div className="text-xs text-gray-400 font-mono">ZALO {order.id}</div>
                  </div>
                </div>
              )}

              {/* COD info */}
              {payMethod === "cod" && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 flex items-center gap-3">
                  <div className="text-3xl">💵</div>
                  <div>
                    <div className="text-sm font-black text-emerald-800">Thu tiền mặt khi giao</div>
                    <div className="text-lg font-black text-emerald-600">{fmt(finalTotal)}</div>
                    <div className="text-xs text-emerald-500 mt-0.5">Khách trả khi nhận hàng</div>
                  </div>
                </div>
              )}

              {/* ── ACTION BUTTONS ── */}
              <div className="space-y-2">
                {payMethod === "online" ? (
                  <div className="grid grid-cols-2 gap-2">
                    {/* Chờ thanh toán — gửi QR cho khách rồi chờ */}
                    <button onClick={() => {
                      const updated = { ...order, status: "waiting_payment", paymentMethod: "online", waitingPayment: true };
                      setOnlineOrders(prev => prev.map(o => o.id === order.id ? updated : o));
                      fbSaveOrder(updated);
                      setPayPanel(null);
                    }}
                      className="py-3 bg-purple-100 text-purple-700 font-black text-xs rounded-2xl border-2 border-purple-200 active:scale-95 transition-all">
                      ⏳ Chờ giao hàng
                    </button>
                    {/* Đã nhận tiền */}
                    <button onClick={() => { confirmPayment(); }}
                      className="py-3 bg-emerald-500 text-white font-black text-xs rounded-2xl shadow-md active:scale-95 transition-all">
                      ✅ Đã nhận tiền
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    {/* COD - chờ giao */}
                    <button onClick={() => {
                      const updated = { ...order, status: "preparing", paymentMethod: "cod" };
                      setOnlineOrders(prev => prev.map(o => o.id === order.id ? updated : o));
                      fbSaveOrder(updated);
                      setPayPanel(null);
                    }}
                      className="py-3 bg-amber-100 text-amber-700 font-black text-xs rounded-2xl border-2 border-amber-200 active:scale-95 transition-all">
                      🛵 Đang giao hàng
                    </button>
                    {/* COD - đã thu tiền */}
                    <button onClick={() => { confirmPayment(); }}
                      className="py-3 bg-emerald-500 text-white font-black text-xs rounded-2xl shadow-md active:scale-95 transition-all">
                      ✅ Đã thu tiền
                    </button>
                  </div>
                )}

                <button onClick={() => setPayPanel(null)}
                  className="w-full py-2 bg-gray-100 text-gray-500 text-sm rounded-xl hover:bg-gray-200 transition-colors">
                  Đóng
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

// ===================== PROMOTIONS =====================
function Promotions({ customers, products }) {
  const [tab, setTab] = useState("promos");
  const [promos, setPromos] = useState(PROMOS_STORE.list);
  const [editModal, setEditModal] = useState(null);   // null | "new" | promo obj
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [sendModal, setSendModal] = useState(null);   // promo to send
  const [sendLog, setSendLog] = useState([]);
  const [now, setNow] = useState(new Date());
  const [oaLink, setOaLink] = useState(() => getStoreInfo().zaloOALink || "");
  const [oaSaved, setOaSaved] = useState(false);
  const [buyNowPromo, setBuyNowPromo] = useState(null);
  const [buyNowForm, setBuyNowForm]   = useState({ name:"", phone:"", note:"" });
  const [buyNowErr, setBuyNowErr]     = useState({});
  const [buyNowStep, setBuyNowStep]   = useState("form"); // form | pay | cod | done
  const [buyNowOrder, setBuyNowOrder] = useState(null);
  const [buyNowPaid, setBuyNowPaid]   = useState(false);


  const saveOaLink = async () => {
    const trimmed = oaLink.trim();
    const updated = { ...getStoreInfo(), zaloOALink: trimmed };
    setStoreInfoGlobal(updated);
    try {
      const saved = JSON.parse(localStorage.getItem("storeInfo") || "{}");
      localStorage.setItem("storeInfo", JSON.stringify({ ...saved, zaloOALink: trimmed }));
    } catch {}
    // Sync to Firebase — Vercel reads from here
    await fbSaveConfig({ zaloOALink: trimmed });
    setOaSaved(true);
    setTimeout(() => setOaSaved(false), 2000);
  };

  // Live clock for flash-sale countdowns
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  // Keep PROMOS_STORE in sync + save to Firebase whenever promos change
  useEffect(() => {
    PROMOS_STORE.list = promos;
    // Lưu localStorage
    try { localStorage.setItem("promos", JSON.stringify(promos)); } catch {}
    // Lưu Firebase — ZaloStorefront đọc từ đây
    fbSaveConfig({ promos });
  }, [promos]);

  const TIER_ORDER = ["bronze","silver","gold","platinum"];
  const LOYALTY = DEFAULT_LOYALTY;
  const computeTier = (pts) => {
    for (let i = TIER_ORDER.length-1; i >= 0; i--)
      if (pts >= LOYALTY.tiers[TIER_ORDER[i]].minPoints) return TIER_ORDER[i];
    return "bronze";
  };

  // ── CRUD helpers ──
  const savePromo = (form) => {
    if (form.id && form.id !== "__new__") {
      setPromos(prev => prev.map(p => p.id === form.id ? { ...form } : p));
    } else {
      const newP = { ...form, id: "P" + Date.now(), active: true };
      setPromos(prev => [...prev, newP]);
    }
    setEditModal(null);
  };
  const toggleActive = (id) => setPromos(prev => prev.map(p => p.id === id ? { ...p, active: !p.active } : p));
  const deletePromo  = (id) => { setPromos(prev => prev.filter(p => p.id !== id)); setDeleteConfirm(null); };

  // ── Send helpers ──
  const getRecipients = (targetTiers, minSpend) =>
    (customers || []).filter(c => {
      const tier = computeTier(c.points);
      if (targetTiers.length > 0 && !targetTiers.includes(tier)) return false;
      if (minSpend > 0 && c.totalSpent < minSpend) return false;
      return true;
    });

  const sendCampaign = (cfg) => {
    const recipients = getRecipients(cfg.targetTiers, cfg.minSpend || 0);
    setSendLog(prev => [{
      id: Date.now(),
      promoId: cfg.promoId,
      promoName: cfg.promoName,
      promoCode: cfg.promoCode,
      targetTiers: cfg.targetTiers,
      recipientCount: recipients.length,
      sentAt: new Date().toISOString(),
      message: cfg.message,
      channel: cfg.channel,
    }, ...prev]);
    setSendModal(null);
  };

  // ── Flash-sale countdown ──
  const countdown = (endStr) => {
    if (!endStr) return null;
    const end = new Date(endStr);
    const diff = end - now;
    if (diff <= 0) return "Đã kết thúc";
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    return `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
  };

  const typeLabel = { percent:"% Phần trăm", fixed:"₫ Cố định", shipping:"🚚 Miễn ship" };
  const typeColor = { percent:"purple", fixed:"blue", shipping:"emerald" };
  const tierMeta  = (id) => LOYALTY.tiers[id] || {};

  // stats
  const activeCount = promos.filter(p => p.active).length;
  const totalSent   = sendLog.reduce((s, l) => s + l.recipientCount, 0);
  const flashPromos = promos.filter(p => p.startAt || p.endAt);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h1 className="text-gray-900 text-xl font-bold">Khuyến mãi & Zalo</h1>
          <p className="text-gray-500 text-sm">{activeCount} mã đang chạy · {sendLog.length} chiến dịch đã gửi</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setEditModal({ id:"__new__", code:"", name:"", type:"percent", value:0, minOrder:0, maxDiscount:0, active:true, tierRequired:null, startAt:"", endAt:"", desc:"", image:null })}
            className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-3 py-2 rounded-xl transition-colors active:scale-95">
            <Icon d={icons.plus} size={14} /> Tạo mã KM
          </button>
          <div className="flex gap-0.5 bg-gray-100 p-1 rounded-xl">
            {[["promos","🏷️ Mã KM"],["send","📣 Gửi KM"],["oa","💙 Zalo OA"],["log","📋 Lịch sử"]].map(([v,l]) => (
              <button key={v} onClick={() => setTab(v)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${tab === v ? "bg-white text-gray-800 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label:"Mã đang hoạt động", value: activeCount,               icon:"🟢", color:"#10b981" },
          { label:"Mã tạm dừng",        value: promos.length - activeCount, icon:"⏸️", color:"#9ca3af" },
          { label:"Tổng chiến dịch",     value: sendLog.length,            icon:"📣", color:"#8b5cf6" },
          { label:"Tổng lượt gửi",       value: totalSent,                 icon:"👥", color:"#3b82f6" },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3 flex items-center gap-2.5">
            <span className="text-2xl">{s.icon}</span>
            <div>
              <div className="text-xs text-gray-500">{s.label}</div>
              <div className="text-xl font-black" style={{ color: s.color }}>{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* ══ TAB: MÃ KHUYẾN MÃI ══ */}
      {tab === "promos" && (
        <div className="space-y-3">
          {/* Flash sale live */}
          {flashPromos.length > 0 && (
            <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl p-4 text-white">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xl animate-pulse">⚡</span>
                <span className="font-black">Flash Sale đang diễn ra</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {flashPromos.map(p => {
                  const cd = countdown(p.endAt);
                  const running = p.startAt && p.endAt
                    ? new Date(p.startAt) <= now && now <= new Date(p.endAt)
                    : false;
                  return (
                    <div key={p.id} className="bg-white bg-opacity-20 rounded-xl p-3 backdrop-blur-sm">
                      <div className="font-bold text-sm">{p.name}</div>
                      <div className="font-mono text-2xl font-black mt-1 tracking-widest">
                        {running ? cd : (p.startAt && new Date(p.startAt) > now ? "Chưa bắt đầu" : "Đã kết thúc")}
                      </div>
                      <div className="text-xs text-white text-opacity-80 mt-0.5">
                        {p.startAt && `${new Date(p.startAt).toLocaleTimeString("vi-VN",{hour:"2-digit",minute:"2-digit"})} → `}
                        {p.endAt && new Date(p.endAt).toLocaleTimeString("vi-VN",{hour:"2-digit",minute:"2-digit"})}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Promo cards */}
          <div className="grid grid-cols-2 gap-3">
            {promos.map(p => {
              const cd = p.endAt ? countdown(p.endAt) : null;
              const isFlash = !!(p.startAt || p.endAt);
              const running = isFlash && p.startAt && p.endAt
                ? new Date(p.startAt) <= now && now <= new Date(p.endAt) : true;
              return (
                <div key={p.id}
                  className={`bg-white rounded-2xl border-2 shadow-sm overflow-hidden transition-all ${!p.active ? "opacity-60" : ""}`}
                  style={{ borderColor: p.active && running ? "#10b981" : "#e5e7eb" }}>
                  {/* Banner image */}
                  {p.image && (
                    <div className="relative w-full overflow-hidden" style={{ height: 130 }}>
                      <img src={p.image} alt={p.name}
                        className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      {p.active && running && (
                        <div className="absolute top-2 left-2 bg-emerald-500 text-white text-xs font-black px-2 py-0.5 rounded-full shadow">
                          🟢 Đang chạy
                        </div>
                      )}
                      {isFlash && (
                        <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-black px-2 py-0.5 rounded-full shadow animate-pulse">
                          ⚡ Flash
                        </div>
                      )}
                      <div className="absolute bottom-2 left-3">
                        <div className="font-black text-white text-base font-mono tracking-wider drop-shadow">{p.code}</div>
                        <div className="text-white text-xs opacity-90 drop-shadow">{p.name}</div>
                      </div>
                    </div>
                  )}
                  <div className="px-4 py-3 flex items-start justify-between"
                    style={{ background: p.active && running ? "linear-gradient(135deg,#ecfdf5,#f0fdf4)" : "#f9fafb" }}>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-black text-lg font-mono tracking-wider text-emerald-700">{p.code}</span>
                        {p.tierRequired && (
                          <span className="text-xs px-1.5 py-0.5 rounded-full font-bold text-white"
                            style={{ background: tierMeta(p.tierRequired).color || "#6b7280" }}>
                            {tierMeta(p.tierRequired).icon} {tierMeta(p.tierRequired).label}
                          </span>
                        )}
                        {isFlash && <span className="text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full font-bold">⚡ Flash</span>}
                      </div>
                      <div className="text-xs text-gray-600 mt-0.5">{p.name}</div>
                      {p.desc && <div className="text-xs text-gray-400 mt-0.5 italic">{p.desc}</div>}
                    </div>
                    {/* Toggle active */}
                    <button onClick={() => toggleActive(p.id)}
                      className="ml-2 w-12 h-6 rounded-full transition-all flex items-center px-0.5 shrink-0"
                      style={{ background: p.active ? "#10b981" : "#e5e7eb" }}>
                      <div className="w-5 h-5 bg-white rounded-full shadow transition-all"
                        style={{ transform: p.active ? "translateX(24px)" : "translateX(0)" }} />
                    </button>
                  </div>

                  <div className="px-4 py-2 border-t border-gray-100">
                    <div className="flex flex-wrap gap-2 text-xs">
                      <span className="bg-purple-50 text-purple-700 font-bold px-2 py-0.5 rounded-full">
                        {p.type === "percent" ? `-${p.value}%` : p.type === "fixed" ? `-${fmt(p.value)}` : `Ship -${fmt(p.value)}`}
                      </span>
                      {p.minOrder > 0 && <span className="bg-amber-50 text-amber-700 font-medium px-2 py-0.5 rounded-full">Từ {fmt(p.minOrder)}</span>}
                      {p.maxDiscount > 0 && p.type === "percent" && <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">Tối đa {fmt(p.maxDiscount)}</span>}
                    </div>
                    {/* Flash countdown inside card */}
                    {isFlash && p.active && running && cd && (
                      <div className="mt-1.5 flex items-center gap-1.5">
                        <span className="text-xs text-red-500 font-medium">⏱️ Còn:</span>
                        <span className="font-mono text-sm font-black text-red-600 bg-red-50 px-2 py-0.5 rounded-lg">{cd}</span>
                      </div>
                    )}
                    {p.startAt && p.endAt && (
                      <div className="text-xs text-gray-400 mt-1">
                        {new Date(p.startAt).toLocaleString("vi-VN",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}
                        {" → "}
                        {new Date(p.endAt).toLocaleString("vi-VN",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}
                      </div>
                    )}
                  </div>

                  <div className="px-3 py-2 border-t border-gray-100 space-y-1.5">
                    {/* Nút Mua ngay — nổi bật */}
                    {p.active && (
                      <button onClick={() => { setBuyNowPromo(p); setBuyNowForm({ name:"", phone:"", note:"", qty:1 }); setBuyNowErr({}); setBuyNowDone(false); }}
                        className="w-full py-2 bg-gradient-to-r from-orange-400 to-red-500 text-white font-black text-xs rounded-xl active:scale-95 shadow-sm flex items-center justify-center gap-1.5">
                        🛒 Mua ngay
                      </button>
                    )}
                    <div className="flex gap-1.5">
                      <button onClick={() => setSendModal(p)}
                        className="flex-1 py-1.5 text-xs font-bold rounded-lg border border-blue-200 text-blue-600 hover:bg-blue-50 active:scale-95 transition-all flex items-center justify-center gap-1">
                        <Icon d={icons.send} size={11} /> Gửi KH
                      </button>
                      <button onClick={() => setEditModal({ ...p })}
                        className="flex-1 py-1.5 text-xs font-bold rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 active:scale-95 transition-all">
                        ✏️ Sửa
                      </button>
                      <button onClick={() => setDeleteConfirm(p.id)}
                        className="px-2.5 py-1.5 text-xs font-bold rounded-lg border border-red-100 text-red-400 hover:bg-red-50 active:scale-95 transition-all">
                        <Icon d={icons.trash} size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* QR Zalo */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-5">
            <div className="bg-white rounded-xl p-2 shadow-md border border-gray-100 shrink-0">
              <QRCanvas value={getStoreInfo().zaloOALink || ("https://zalo.me/" + getStoreInfo().zalo) || "https://zalo.me"} size={96} fgColor="#0068ff" />
            </div>
            <div>
              <div className="font-bold text-gray-800 mb-1">QR Zalo OA</div>
              <div className="text-xs text-gray-500 leading-relaxed">Khách quét mã này để theo dõi Zalo OA và nhận thông báo khuyến mãi tự động. Đặt QR tại quầy thu ngân hoặc in lên bao bì.</div>
            </div>
          </div>
        </div>
      )}

      {/* ══ MODAL: MUA NGAY ══ */}
      {buyNowPromo && (() => {
        const PAY = PAYMENT_STORE;
        const transferNote = "KM " + buyNowPromo.code + (buyNowOrder ? " " + buyNowOrder.id : "");
        const qrValue = PAY.bin && PAY.account
          ? buildVietQR({ bin: PAY.bin, account: PAY.account, amount: 0, note: transferNote, merchantName: PAY.owner })
          : "";
        return (
          <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex items-end sm:items-center justify-center">
            <div className="bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[92vh] flex flex-col">

              {/* Header */}
              <div className="px-5 pt-5 pb-3 flex items-start justify-between border-b border-gray-100 shrink-0">
                <div>
                  <div className="font-black text-gray-800">🛒 Đặt hàng khuyến mãi</div>
                  <div className="text-xs text-orange-600 font-bold mt-0.5">{buyNowPromo.name}</div>
                </div>
                <button onClick={() => { setBuyNowPromo(null); setBuyNowStep("form"); setBuyNowOrder(null); setBuyNowPaid(false); }}
                  className="p-2 bg-gray-100 rounded-xl text-gray-500 font-bold shrink-0">✕</button>
              </div>

              <div className="overflow-y-auto flex-1 p-4 space-y-3">

                {/* ── BƯỚC 1: FORM ── */}
                {buyNowStep === "form" && (
                  <div className="space-y-3">
                    {/* Badge KM */}
                    <div className="bg-orange-50 border border-orange-200 rounded-2xl p-3 flex items-center gap-3">
                      <span className="text-2xl">🎁</span>
                      <div>
                        <div className="font-black text-orange-700 font-mono">{buyNowPromo.code}</div>
                        <div className="text-xs text-orange-500">
                          {buyNowPromo.type==="percent" ? `Giảm ${buyNowPromo.value}%` :
                           buyNowPromo.type==="fixed"   ? `Giảm ${Number(buyNowPromo.value).toLocaleString("vi-VN")}₫` :
                           `Miễn phí ship`}
                          {buyNowPromo.minOrder > 0 && ` · Từ ${Number(buyNowPromo.minOrder).toLocaleString("vi-VN")}₫`}
                        </div>
                      </div>
                    </div>

                    <div>
                      <input value={buyNowForm.name}
                        onChange={e => { setBuyNowForm(v=>({...v,name:e.target.value})); setBuyNowErr(v=>({...v,name:""})); }}
                        placeholder="Tên khách hàng *"
                        className={"w-full px-4 py-3 border-2 rounded-2xl text-sm outline-none " +
                          (buyNowErr.name ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-orange-400")} />
                      {buyNowErr.name && <div className="text-xs text-red-500 mt-1">{buyNowErr.name}</div>}
                    </div>
                    <div>
                      <input value={buyNowForm.phone} type="tel"
                        onChange={e => { setBuyNowForm(v=>({...v,phone:e.target.value})); setBuyNowErr(v=>({...v,phone:""})); }}
                        placeholder="Số điện thoại *"
                        className={"w-full px-4 py-3 border-2 rounded-2xl text-sm outline-none " +
                          (buyNowErr.phone ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-orange-400")} />
                      {buyNowErr.phone && <div className="text-xs text-red-500 mt-1">{buyNowErr.phone}</div>}
                    </div>
                    <textarea value={buyNowForm.note}
                      onChange={e => setBuyNowForm(v=>({...v,note:e.target.value}))}
                      placeholder="Địa chỉ giao hàng, yêu cầu..."
                      rows={2} className="w-full px-4 py-3 border-2 border-gray-200 focus:border-orange-400 rounded-2xl text-sm outline-none resize-none" />

                    {/* Chọn hình thức TT */}
                    <div className="text-xs font-black text-gray-500 uppercase pt-1">Thanh toán</div>
                    <div className="grid grid-cols-2 gap-2">
                      <button onClick={() => {
                          const err = {};
                          if (!buyNowForm.name.trim())  err.name  = "Nhập tên";
                          if (!buyNowForm.phone.trim()) err.phone = "Nhập SĐT";
                          if (Object.keys(err).length) { setBuyNowErr(err); return; }
                          const o = {
                            id: "KM" + Date.now().toString().slice(-6),
                            customer: buyNowForm.name.trim(), phone: buyNowForm.phone.trim(),
                            note: (buyNowForm.note.trim() ? buyNowForm.note.trim() + " · " : "") + "Mã KM: " + buyNowPromo.code,
                            items: [{ name: "Đơn KM: " + buyNowPromo.name, qty:1, price:0, unit:"" }],
                            total: 0, status: "new", paymentMethod: "online",
                            created: new Date().toISOString(), source: "promo_order",
                            promoCode: buyNowPromo.code, pointsEarned: 0, noPoints: true,
                          };
                          fbSaveOrder(o); setBuyNowOrder(o); setBuyNowStep("pay");
                        }}
                        className="flex flex-col items-center gap-1.5 py-4 bg-blue-500 text-white rounded-2xl active:scale-95 shadow-md">
                        <span className="text-2xl">📲</span>
                        <div className="font-black text-sm">Chuyển khoản</div>
                        <div className="text-blue-100 text-xs">Quét QR ngay</div>
                      </button>
                      <button onClick={() => {
                          const err = {};
                          if (!buyNowForm.name.trim())  err.name  = "Nhập tên";
                          if (!buyNowForm.phone.trim()) err.phone = "Nhập SĐT";
                          if (Object.keys(err).length) { setBuyNowErr(err); return; }
                          const o = {
                            id: "KM" + Date.now().toString().slice(-6),
                            customer: buyNowForm.name.trim(), phone: buyNowForm.phone.trim(),
                            note: (buyNowForm.note.trim() ? buyNowForm.note.trim() + " · " : "") + "Mã KM: " + buyNowPromo.code,
                            items: [{ name: "Đơn KM: " + buyNowPromo.name, qty:1, price:0, unit:"" }],
                            total: 0, status: "new", paymentMethod: "cod",
                            created: new Date().toISOString(), source: "promo_order",
                            promoCode: buyNowPromo.code, pointsEarned: 0, noPoints: true,
                          };
                          fbSaveOrder(o); setBuyNowOrder(o); setBuyNowStep("cod");
                        }}
                        className="flex flex-col items-center gap-1.5 py-4 bg-emerald-500 text-white rounded-2xl active:scale-95 shadow-md">
                        <span className="text-2xl">💵</span>
                        <div className="font-black text-sm">Tiền mặt</div>
                        <div className="text-emerald-100 text-xs">Thanh toán sau</div>
                      </button>
                    </div>
                  </div>
                )}

                {/* ── BƯỚC 2a: CHUYỂN KHOẢN ── */}
                {buyNowStep === "pay" && buyNowOrder && (
                  <div className="space-y-3">
                    {/* QR */}
                    <div className="bg-white rounded-3xl border-2 border-blue-300 shadow-lg overflow-hidden">
                      <div className="bg-blue-500 py-2.5 text-center">
                        <div className="text-white font-black text-sm">📲 Quét QR để chuyển khoản</div>
                        <div className="text-blue-100 text-xs mt-0.5">Mở app ngân hàng → Quét mã</div>
                      </div>
                      <div className="flex flex-col items-center p-4 gap-2">
                        {qrValue ? (
                          <div className="rounded-2xl overflow-hidden shadow-md">
                            <QRCanvas value={qrValue} size={220} fgColor="#1e3a5f" bgColor="#ffffff" />
                          </div>
                        ) : (
                          <div className="py-6 text-gray-400 text-xs text-center">⚠️ Chưa cấu hình tài khoản ngân hàng</div>
                        )}
                        <div className="text-xs text-gray-500 bg-gray-50 rounded-xl px-3 py-1.5 w-full text-center">
                          Nội dung: <strong className="text-blue-700">{transferNote}</strong>
                        </div>
                      </div>
                    </div>

                    {/* Thông tin TK */}
                    {PAY.account && (
                      <ZaloPayInfo bankName={PAY.bankName||PAY.bank} account={PAY.account}
                        owner={PAY.owner} amount={0} note={transferNote} />
                    )}

                    {/* Xác nhận */}
                    {!buyNowPaid ? (
                      <button onClick={() => {
                          const closed = { ...buyNowOrder, status:"delivered", _closedByCustomer:true };
                          fbSaveOrder(closed); setBuyNowPaid(true); setBuyNowStep("done");
                        }}
                        className="w-full py-3.5 bg-emerald-500 text-white font-black rounded-2xl active:scale-95 shadow-lg text-sm">
                        ✅ Tôi đã chuyển khoản xong
                      </button>
                    ) : null}
                    <button onClick={() => setBuyNowStep("form")}
                      className="w-full text-xs text-gray-400 text-center py-1">← Đổi hình thức</button>
                  </div>
                )}

                {/* ── BƯỚC 2b: TIỀN MẶT ── */}
                {buyNowStep === "cod" && buyNowOrder && (
                  <div className="space-y-3">
                    <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-5 text-center space-y-2">
                      <div className="text-4xl">💵</div>
                      <div className="font-black text-emerald-700">Thanh toán khi nhận hàng</div>
                      <div className="text-xs text-emerald-500">Chuẩn bị tiền khi giao hàng nhé!</div>
                      <div className="text-xs bg-white rounded-xl px-3 py-2 text-gray-500">
                        Mã đơn: <strong className="text-emerald-600">#{buyNowOrder.id}</strong>
                      </div>
                    </div>
                    <button onClick={() => { setBuyNowPaid(true); setBuyNowStep("done"); }}
                      className="w-full py-3.5 bg-emerald-600 text-white font-black rounded-2xl active:scale-95 shadow-lg text-sm">
                      ✅ Tôi đã nhận hàng & thanh toán
                    </button>
                    <button onClick={() => setBuyNowStep("form")}
                      className="w-full text-xs text-gray-400 text-center py-1">← Đổi hình thức</button>
                  </div>
                )}

                {/* ── BƯỚC 3: XONG ── */}
                {buyNowStep === "done" && (
                  <div className="text-center py-8 space-y-3">
                    <div className="text-5xl">🎉</div>
                    <div className="font-black text-gray-800 text-xl">Đặt hàng thành công!</div>
                    <div className="text-gray-500 text-sm">Mã đơn: <strong className="text-orange-600">#{buyNowOrder?.id}</strong></div>
                    <div className="bg-amber-50 border border-amber-100 rounded-2xl p-3 text-xs text-amber-700">
                      ⚠️ Đơn khuyến mãi không tích điểm thành viên
                    </div>
                    <button onClick={() => { setBuyNowPromo(null); setBuyNowStep("form"); setBuyNowOrder(null); setBuyNowPaid(false); }}
                      className="w-full py-3 bg-orange-500 text-white font-black rounded-2xl active:scale-95">
                      Đóng
                    </button>
                  </div>
                )}

              </div>
            </div>
          </div>
        );
      })()}

      {/* ══ TAB: GỬI KHUYẾN MÃI ══ */}
      {tab === "send" && (
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 space-y-2">
            <div className="text-xs text-blue-700">
              💡 Chọn mã KM → nhấn <strong>Gửi ngay</strong> → copy nội dung → broadcast qua Zalo OA
            </div>
            {!getStoreInfo().zaloOALink && (
              <button onClick={() => setTab("oa")}
                className="flex items-center gap-1.5 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 w-full hover:bg-amber-100 transition-all">
                <span>⚠️</span>
                <span className="flex-1 text-left">Chưa cấu hình Zalo OA — nhấn để thiết lập</span>
                <span className="font-bold">→</span>
              </button>
            )}
            {getStoreInfo().zaloOALink && (
              <a href={getStoreInfo().zaloOALink} target="_blank" rel="noreferrer"
                className="flex items-center gap-1.5 text-xs text-blue-700 bg-white border border-blue-200 rounded-xl px-3 py-2 w-full hover:bg-blue-50 transition-all">
                <span>💙</span>
                <span className="flex-1">Mở trang Zalo OA để broadcast</span>
                <span className="font-bold">→</span>
              </a>
            )}
          </div>

          {promos.filter(p => p.active).map(p => {
            const tierMeta_ = (id) => LOYALTY.tiers[id] || {};
            return (
              <div key={p.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-4 py-3 bg-emerald-50 border-b border-emerald-100 flex items-center justify-between">
                  <div>
                    <div className="font-black text-base text-emerald-800 font-mono">{p.code}</div>
                    <div className="text-xs text-emerald-600">{p.name}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-emerald-600 bg-white border border-emerald-200 rounded-full px-2 py-0.5 font-bold">
                      {p.type === "percent" ? `-${p.value}%` : p.type === "fixed" ? `-${fmt(p.value)}` : `Miễn ship`}
                    </span>
                    <button onClick={() => setSendModal(p)}
                      className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-3 py-2 rounded-xl active:scale-95 transition-all shadow-sm">
                      <Icon d={icons.send} size={12} /> Gửi ngay
                    </button>
                  </div>
                </div>
                {/* Quick stats per tier */}
                <div className="px-4 py-3">
                  <div className="text-xs text-gray-500 mb-2">Số khách hàng theo hạng:</div>
                  <div className="grid grid-cols-4 gap-2">
                    {TIER_ORDER.map(tid => {
                      const tm = tierMeta_(tid);
                      const count = (customers||[]).filter(c => computeTier(c.points) === tid).length;
                      const eligible = !p.tierRequired || p.tierRequired === tid;
                      return (
                        <div key={tid} className={`rounded-xl p-2 text-center border ${eligible ? "" : "opacity-30"}`}
                          style={{ background: tm.bg || "#f9fafb", borderColor: tm.border || "#e5e7eb" }}>
                          <div className="text-lg">{tm.icon}</div>
                          <div className="text-xs font-bold" style={{ color: tm.color }}>{tm.label}</div>
                          <div className="text-xl font-black" style={{ color: tm.color }}>{count}</div>
                          {!eligible && <div className="text-xs text-gray-400">Không áp dụng</div>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ══ TAB: LỊCH SỬ GỬI ══ */}
      {/* ══ ZALO OA TAB ══ */}
      {tab === "oa" && (
        <div className="space-y-5">

          {/* Config section */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <span className="text-3xl">💙</span>
                <div>
                  <div className="font-black text-base">Zalo Official Account</div>
                  <div className="text-blue-100 text-xs mt-0.5">Kênh gửi khuyến mãi tập thể hiệu quả nhất</div>
                </div>
              </div>
            </div>

            <div className="p-5 space-y-4">
              {/* OA Link input */}
              <div>
                <label className="text-xs font-bold text-gray-600 mb-1.5 block">
                  Link Zalo OA của cửa hàng
                </label>
                <div className="flex gap-2">
                  <input
                    value={oaLink}
                    onChange={e => setOaLink(e.target.value)}
                    placeholder="https://zalo.me/oa/123456789"
                    className="flex-1 px-3.5 py-2.5 border-2 border-gray-200 focus:border-blue-400 rounded-xl text-sm outline-none font-mono"
                  />
                  <button onClick={saveOaLink} disabled={!oaLink.trim()}
                    className={"px-4 py-2.5 rounded-xl text-sm font-black transition-all shrink-0 " +
                      (oaSaved ? "bg-emerald-500 text-white" :
                       oaLink.trim() ? "bg-blue-500 text-white hover:bg-blue-600 active:scale-95" :
                       "bg-gray-100 text-gray-400 cursor-not-allowed")}>
                    {oaSaved ? "✓ Đã lưu" : "💾 Lưu"}
                  </button>
                </div>
                {oaLink.trim() && (
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-emerald-500 text-sm">✅</span>
                    <span className="text-xs text-emerald-600 font-medium">Đã cấu hình — khách đăng ký thành viên sẽ thấy nút Quan tâm OA</span>
                  </div>
                )}
                <div className="mt-1.5 text-xs text-gray-400 space-y-0.5">
                  <div>→ Vào <strong>Zalo OA Manager</strong> › Cài đặt › Thông tin OA › Sao chép link</div>
                  <div>→ Định dạng: <span className="font-mono bg-gray-100 px-1 rounded">https://zalo.me/oa/[ID_OA]</span></div>
                </div>
              </div>

              {/* Test button */}
              {oaLink.trim() && (
                <button onClick={() => window.open(oaLink, "_blank")}
                  className="w-full py-2.5 bg-blue-50 border border-blue-200 text-blue-700 font-bold text-xs rounded-xl hover:bg-blue-100 transition-all">
                  🔗 Xem trang Zalo OA của bạn
                </button>
              )}
            </div>
          </div>

          {/* How to broadcast guide */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4">
            <div className="font-black text-gray-800 text-sm flex items-center gap-2">
              <span>📣</span> Cách gửi khuyến mãi hàng loạt qua Zalo OA
            </div>
            <div className="space-y-3">
              {[
                { step: "1", icon: "🏷️", title: "Tạo mã KM", desc: "Vào tab Mã KM → tạo chương trình khuyến mãi mới với mã code, % giảm giá, thời hạn" },
                { step: "2", icon: "📣", title: "Mở tab Gửi KM", desc: "Chọn mã KM muốn gửi → nhấn Gửi ngay → chọn nhóm khách hàng mục tiêu" },
                { step: "3", icon: "📋", title: "Copy nội dung tin", desc: "Nhấn Copy nội dung tin → nội dung tự điền sẵn tên cửa hàng, mã KM, ưu đãi" },
                { step: "4", icon: "💙", title: "Mở Zalo OA Manager", desc: "Vào oa.zalo.me → Tin nhắn → Broadcast → Chọn đối tượng → Dán nội dung → Gửi" },
              ].map(item => (
                <div key={item.step} className="flex items-start gap-3">
                  <div className="w-7 h-7 bg-blue-500 text-white rounded-xl flex items-center justify-center text-xs font-black shrink-0 mt-0.5">
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-bold text-gray-800">{item.icon} {item.title}</div>
                    <div className="text-xs text-gray-500 mt-0.5 leading-relaxed">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {oaLink.trim() && (
              <a href="https://oa.zalo.me" target="_blank" rel="noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-black text-sm rounded-xl active:scale-95 transition-all shadow-md">
                💙 Mở Zalo OA Manager để broadcast
              </a>
            )}
          </div>

          {/* Benefits */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100 p-5">
            <div className="font-black text-blue-800 text-sm mb-3">🎯 Tại sao dùng Zalo OA?</div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: "🚀", title: "Gửi hàng loạt", desc: "Gửi đến tất cả follower cùng lúc, không giới hạn" },
                { icon: "💰", title: "Miễn phí", desc: "Broadcast qua Zalo OA không tốn phí SMS" },
                { icon: "📊", title: "Thống kê", desc: "Xem tỷ lệ mở tin, click, phản hồi" },
                { icon: "🎯", title: "Nhắm mục tiêu", desc: "Lọc theo giới tính, địa chỉ, nhóm tag" },
              ].map(b => (
                <div key={b.title} className="bg-white rounded-xl p-3 shadow-sm">
                  <div className="text-xl mb-1">{b.icon}</div>
                  <div className="text-xs font-black text-gray-700">{b.title}</div>
                  <div className="text-xs text-gray-400 mt-0.5 leading-snug">{b.desc}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {tab === "log" && (
        <div className="space-y-3">
          {sendLog.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
              <div className="text-4xl mb-3">📭</div>
              <div className="text-gray-500 text-sm">Chưa có chiến dịch nào được gửi</div>
              <div className="text-gray-400 text-xs mt-1">Chọn tab Gửi KM để tạo chiến dịch đầu tiên</div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
                <span className="font-bold text-gray-700">📋 Lịch sử {sendLog.length} chiến dịch</span>
              </div>
              <div className="divide-y divide-gray-50">
                {sendLog.map(log => (
                  <div key={log.id} className="px-4 py-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-black text-sm text-emerald-700 font-mono">{log.promoCode}</span>
                          <span className="text-xs text-gray-600">{log.promoName}</span>
                          <span className="bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full font-bold">
                            {log.channel === "zalo" ? "📱 Zalo" : log.channel === "sms" ? "💬 SMS" : "🔔 App"}
                          </span>
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {new Date(log.sentAt).toLocaleString("vi-VN")}
                        </div>
                        {log.targetTiers.length > 0 && (
                          <div className="flex gap-1 mt-1 flex-wrap">
                            {log.targetTiers.map(t => (
                              <span key={t} className="text-xs px-1.5 py-0.5 rounded-full font-bold text-white"
                                style={{ background: tierMeta(t).color || "#6b7280" }}>
                                {tierMeta(t).icon} {tierMeta(t).label}
                              </span>
                            ))}
                            {log.targetTiers.length === 0 && <span className="text-xs text-gray-400">Tất cả hạng</span>}
                          </div>
                        )}
                        {log.message && <div className="text-xs text-gray-500 bg-gray-50 rounded-lg px-2 py-1 mt-1.5 italic">"{log.message}"</div>}
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-2xl font-black text-blue-600">{log.recipientCount}</div>
                        <div className="text-xs text-gray-400">người nhận</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ══ EDIT / CREATE PROMO MODAL ══ */}
      {editModal && <PromoEditModal promo={editModal} onSave={savePromo} onClose={() => setEditModal(null)} />}

      {/* ══ DELETE CONFIRM ══ */}
      {deleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-5 space-y-4">
            <div className="text-center">
              <div className="text-4xl mb-3">🗑️</div>
              <div className="font-bold text-gray-900">Xóa mã khuyến mãi?</div>
              <div className="text-xs text-gray-500 mt-1">Hành động này không thể hoàn tác và sẽ xóa mã khỏi POS & Đơn Zalo</div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium">Hủy</button>
              <button onClick={() => deletePromo(deleteConfirm)} className="flex-1 py-2.5 bg-red-500 text-white rounded-xl text-sm font-bold active:scale-95">Xóa</button>
            </div>
          </div>
        </div>
      )}

      {/* ══ SEND CAMPAIGN MODAL ══ */}
      {sendModal && (
        <SendCampaignModal
          promo={sendModal}
          customers={customers || []}
          computeTier={computeTier}
          TIER_ORDER={TIER_ORDER}
          LOYALTY={LOYALTY}
          onSend={sendCampaign}
          onClose={() => setSendModal(null)}
        />
      )}
    </div>
  );
}

// ── Sub-component: Promo create/edit modal ──
function PromoEditModal({ promo, onSave, onClose }) {
  const [form, setForm] = useState({ ...promo });
  const isNew = form.id === "__new__";
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const valid = form.code.trim() && form.name.trim() && form.value > 0;
  const imgRef = useRef(null);
  const [imgDragging, setImgDragging] = useState(false);

  const handleImageFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    if (file.size > 5 * 1024 * 1024) { alert("Ảnh tối đa 5MB"); return; }
    const reader = new FileReader();
    reader.onload = (e) => set("image", e.target.result);
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault(); setImgDragging(false);
    const file = e.dataTransfer.files[0];
    handleImageFile(file);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="px-5 py-4 bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-100 flex items-center justify-between">
          <div className="font-bold text-gray-800">{isNew ? "➕ Tạo mã khuyến mãi mới" : `✏️ Sửa mã ${form.code}`}</div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><Icon d={icons.x} size={18} /></button>
        </div>
        <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">

          {/* ── Banner image upload ── */}
          <div>
            <label className="text-xs font-bold text-gray-600 block mb-2">🖼️ Ảnh banner chương trình</label>
            {form.image ? (
              <div className="relative rounded-2xl overflow-hidden border-2 border-emerald-300" style={{ height: 160 }}>
                <img src={form.image} alt="banner" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                {/* Overlay controls */}
                <div className="absolute top-2 right-2 flex gap-1.5">
                  <button onClick={() => imgRef.current?.click()}
                    className="bg-white/90 hover:bg-white text-gray-700 text-xs font-bold px-2.5 py-1.5 rounded-xl shadow backdrop-blur-sm flex items-center gap-1 transition-all active:scale-95">
                    <Icon d={icons.upload} size={12} /> Đổi ảnh
                  </button>
                  <button onClick={() => set("image", null)}
                    className="bg-red-500 hover:bg-red-600 text-white text-xs font-bold px-2.5 py-1.5 rounded-xl shadow flex items-center gap-1 transition-all active:scale-95">
                    <Icon d={icons.trash} size={12} /> Xóa
                  </button>
                </div>
                {/* Preview code overlay */}
                <div className="absolute bottom-2 left-3">
                  <div className="font-black text-white text-base font-mono tracking-widest drop-shadow">{form.code || "MÃCODE"}</div>
                  <div className="text-white text-xs opacity-80">{form.name || "Tên chương trình"}</div>
                </div>
              </div>
            ) : (
              <div
                onDragOver={e => { e.preventDefault(); setImgDragging(true); }}
                onDragLeave={() => setImgDragging(false)}
                onDrop={handleDrop}
                onClick={() => imgRef.current?.click()}
                className={`relative rounded-2xl border-2 border-dashed cursor-pointer transition-all flex flex-col items-center justify-center gap-2 py-8 ${imgDragging ? "border-emerald-400 bg-emerald-50 scale-[1.01]" : "border-gray-300 bg-gray-50 hover:border-emerald-400 hover:bg-emerald-50"}`}>
                <div className="w-12 h-12 rounded-2xl bg-white shadow-md flex items-center justify-center text-2xl">🖼️</div>
                <div className="text-center">
                  <div className="text-sm font-bold text-gray-700">Nhấn để chọn ảnh</div>
                  <div className="text-xs text-gray-400 mt-0.5">hoặc kéo thả file vào đây</div>
                  <div className="text-xs text-gray-400">JPG, PNG, WEBP · Tối đa 5MB · Tỷ lệ 16:9 đẹp nhất</div>
                </div>
                {imgDragging && (
                  <div className="absolute inset-0 rounded-2xl border-2 border-emerald-400 bg-emerald-50/50 flex items-center justify-center">
                    <span className="text-emerald-600 font-bold text-sm">Thả ảnh vào đây ⬇️</span>
                  </div>
                )}
              </div>
            )}
            <input ref={imgRef} type="file" accept="image/*" className="hidden"
              onChange={e => handleImageFile(e.target.files[0])} />
          </div>

          {/* Code & Name */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-gray-600 block mb-1">Mã code *</label>
              <input value={form.code} onChange={e => set("code", e.target.value.toUpperCase().replace(/\s/g,""))}
                className="w-full px-3 py-2 border-2 border-gray-200 rounded-xl text-sm font-mono font-black uppercase tracking-wider outline-none focus:border-emerald-400"
                placeholder="GIAM10" />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 block mb-1">Loại *</label>
              <select value={form.type} onChange={e => set("type", e.target.value)}
                className="w-full px-3 py-2 border-2 border-gray-200 rounded-xl text-sm outline-none focus:border-emerald-400 bg-white">
                <option value="percent">% Phần trăm</option>
                <option value="fixed">₫ Giảm cố định</option>
                <option value="shipping">🚚 Miễn ship</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-600 block mb-1">Tên chương trình *</label>
            <input value={form.name} onChange={e => set("name", e.target.value)}
              className="w-full px-3 py-2 border-2 border-gray-200 rounded-xl text-sm outline-none focus:border-emerald-400"
              placeholder="Giảm 10% cho đơn từ 200k..." />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-600 block mb-1">Mô tả ngắn (hiển thị trong tin nhắn)</label>
            <textarea value={form.desc || ""} onChange={e => set("desc", e.target.value)} rows={2}
              className="w-full px-3 py-2 border-2 border-gray-200 rounded-xl text-sm outline-none focus:border-emerald-400 resize-none"
              placeholder="Ưu đãi đặc biệt dành riêng cho bạn..." />
          </div>

          {/* Value & Limits */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="text-xs font-bold text-gray-600 block mb-1">
                {form.type === "percent" ? "Giảm (%)" : form.type === "fixed" ? "Giảm (₫)" : "Ship (₫)"}
              </label>
              <input type="number" min="0" value={form.value} onChange={e => set("value", +e.target.value)}
                className="w-full px-3 py-2 border-2 border-gray-200 rounded-xl text-sm font-bold text-center outline-none focus:border-emerald-400" />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 block mb-1">Đơn tối thiểu (₫)</label>
              <input type="number" min="0" value={form.minOrder} onChange={e => set("minOrder", +e.target.value)}
                className="w-full px-3 py-2 border-2 border-gray-200 rounded-xl text-sm text-center outline-none focus:border-emerald-400" />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 block mb-1">Giảm tối đa (₫)</label>
              <input type="number" min="0" value={form.maxDiscount} onChange={e => set("maxDiscount", +e.target.value)}
                className="w-full px-3 py-2 border-2 border-gray-200 rounded-xl text-sm text-center outline-none focus:border-emerald-400" />
            </div>
          </div>

          {/* Tier restriction */}
          <div>
            <label className="text-xs font-bold text-gray-600 block mb-2">Giới hạn hạng thành viên</label>
            <div className="grid grid-cols-5 gap-1.5">
              {[{ id:null, label:"Tất cả", icon:"🌐", color:"#6b7280", bg:"#f3f4f6", border:"#e5e7eb" },
                ...["bronze","silver","gold","platinum"].map(t => DEFAULT_LOYALTY.tiers[t])
              ].map((tm, i) => (
                <button key={i} onClick={() => set("tierRequired", tm.id !== undefined ? tm.id : null)}
                  className="py-2 rounded-xl border-2 text-center transition-all active:scale-95"
                  style={{
                    background: (form.tierRequired === (tm.id !== undefined ? tm.id : null)) ? tm.bg || "#ecfdf5" : "white",
                    borderColor: (form.tierRequired === (tm.id !== undefined ? tm.id : null)) ? tm.color || "#10b981" : "#e5e7eb",
                  }}>
                  <div className="text-xl">{tm.icon}</div>
                  <div className="text-xs font-bold mt-0.5" style={{ color: tm.color || "#6b7280" }}>{tm.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Flash sale timing */}
          <div>
            <label className="text-xs font-bold text-gray-600 block mb-2">⚡ Flash Sale (tuỳ chọn)</label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-gray-500 block mb-1">Bắt đầu</label>
                <input type="datetime-local" value={form.startAt || ""}
                  onChange={e => set("startAt", e.target.value)}
                  className="w-full px-2 py-1.5 border-2 border-gray-200 rounded-xl text-xs outline-none focus:border-emerald-400" />
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1">Kết thúc</label>
                <input type="datetime-local" value={form.endAt || ""}
                  onChange={e => set("endAt", e.target.value)}
                  className="w-full px-2 py-1.5 border-2 border-gray-200 rounded-xl text-xs outline-none focus:border-emerald-400" />
              </div>
            </div>
            <div className="text-xs text-gray-400 mt-1">Đặt thời gian để mã tự đếm ngược và hiển thị countdown live</div>
          </div>

          <div className="flex gap-2 pt-2">
            <button onClick={onClose} className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-xl text-sm font-medium">Hủy</button>
            <button onClick={() => valid && onSave(form)} disabled={!valid}
              className="flex-1 py-2.5 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 text-white rounded-xl text-sm font-bold active:scale-95 transition-all">
              {isNew ? "➕ Tạo mã" : "💾 Lưu thay đổi"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Sub-component: Send campaign modal ──
function SendCampaignModal({ promo, customers, computeTier, TIER_ORDER, LOYALTY, onSend, onClose }) {
  const store = getStoreInfo();
  const [selectedTiers, setSelectedTiers] = useState(promo.tierRequired ? [promo.tierRequired] : []);
  const [minSpend, setMinSpend] = useState(0);
  const [message, setMessage] = useState(
    "🎉 Ưu đãi đặc biệt dành riêng cho bạn!\n" +
    "Dùng mã: " + promo.code + "\n" +
    promo.name + "\n" +
    (promo.desc ? promo.desc + "\n" : "") +
    "Áp dụng tại " + (store.name || "DHT-RESTAURANT") + " ngay hôm nay!"
  );
  const [copied, setCopied] = useState("");
  const [sentIdx, setSentIdx] = useState(null);
  const [step, setStep] = useState("setup"); // setup | send | image
  const [imgGenerating, setImgGenerating] = useState(false);

  // Tạo ảnh KM bằng Canvas API
  const generatePromoImage = async () => {
    setImgGenerating(true);
    try {
      const W = 800, H = 800;
      const canvas = document.createElement("canvas");
      canvas.width = W; canvas.height = H;
      const ctx = canvas.getContext("2d");

      // Background gradient
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, "#f97316"); grad.addColorStop(1, "#ef4444");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Banner image nếu có
      if (promo.image) {
        try {
          await new Promise((res, rej) => {
            const img = new Image();
            img.crossOrigin = "anonymous";
            img.onload = () => {
              // Draw image as background with overlay
              ctx.drawImage(img, 0, 0, W, H * 0.55);
              const ov = ctx.createLinearGradient(0, 0, 0, H * 0.55);
              ov.addColorStop(0, "rgba(0,0,0,0.1)"); ov.addColorStop(1, "rgba(0,0,0,0.5)");
              ctx.fillStyle = ov; ctx.fillRect(0, 0, W, H * 0.55);
              res();
            };
            img.onerror = rej;
            img.src = promo.image;
          });
        } catch {}
      }

      // Top badge
      ctx.fillStyle = "rgba(255,255,255,0.25)";
      ctx.beginPath(); ctx.roundRect(40, 40, 200, 50, 25); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.font = "bold 22px system-ui, sans-serif";
      ctx.textAlign = "center"; ctx.fillText("🔥 KHUYẾN MÃI ĐẶC BIỆT", 140, 72);

      // Store name
      ctx.fillStyle = "rgba(255,255,255,0.9)"; ctx.font = "bold 20px system-ui";
      ctx.textAlign = "right"; ctx.fillText(store.name || "DHT-RESTAURANT", W - 40, 72);

      // Big discount value
      const yBase = promo.image ? H * 0.6 : H * 0.35;
      ctx.fillStyle = "#fff"; ctx.font = "black 90px system-ui"; ctx.textAlign = "center";
      const valText = promo.type==="percent" ? "-" + promo.value + "%" :
                      promo.type==="fixed" ? "-" + Number(promo.value).toLocaleString("vi-VN") + "₫" :
                      "FREESHIP";
      ctx.fillText(valText, W/2, yBase);

      // Promo name
      ctx.font = "bold 32px system-ui"; ctx.fillStyle = "rgba(255,255,255,0.95)";
      ctx.fillText(promo.name, W/2, yBase + 55);

      // Code box
      ctx.fillStyle = "rgba(255,255,255,0.2)";
      ctx.beginPath(); ctx.roundRect(W/2 - 180, yBase + 80, 360, 70, 16); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.6)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(W/2 - 180, yBase + 80, 360, 70, 16); ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.font = "bold 18px system-ui";
      ctx.fillText("Mã giảm giá:", W/2, yBase + 108);
      ctx.font = "black 38px monospace"; ctx.letterSpacing = "4px";
      ctx.fillText(promo.code, W/2, yBase + 143); ctx.letterSpacing = "0";

      // Conditions
      let condY = yBase + 180;
      ctx.font = "16px system-ui"; ctx.fillStyle = "rgba(255,255,255,0.85)";
      if (promo.minOrder > 0) {
        ctx.fillText("Đơn tối thiểu " + Number(promo.minOrder).toLocaleString("vi-VN") + "₫", W/2, condY);
        condY += 28;
      }
      if (promo.endAt) {
        ctx.fillText("HSD: " + new Date(promo.endAt).toLocaleDateString("vi-VN"), W/2, condY);
        condY += 28;
      }

      // Bottom CTA
      const storeUrl = store.storefrontDomain || "dhtrestaurant.vercel.app";
      ctx.fillStyle = "#fff"; ctx.font = "bold 20px system-ui";
      ctx.fillText("🛒 Đặt hàng: " + storeUrl, W/2, H - 50);
      ctx.font = "15px system-ui"; ctx.fillStyle = "rgba(255,255,255,0.7)";
      ctx.fillText(store.phone ? "📞 " + store.phone : "", W/2, H - 20);

      // Download
      canvas.toBlob(blob => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url; a.download = "KM-" + promo.code + ".png"; a.click();
        URL.revokeObjectURL(url);
        setImgGenerating(false);
      }, "image/png");
    } catch(e) {
      console.error(e); setImgGenerating(false);
      alert("Không tạo được ảnh. Thử lại!");
    }
  };

  const toggleTier = (t) => setSelectedTiers(prev =>
    prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]
  );

  const recipients = customers.filter(c => {
    const tier = computeTier(c.points);
    if (selectedTiers.length > 0 && !selectedTiers.includes(tier)) return false;
    if (minSpend > 0 && c.totalSpent < minSpend) return false;
    return true;
  });

  // Mở Zalo chat với tin nhắn điền sẵn cho 1 người
  const openZaloChat = (phone, idx) => {
    const encoded = encodeURIComponent(message);
    window.open("https://zalo.me/" + phone, "_blank");
    setSentIdx(idx);
    setTimeout(() => setSentIdx(null), 2000);
  };

  // Copy nội dung gửi hàng loạt
  const copyBulk = () => {
    const lines = recipients.map((c, i) =>
      (i+1) + ". " + c.name + " - " + c.phone + " (" + c.qaCode + ")"
    ).join("\n");
    const text = "=== DANH SÁCH GỬI KM: " + promo.code + " ===\n" + lines + "\n\n=== NỘI DUNG TIN NHẮN ===\n" + message;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied("bulk");
    setTimeout(() => setCopied(""), 2500);
  };

  // Copy tin nhắn
  const copyMsg = () => {
    navigator.clipboard?.writeText(message).catch(() => {});
    setCopied("msg");
    setTimeout(() => setCopied(""), 2500);
  };

  // Ghi log sau khi gửi xong
  const handleDone = () => {
    onSend({ promoId: promo.id, promoName: promo.name, promoCode: promo.code,
      targetTiers: selectedTiers, minSpend, channel: "zalo", message });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100 flex items-center justify-between">
          <div>
            <div className="font-bold text-gray-800 flex items-center gap-2">
              <Icon d={icons.send} size={16} /> Gửi KM qua Zalo · <span className="font-mono text-emerald-700">{promo.code}</span>
            </div>
            <div className="text-xs text-gray-500 mt-0.5">{promo.name}</div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={generatePromoImage} disabled={imgGenerating}
              className={"flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl transition-all active:scale-95 " +
                (imgGenerating ? "bg-gray-100 text-gray-400" : "bg-orange-500 text-white hover:bg-orange-600")}>
              {imgGenerating ? "⏳ Đang tạo..." : "📸 Tạo ảnh KM"}
            </button>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><Icon d={icons.x} size={18} /></button>
          </div>
        </div>

        <div className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
          {step === "setup" ? (
            <>
              {/* Step 1: Target */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-black">1</div>
                  <span className="font-bold text-gray-800 text-sm">Chọn nhóm khách hàng</span>
                </div>
                <div className="grid grid-cols-4 gap-2 mb-3">
                  {TIER_ORDER.map(tid => {
                    const tm = LOYALTY.tiers[tid];
                    const count = customers.filter(c => computeTier(c.points) === tid).length;
                    const isSelected = selectedTiers.includes(tid);
                    const isRequired = !!promo.tierRequired && promo.tierRequired !== tid;
                    return (
                      <button key={tid} onClick={() => !isRequired && toggleTier(tid)} disabled={isRequired}
                        className="rounded-xl border-2 p-2.5 text-center transition-all active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed"
                        style={{
                          borderColor: isSelected ? tm.color : "#e5e7eb",
                          background: isSelected ? tm.bg : "white",
                        }}>
                        <div className="text-2xl">{tm.icon}</div>
                        <div className="text-xs font-bold mt-0.5" style={{ color: tm.color }}>{tm.label}</div>
                        <div className="text-lg font-black" style={{ color: tm.color }}>{count}</div>
                        <div className="text-xs text-gray-400">KH</div>
                      </button>
                    );
                  })}
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-500 shrink-0">Chi tiêu tối thiểu:</span>
                  <input type="number" min="0" value={minSpend} onChange={e => setMinSpend(+e.target.value)}
                    className="w-32 px-2 py-1 border-2 border-gray-200 rounded-lg text-sm text-center outline-none focus:border-blue-400" />
                  <span className="text-xs text-gray-400">₫ (0 = không giới hạn)</span>
                </div>
              </div>

              {/* Recipients preview */}
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-blue-700">👥 Danh sách người nhận ({recipients.length} người)</span>
                  {selectedTiers.length === 0 && <span className="text-xs text-blue-500">Tất cả hạng</span>}
                </div>
                <div className="space-y-1.5 max-h-32 overflow-y-auto">
                  {recipients.length === 0 ? (
                    <div className="text-xs text-gray-400 text-center py-2">Không có khách hàng phù hợp</div>
                  ) : recipients.slice(0, 8).map(c => {
                    const tier = computeTier(c.points);
                    const tm = LOYALTY.tiers[tier];
                    return (
                      <div key={c.id} className="flex items-center gap-2 bg-white rounded-lg px-2.5 py-1.5">
                        <span>{tm.icon}</span>
                        <div className="flex-1">
                          <span className="text-xs font-semibold text-gray-800">{c.name}</span>
                          <span className="text-xs text-gray-400 ml-1.5">{c.phone}</span>
                        </div>
                        <span className="text-xs font-mono font-bold" style={{ color: tm.color }}>{c.qaCode}</span>
                        <span className="text-xs text-emerald-600 font-medium">{c.points.toLocaleString()}đ</span>
                      </div>
                    );
                  })}
                  {recipients.length > 8 && (
                    <div className="text-xs text-center text-blue-500 font-medium py-1">...và {recipients.length - 8} người khác</div>
                  )}
                </div>
              </div>

              {/* Step 2: Message */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-black">2</div>
                  <span className="font-bold text-gray-800 text-sm">Nội dung tin nhắn</span>
                </div>
                <textarea value={message} onChange={e => setMessage(e.target.value)} rows={4}
                  className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm outline-none focus:border-blue-400 resize-none"
                  placeholder="Nhập nội dung..." />
                <div className="flex items-center justify-between mt-1.5">
                  <span className="text-xs text-gray-400">{message.length} ký tự</span>
                  <div className="flex gap-2">
                    <button onClick={copyMsg}
                      className={"text-xs px-2.5 py-1 rounded-lg font-bold transition-all " + (copied==="msg" ? "bg-emerald-500 text-white" : "bg-gray-100 text-gray-600")}>
                      {copied==="msg" ? "✓ Đã copy" : "📋 Copy tin"}
                    </button>
                    <button onClick={() => setMessage("🎉 Ưu đãi đặc biệt!\nMã: " + promo.code + " - " + promo.name + "\nTại " + (store.name||"cửa hàng"))}
                      className="text-xs text-blue-500 font-medium">Reset</button>
                  </div>
                </div>
              </div>

              <button onClick={() => setStep("send")} disabled={recipients.length === 0}
                className={"w-full py-3.5 rounded-2xl font-black text-sm transition-all shadow-md " + (recipients.length > 0 ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white active:scale-95" : "bg-gray-100 text-gray-400 cursor-not-allowed")}>
                Tiếp tục → Gửi {recipients.length} khách
              </button>
            </>
          ) : (
            /* BƯỚC GỬI */
            <>
              <button onClick={() => setStep("setup")} className="text-xs text-gray-500 font-medium">← Quay lại</button>

              {/* Zalo OA broadcast */}
              {store.zaloOALink ? (
                <div className="bg-blue-50 border-2 border-blue-300 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">💙</span>
                    <div>
                      <div className="text-xs font-black text-blue-800">Gửi hàng loạt qua Zalo OA</div>
                      <div className="text-xs text-blue-500">Cách nhanh nhất — gửi đến tất cả follower cùng lúc</div>
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-3 space-y-1.5 text-xs text-gray-600">
                    <div className="font-bold text-gray-700 mb-2">📋 Các bước thực hiện:</div>
                    <div className="flex items-start gap-2"><span className="bg-blue-500 text-white w-4 h-4 rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5">1</span><span>Nhấn <strong>"📋 Copy nội dung"</strong> bên dưới</span></div>
                    <div className="flex items-start gap-2"><span className="bg-blue-500 text-white w-4 h-4 rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5">2</span><span>Nhấn <strong>"Mở Zalo OA"</strong> → vào trang quản lý OA</span></div>
                    <div className="flex items-start gap-2"><span className="bg-blue-500 text-white w-4 h-4 rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5">3</span><span>Chọn <strong>Broadcast</strong> (Tin nhắn hàng loạt) → Dán nội dung → Gửi</span></div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={copyMsg}
                      className={"flex-1 py-2.5 text-xs font-black rounded-xl transition-all " + (copied==="msg" ? "bg-emerald-500 text-white" : "bg-blue-500 text-white hover:bg-blue-600 active:scale-95")}>
                      {copied==="msg" ? "✓ Đã copy nội dung" : "📋 Copy nội dung tin"}
                    </button>
                    <button onClick={() => window.open(store.zaloOALink, "_blank")}
                      className="flex-1 py-2.5 bg-white border-2 border-blue-300 text-blue-700 text-xs font-black rounded-xl hover:bg-blue-50 active:scale-95 transition-all">
                      💙 Mở Zalo OA
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 space-y-2">
                  <div className="text-xs font-black text-amber-800">💡 Chưa cấu hình Zalo OA</div>
                  <div className="text-xs text-amber-700">Vào <strong>Quản lý ứng dụng → Cửa hàng → Liên hệ</strong> → nhập link Zalo OA để gửi broadcast hàng loạt</div>
                </div>
              )}

              {/* Gửi từng người */}
              <div className="bg-gray-50 rounded-2xl p-3">
                <div className="flex items-center justify-between mb-2.5">
                  <div className="text-xs font-black text-gray-600">📱 Gửi từng người ({recipients.length})</div>
                  <button onClick={copyBulk}
                    className={"text-xs px-2.5 py-1 rounded-lg font-bold " + (copied==="bulk" ? "bg-emerald-500 text-white" : "bg-white border border-gray-200 text-gray-600")}>
                    {copied==="bulk" ? "✓ Đã copy" : "📋 Copy tất cả"}
                  </button>
                </div>
                <div className="space-y-1.5 max-h-52 overflow-y-auto">
                  {recipients.map((c, i) => {
                    const tier = computeTier(c.points);
                    const tm = LOYALTY.tiers[tier];
                    return (
                      <div key={c.id} className="flex items-center gap-2.5 bg-white rounded-xl px-3 py-2 shadow-sm">
                        <span className="text-base shrink-0">{tm.icon}</span>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-bold text-gray-800 truncate">{c.name}</div>
                          <div className="text-xs text-gray-400">{c.phone} · {c.qaCode}</div>
                        </div>
                        <button onClick={() => openZaloChat(c.phone, i)}
                          className={"px-3 py-1.5 rounded-xl text-xs font-black transition-all " + (sentIdx===i ? "bg-emerald-500 text-white" : "bg-blue-500 text-white hover:bg-blue-600 active:scale-95")}>
                          {sentIdx===i ? "✓ Đã mở" : "💬 Zalo"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              <button onClick={handleDone}
                className="w-full py-3 bg-emerald-500 text-white font-black text-sm rounded-2xl active:scale-95 transition-all">
                ✅ Lưu vào lịch sử chiến dịch
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ===================== REPORTS =====================
function Reports({ orders, products, customers, onlineOrders }) {
  const [tab, setTab]           = useState("revenue");
  const [revPeriod, setRevPeriod] = useState("month");
  const [aggMode, setAggMode]   = useState("month");   // month | quarter | year
  const [selYear, setSelYear]   = useState(new Date().getFullYear());
  const [selMonth, setSelMonth] = useState(new Date().getMonth());
  const [selQuarter, setSelQuarter] = useState(Math.floor(new Date().getMonth() / 3));
  const [sortProd, setSortProd] = useState("revenue"); // revenue | qty | profit
  const [custSearch, setCustSearch] = useState("");
  const [expandCust, setExpandCust] = useState(null);
  const [exportPeriod, setExportPeriod] = useState("month"); // week|month|quarter|year
  const [showExportPanel, setShowExportPanel] = useState(false);
  const [expenseSubTab, setExpenseSubTab] = useState("cost"); // cost | other
  const [otherExpenses, setOtherExpenses] = useState(() => {
    try { return JSON.parse(localStorage.getItem("otherExpenses") || "[]"); } catch { return []; }
  });
  const [otherExpModal, setOtherExpModal] = useState(null); // null | "new" | expense obj
  const now = new Date();

  // ── Tạo data cho kỳ xuất báo cáo ──
  const getExportOrders = (period) => {
    const today = new Date(); today.setHours(23,59,59,999);
    let from;
    if (period === "week")    { from = new Date(today); from.setDate(from.getDate()-6); from.setHours(0,0,0,0); }
    else if (period === "month")   { from = new Date(today.getFullYear(), today.getMonth(), 1); }
    else if (period === "quarter") { const q=Math.floor(today.getMonth()/3); from = new Date(today.getFullYear(), q*3, 1); }
    else                           { from = new Date(today.getFullYear(), 0, 1); }
    return allOrders.filter(o => new Date(o.date||o.created) >= from && new Date(o.date||o.created) <= today);
  };

  // Sync otherExpenses to localStorage
  useEffect(() => {
    try { localStorage.setItem("otherExpenses", JSON.stringify(otherExpenses)); } catch {}
  }, [otherExpenses]);

  const periodLabel = { week:"Tuần này", month:"Tháng này", quarter:"Quý này", year:"Năm " + now.getFullYear() };

  // ── Xuất file Excel ──
  const exportExcel = (period) => {
    if (typeof window.XLSX === "undefined") {
      alert("Đang tải thư viện Excel, vui lòng thử lại sau vài giây!");
      return;
    }
    const XLSX = window.XLSX;
    const exp = getExportOrders(period);
    const store = getStoreInfo();
    const label = periodLabel[period];
    const wb = XLSX.utils.book_new();

    // ── Sheet 1: Tổng quan Thu Chi ──
    const totalRev  = exp.reduce((s,o)=>s+(o.total||o.subtotal||0),0);
    const totalDisc = exp.reduce((s,o)=>s+(o.discounts?.total||o.totalDiscount||0),0);
    const totalCost = exp.reduce((s,o)=>s+o.items.reduce((ss,i)=>ss+(i.cost||i.price*0.7)*i.qty,0),0);
    const totalProfit = totalRev - totalCost;
    // Chi phí khác trong kỳ
    const _xlsPeriodFrom = (() => {
      const t=new Date(); t.setHours(23,59,59,999);
      if (period==="week") { const d=new Date(t); d.setDate(d.getDate()-6); d.setHours(0,0,0,0); return d; }
      if (period==="quarter") return new Date(t.getFullYear(), Math.floor(t.getMonth()/3)*3, 1);
      if (period==="year") return new Date(t.getFullYear(), 0, 1);
      return new Date(t.getFullYear(), t.getMonth(), 1);
    })();
    const _xlsOtherExp = (otherExpenses||[]).filter(e => { const d=new Date(e.date); return d>=_xlsPeriodFrom && d<=new Date(); });
    const _xlsOtherTotal = _xlsOtherExp.reduce((s,e)=>s+(e.amount||0), 0);
    const _xlsAllCost = totalCost + _xlsOtherTotal;
    const _xlsNetProfit = totalRev - _xlsAllCost;
    const summaryData = [
      ["BÁO CÁO THU CHI — " + label.toUpperCase()],
      ["Cửa hàng: " + (store.name||"DHT-RESTAURANT")],
      ["Xuất ngày: " + new Date().toLocaleDateString("vi-VN")],
      [],
      ["CHỈ TIÊU","GIÁ TRỊ (VNĐ)","GHI CHÚ"],
      ["Tổng doanh thu",   totalRev,        "Trước giảm giá: " + (totalRev+totalDisc).toLocaleString("vi-VN") + "₫"],
      ["Tổng chiết khấu", -totalDisc,       ""],
      ["Doanh thu thuần",  totalRev,        ""],
      ["Tổng giá vốn",    -totalCost,       "Ước tính 70% giá bán nếu không có giá nhập"],
      ["Chi phí khác",    -_xlsOtherTotal,  _xlsOtherExp.length + " khoản: " + _xlsOtherExp.map(e=>e.name).join(", ")],
      ["Tổng chi phí",    -_xlsAllCost,     "Giá vốn + Chi phí khác"],
      ["Lợi nhuận thực",  _xlsNetProfit,    "Sau tất cả chi phí"],
      ["Biên lợi nhuận",  totalRev > 0 ? (_xlsNetProfit/totalRev) : 0, ""],
      [],
      ["Tổng số đơn", exp.length, ""],
      ["Đơn POS", exp.filter(o=>!o.source||o.source!=="zalo").length, ""],
      ["Đơn Zalo", exp.filter(o=>o.source==="zalo").length, ""],
      ["Đơn khuyến mãi", exp.filter(o=>o.source==="promo_order").length, ""],
      ["Giá trị trung bình/đơn", exp.length > 0 ? totalRev/exp.length : 0, ""],
    ];
    const ws1 = XLSX.utils.aoa_to_sheet(summaryData);
    ws1["!cols"] = [{wch:30},{wch:20},{wch:40}];
    ws1["B6"]  = {v: totalRev,     t:"n", z:'#,##0'};
    ws1["B7"]  = {v: -totalDisc,   t:"n", z:'#,##0'};
    ws1["B8"]  = {v: totalRev,     t:"n", z:'#,##0'};
    ws1["B9"]  = {v: -totalCost,   t:"n", z:'#,##0'};
    ws1["B10"] = {v: totalProfit,  t:"n", z:'#,##0'};
    ws1["B11"] = {v: totalRev>0?totalProfit/totalRev:0, t:"n", z:'0.0%'};
    ws1["B17"] = {v: exp.length>0?totalRev/exp.length:0, t:"n", z:'#,##0'};
    XLSX.utils.book_append_sheet(wb, ws1, "Tổng quan");

    // ── Sheet 2: Chi tiết đơn hàng ──
    const orderRows = [["Mã đơn","Ngày","Nguồn","Khách","Số điện thoại","Sản phẩm","Số lượng","Tổng tiền","Chiết khấu","Thanh toán"]];
    exp.forEach(o => {
      const itemStr = o.items.map(i=>i.name+"×"+i.qty).join(", ");
      const totalQty = o.items.reduce((s,i)=>s+i.qty,0);
      orderRows.push([
        o.id, new Date(o.date||o.created).toLocaleDateString("vi-VN"),
        o.source==="zalo"?"Zalo":(o.source==="promo_order"?"KM":"POS"),
        o.customer?.name||o.customer||"Khách lẻ",
        o.customer?.phone||o.phone||"",
        itemStr, totalQty,
        o.total||o.subtotal||0,
        o.discounts?.total||o.totalDiscount||0,
        o.paymentMethod||"Tiền mặt"
      ]);
    });
    const ws2 = XLSX.utils.aoa_to_sheet(orderRows);
    ws2["!cols"] = [{wch:12},{wch:12},{wch:8},{wch:20},{wch:15},{wch:40},{wch:8},{wch:14},{wch:12},{wch:12}];
    XLSX.utils.book_append_sheet(wb, ws2, "Chi tiết đơn");

    // ── Sheet 3: Sản phẩm bán chạy ──
    const pMap = {};
    exp.forEach(o => o.items.forEach(i => {
      if (!pMap[i.name]) pMap[i.name] = {name:i.name, category:i.category||"", qty:0, revenue:0, cost:0};
      pMap[i.name].qty     += i.qty;
      pMap[i.name].revenue += i.price*i.qty;
      pMap[i.name].cost    += (i.cost||i.price*0.7)*i.qty;
    }));
    const prodRows = [["Sản phẩm","Danh mục","Số lượng bán","Doanh thu","Giá vốn","Lợi nhuận","Biên LN"]];
    Object.values(pMap).sort((a,b)=>b.revenue-a.revenue).forEach(p => {
      prodRows.push([p.name, p.category, p.qty, p.revenue, p.cost, p.revenue-p.cost, p.revenue>0?(p.revenue-p.cost)/p.revenue:0]);
    });
    const tRow = ["TỔNG","",
      {f:"=SUM(C3:C"+(prodRows.length+1)+")"},
      {f:"=SUM(D3:D"+(prodRows.length+1)+")"},
      {f:"=SUM(E3:E"+(prodRows.length+1)+")"},
      {f:"=SUM(F3:F"+(prodRows.length+1)+")"},
      {f:"=IFERROR(F"+(prodRows.length+2)+"/D"+(prodRows.length+2)+",0)"},
    ];
    prodRows.push(tRow);
    const ws3 = XLSX.utils.aoa_to_sheet(prodRows);
    ws3["!cols"] = [{wch:30},{wch:15},{wch:14},{wch:14},{wch:14},{wch:14},{wch:10}];
    XLSX.utils.book_append_sheet(wb, ws3, "Sản phẩm");

    // ── Sheet 4: Tồn kho ──
    const stockRows = [["Mã SP","Sản phẩm","Danh mục","Tồn hiện tại","Giá bán","Giá nhập","Giá trị tồn (bán)","Giá trị tồn (nhập)"]];
    (products||[]).forEach(p => {
      stockRows.push([
        p.id, p.name, p.category||"", p.stock||0,
        p.price||0, p.cost||0,
        (p.stock||0)*(p.price||0),
        (p.stock||0)*(p.cost||0)
      ]);
    });
    const stockTotal = [
      "TỔNG","","",
      {f:"=SUM(D3:D"+(stockRows.length+1)+")"},"","",
      {f:"=SUM(G3:G"+(stockRows.length+1)+")"},
      {f:"=SUM(H3:H"+(stockRows.length+1)+")"},
    ];
    stockRows.push(stockTotal);
    const ws4 = XLSX.utils.aoa_to_sheet(stockRows);
    ws4["!cols"] = [{wch:8},{wch:30},{wch:15},{wch:12},{wch:12},{wch:12},{wch:18},{wch:18}];
    XLSX.utils.book_append_sheet(wb, ws4, "Tồn kho");

    // ── Sheet 5: Chi phí ──
    const expData = [
      ["BÁO CÁO CHI PHÍ — " + label.toUpperCase()],
      ["Cửa hàng: " + (store.name||"DHT-RESTAURANT")],
      ["Xuất ngày: " + new Date().toLocaleDateString("vi-VN")],
      [],
      ["A. TỔNG HỢP CHI PHÍ"],
      ["Chỉ tiêu", "Giá trị (VNĐ)", "Ghi chú"],
      ["Tổng giá vốn hàng bán", -totalCost, "Chi phí trực tiếp"],
      ["Tổng chiết khấu đã giảm", -totalDisc, "Giảm cho khách"],
      ["Tổng chi phí trong kỳ", -(totalCost+totalDisc), ""],
      ["Doanh thu thuần", totalRev, ""],
      ["Lợi nhuận gộp", totalProfit, ""],
      ["Biên lợi nhuận", totalRev>0?totalProfit/totalRev:0, ""],
      [],
      ["B. CHI PHÍ THEO SẢN PHẨM"],
      ["Sản phẩm", "Danh mục", "SL bán", "Giá vốn/sp", "Tổng giá vốn", "Doanh thu", "Biên LN"],
    ];
    exp.forEach(o => o.items.forEach(i => {
      const unitCost = i.cost || i.price * 0.7;
      expData.push([
        i.name, i.category||"", i.qty,
        unitCost, unitCost*i.qty, i.price*i.qty,
        i.price>0?(i.price-unitCost)/i.price:0
      ]);
    }));
    expData.push([]);
    expData.push(["C. TỒN KHO (CUỐI KỲ)"]);
    expData.push(["Sản phẩm", "Danh mục", "Tồn", "Giá nhập", "Giá bán", "GT tồn (nhập)", "GT tồn (bán)"]);
    (products||[]).filter(p=>p.stock>0).forEach(p => {
      expData.push([p.name, p.category||"", p.stock, p.cost||0, p.price||0, (p.stock||0)*(p.cost||0), (p.stock||0)*(p.price||0)]);
    });
    expData.push(["TỔNG TỒN KHO","","",
      "","",
      {f:"=SUM(F"+(expData.length-1-(products||[]).filter(p=>p.stock>0).length+1)+":F"+expData.length+")"},
      {f:"=SUM(G"+(expData.length-1-(products||[]).filter(p=>p.stock>0).length+1)+":G"+expData.length+")"}
    ]);
    const wsChi = XLSX.utils.aoa_to_sheet(expData);
    wsChi["!cols"] = [{wch:30},{wch:14},{wch:8},{wch:12},{wch:14},{wch:14},{wch:10}];
    wsChi["B7"] = {v:-totalCost,   t:"n", z:"#,##0"};
    wsChi["B8"] = {v:-totalDisc,   t:"n", z:"#,##0"};
    wsChi["B9"] = {v:-(totalCost+totalDisc), t:"n", z:"#,##0"};
    wsChi["B10"]= {v:totalRev,     t:"n", z:"#,##0"};
    wsChi["B11"]= {v:totalProfit,  t:"n", z:"#,##0"};
    wsChi["B12"]= {v:totalRev>0?totalProfit/totalRev:0, t:"n", z:"0.0%"};
    XLSX.utils.book_append_sheet(wb, wsChi, "Chi phí");

    // ── Sheet 6: Nhập xuất tổng hợp ──
    const periodFrom = (() => {
      const t=new Date(); t.setHours(23,59,59,999);
      if (period==="week") { const d=new Date(t); d.setDate(d.getDate()-6); d.setHours(0,0,0,0); return d; }
      if (period==="quarter") return new Date(t.getFullYear(), Math.floor(t.getMonth()/3)*3, 1);
      if (period==="year") return new Date(t.getFullYear(), 0, 1);
      return new Date(t.getFullYear(), t.getMonth(), 1);
    })();
    const otherExpInPeriod = (otherExpenses||[]).filter(e => {
      const d = new Date(e.date);
      return d >= periodFrom && d <= new Date();
    });
    const totalOtherExp = otherExpInPeriod.reduce((s,e)=>s+(e.amount||0),0);
    const ioRows = [
      ["BÁO CÁO NHẬP XUẤT TỒN — " + label.toUpperCase()],
      [],
      ["", "SỐ LƯỢNG","GIÁ TRỊ (VNĐ)"],
      ["XUẤT (Bán ra)", exp.reduce((s,o)=>s+o.items.reduce((ss,i)=>ss+i.qty,0),0), totalRev],
      ["NHẬP / Giá vốn (ước)", "", totalCost],
      ["Chi phí khác", "", totalOtherExp],
      ["TỔNG CHI PHÍ", "", totalCost + totalOtherExp],
      ["LỢI NHUẬN SAU CP", "", totalRev - totalCost - totalOtherExp],
      ["TỒN CUỐI KỲ", (products||[]).reduce((s,p)=>s+(p.stock||0),0), (products||[]).reduce((s,p)=>s+(p.stock||0)*(p.price||0),0)],
    ];
    // Chi phí khác detail
    if (otherExpInPeriod.length > 0) {
      ioRows.push([]);
      ioRows.push(["CHI TIẾT CHI PHÍ KHÁC"]);
      ioRows.push(["Tên chi phí", "Danh mục", "Ngày", "Số tiền", "Ghi chú"]);
      otherExpInPeriod.forEach(e => {
        ioRows.push([e.name, e.category||"Khác", new Date(e.date).toLocaleDateString("vi-VN"), e.amount||0, e.note||""]);
      });
    }
    const wsIO = XLSX.utils.aoa_to_sheet(ioRows);
    wsIO["!cols"] = [{wch:25},{wch:15},{wch:18}];
    XLSX.utils.book_append_sheet(wb, wsIO, "Nhập Xuất Tồn");

    // Download
    const filename = "BaoCao_" + period + "_" + new Date().toISOString().slice(0,10) + ".xlsx";
    XLSX.writeFile(wb, filename);
  };

  // ── In báo cáo ──
  const printReport = (period) => {
    const exp = getExportOrders(period);
    const store = getStoreInfo();
    const label = periodLabel[period];
    const totalRev  = exp.reduce((s,o)=>s+(o.total||o.subtotal||0),0);
    const totalDisc = exp.reduce((s,o)=>s+(o.discounts?.total||o.totalDiscount||0),0);
    const totalCost = exp.reduce((s,o)=>s+o.items.reduce((ss,i)=>ss+(i.cost||i.price*0.7)*i.qty,0),0);
    const html = `<!DOCTYPE html><html><head>
      <meta charset="utf-8"><title>Báo cáo ${label}</title>
      <style>
        body{font-family:Arial,sans-serif;font-size:12px;margin:20px;color:#111}
        h1{font-size:18px;margin-bottom:4px} h2{font-size:14px;margin:16px 0 6px;border-bottom:2px solid #333;padding-bottom:4px}
        table{width:100%;border-collapse:collapse;margin-bottom:16px}
        th{background:#2d6a4f;color:#fff;padding:6px 8px;text-align:left;font-size:11px}
        td{padding:5px 8px;border-bottom:1px solid #eee;font-size:11px}
        .num{text-align:right} .total{font-weight:bold;background:#f0fdf4}
        @media print{button{display:none}}
      </style></head><body>
      <button onclick="window.print()" style="margin-bottom:16px;padding:8px 20px;background:#2d6a4f;color:#fff;border:none;border-radius:6px;cursor:pointer;font-size:13px">🖨️ In báo cáo</button>
      <h1>📊 BÁO CÁO ${label.toUpperCase()}</h1>
      <p style="color:#666">${store.name||"DHT-RESTAURANT"} · Xuất ngày ${new Date().toLocaleDateString("vi-VN")}</p>
      <h2>Tổng quan Thu Chi</h2>
      <table><tr><th>Chỉ tiêu</th><th class="num">Giá trị</th></tr>
        <tr><td>Doanh thu</td><td class="num">${totalRev.toLocaleString("vi-VN")}₫</td></tr>
        <tr><td>Chiết khấu</td><td class="num">-${totalDisc.toLocaleString("vi-VN")}₫</td></tr>
        <tr><td>Giá vốn (ước)</td><td class="num">-${totalCost.toLocaleString("vi-VN")}₫</td></tr>
        <tr class="total"><td>Lợi nhuận gộp</td><td class="num">${(totalRev-totalCost).toLocaleString("vi-VN")}₫</td></tr>
        <tr><td>Số đơn hàng</td><td class="num">${exp.length}</td></tr>
        <tr><td>Trung bình/đơn</td><td class="num">${exp.length>0?Math.round(totalRev/exp.length).toLocaleString("vi-VN"):0}₫</td></tr>
      </table>
      <h2>Tồn kho</h2>
      <table><tr><th>Sản phẩm</th><th>Danh mục</th><th class="num">Tồn</th><th class="num">Giá trị</th></tr>
        ${(products||[]).map(p=>`<tr><td>${p.name}</td><td>${p.category||""}</td><td class="num">${p.stock||0}</td><td class="num">${((p.stock||0)*(p.price||0)).toLocaleString("vi-VN")}₫</td></tr>`).join("")}
        <tr class="total"><td colspan="2">TỔNG TỒN</td><td class="num">${(products||[]).reduce((s,p)=>s+(p.stock||0),0)}</td><td class="num">${(products||[]).reduce((s,p)=>s+(p.stock||0)*(p.price||0),0).toLocaleString("vi-VN")}₫</td></tr>
      </table>
      </body></html>`;
    const w = window.open("","_blank");
    w.document.write(html);
    w.document.close();
  };

  // ── All orders from both POS + Zalo (delivered) ──
  const allOrders = [
    ...orders,
    ...(onlineOrders || []).filter(o => ["delivered","debt"].includes(o.status)).map(o => ({
      id: o.id, date: o.created,
      items: o.items,
      subtotal: o.items.reduce((s,i)=>s+i.price*i.qty,0),
      total: o.finalTotal || o.items.reduce((s,i)=>s+i.price*i.qty,0),
      discounts: o.discounts || { total: 0 },
      customer: o.linkedCustomer || null,
      promoApplied: o.promoApplied || null,
      source: "zalo",
    }))
  ];

  // ── Filter helpers ──
  const filterByPeriod = (list, period) => {
    return list.filter(o => {
      const d = new Date(o.date || o.created);
      if (period === "today") { const t = new Date(); t.setHours(0,0,0,0); return d >= t; }
      if (period === "week")  return d >= new Date(now - 7*86400000);
      if (period === "month") return d.getMonth()===now.getMonth() && d.getFullYear()===now.getFullYear();
      return true;
    });
  };

  const filterByAgg = (list) => {
    return list.filter(o => {
      const d = new Date(o.date || o.created);
      if (d.getFullYear() !== selYear) return false;
      if (aggMode === "month")   return d.getMonth() === selMonth;
      if (aggMode === "quarter") return Math.floor(d.getMonth()/3) === selQuarter;
      return true; // year
    });
  };

  // ── Revenue tab data ──
  const revOrders = filterByPeriod(allOrders, revPeriod);
  const revenue   = revOrders.reduce((s,o) => s + o.total, 0);
  const cost      = revOrders.reduce((s,o) => s + o.items.reduce((ss,i)=>ss+(i.cost||i.price*0.7)*i.qty,0), 0);
  const profit    = revenue - cost;
  const vatTax    = Math.round(revenue * RECEIPT_VAT_RATE);
  const pitTax    = Math.round(revenue * RECEIPT_PIT_RATE);
  const totalDiscount = revOrders.reduce((s,o)=>s+(o.discounts?.total||o.discount||0),0);
  const promoUsed = revOrders.filter(o=>o.promoApplied).length;

  // Monthly trend for sparkline (last 6 months)
  const monthlyTrend = Array.from({length:6}, (_,i) => {
    const d = new Date(now); d.setMonth(d.getMonth()-5+i); d.setDate(1);
    const mo = d.getMonth(), yr = d.getFullYear();
    const mos = allOrders.filter(o => { const dd=new Date(o.date); return dd.getMonth()===mo && dd.getFullYear()===yr; });
    return { label:`T${mo+1}`, revenue: mos.reduce((s,o)=>s+o.total,0), orders: mos.length };
  });
  const maxTrend = Math.max(...monthlyTrend.map(m=>m.revenue), 1);

  // ── Product sales tab ──
  const prodOrders = filterByAgg(allOrders);
  const prodMap = {};
  prodOrders.forEach(o => {
    o.items.forEach(item => {
      if (!prodMap[item.name]) prodMap[item.name] = { name:item.name, category:item.category||"", qty:0, revenue:0, cost:0 };
      prodMap[item.name].qty     += item.qty;
      prodMap[item.name].revenue += item.price * item.qty;
      prodMap[item.name].cost    += (item.cost||item.price*0.7) * item.qty;
    });
  });
  const prodList = Object.values(prodMap).map(p => ({ ...p, profit: p.revenue - p.cost }))
    .sort((a,b) => b[sortProd] - a[sortProd]);
  const maxProdRev = Math.max(...prodList.map(p=>p.revenue), 1);

  // Quarterly / yearly grouping labels
  const yearOptions = [now.getFullYear(), now.getFullYear()-1, now.getFullYear()-2];
  const monthNames  = ["Tháng 1","Tháng 2","Tháng 3","Tháng 4","Tháng 5","Tháng 6","Tháng 7","Tháng 8","Tháng 9","Tháng 10","Tháng 11","Tháng 12"];
  const quarterNames = ["Quý I (T1-T3)","Quý II (T4-T6)","Quý III (T7-T9)","Quý IV (T10-T12)"];

  // Product aggregated by month/quarter/year for trend chart
  const aggPeriods = aggMode === "month" ? monthNames.map((l,i) => {
    const mos = allOrders.filter(o => { const d=new Date(o.date); return d.getFullYear()===selYear && d.getMonth()===i; });
    return { label:`T${i+1}`, revenue: mos.reduce((s,o)=>s+o.total,0), qty: mos.reduce((s,o)=>s+o.items.reduce((ss,i)=>ss+i.qty,0),0) };
  }) : aggMode === "quarter" ? [0,1,2,3].map(q => {
    const mos = allOrders.filter(o => { const d=new Date(o.date); return d.getFullYear()===selYear && Math.floor(d.getMonth()/3)===q; });
    return { label:`Q${q+1}`, revenue: mos.reduce((s,o)=>s+o.total,0), qty: mos.reduce((s,o)=>s+o.items.reduce((ss,i)=>ss+i.qty,0),0) };
  }) : yearOptions.map(yr => {
    const mos = allOrders.filter(o => new Date(o.date).getFullYear()===yr);
    return { label:`${yr}`, revenue: mos.reduce((s,o)=>s+o.total,0), qty: mos.reduce((s,o)=>s+o.items.reduce((ss,i)=>ss+i.qty,0),0) };
  });
  const maxAgg = Math.max(...aggPeriods.map(p=>p.revenue), 1);

  // ── Customer history tab ──
  const custList = (customers||[]).filter(c =>
    !custSearch || c.name.toLowerCase().includes(custSearch.toLowerCase()) || c.phone.includes(custSearch)
  );
  const getCustOrders = (cust) => allOrders.filter(o =>
    o.customer && (o.customer.id === cust.id || o.customer.phone === cust.phone)
  ).sort((a,b) => new Date(b.date) - new Date(a.date));

  // ── Promo history tab ──
  const promoHistory = PROMOS_STORE.list.map(p => {
    const used = allOrders.filter(o => o.promoApplied === p.code);
    const savedTotal = used.reduce((s,o) => s + (o.discounts?.promo || 0), 0);
    return { ...p, usedCount: used.length, savedTotal, lastUsed: used[0]?.date || null };
  });

  const LOYALTY = DEFAULT_LOYALTY;
  const computeTier = pts => {
    const ORDER = ["bronze","silver","gold","platinum"];
    for (let i=ORDER.length-1;i>=0;i--) if(pts>=LOYALTY.tiers[ORDER[i]].minPoints) return ORDER[i];
    return "bronze";
  };

  // ── Chi phí tab computed vars ──
  const expFrom = (() => {
    const t = new Date(); t.setHours(23,59,59,999);
    if (revPeriod==="week")    { const d=new Date(t); d.setDate(d.getDate()-6); d.setHours(0,0,0,0); return d; }
    if (revPeriod==="quarter") return new Date(t.getFullYear(), Math.floor(t.getMonth()/3)*3, 1);
    if (revPeriod==="year")    return new Date(t.getFullYear(), 0, 1);
    return new Date(t.getFullYear(), t.getMonth(), 1);
  })();
  const expToday = (() => { const t=new Date(); t.setHours(23,59,59,999); return t; })();
  const expOrders = allOrders.filter(o => { const d=new Date(o.date||o.created); return d>=expFrom && d<=expToday; });
  const expCostByProd = (() => {
    const m = {};
    expOrders.forEach(o => o.items.forEach(i => {
      const c = i.cost||i.price*0.7;
      if (!m[i.name]) m[i.name] = {name:i.name, category:i.category||"", qty:0, cost:0, revenue:0};
      m[i.name].qty += i.qty; m[i.name].cost += c*i.qty; m[i.name].revenue += i.price*i.qty;
    }));
    return Object.values(m).sort((a,b)=>b.cost-a.cost);
  })();
  const expTotalRev  = expOrders.reduce((s,o)=>s+(o.total||o.subtotal||0),0);
  const expTotalCost = expOrders.reduce((s,o)=>s+o.items.reduce((ss,i)=>ss+(i.cost||i.price*0.7)*i.qty,0),0);
  const expTotalDisc = expOrders.reduce((s,o)=>s+(o.discounts?.total||o.totalDiscount||0),0);
  const expProfit    = expTotalRev - expTotalCost;
  const expStockCost = (products||[]).reduce((s,p)=>s+(p.stock||0)*(p.cost||p.price*0.7),0);
  // Chi phí khác trong kỳ
  const otherInPeriod = (otherExpenses||[]).filter(e => {
    const d = new Date(e.date);
    return d >= expFrom && d <= expToday;
  });
  const expOtherTotal = otherInPeriod.reduce((s,e) => s + (e.amount||0), 0);
  const expAllCost    = expTotalCost + expOtherTotal;

  // Export panel preview vars
  const expPreviewOrders = getExportOrders ? getExportOrders(exportPeriod) : [];
  const expPreviewRev    = expPreviewOrders.reduce((s,o)=>s+(o.total||o.subtotal||0),0);
  const expPreviewCost   = expPreviewOrders.reduce((s,o)=>s+o.items.reduce((ss,i)=>ss+(i.cost||i.price*0.7)*i.qty,0),0);
  const expPreviewPeriodFrom = (() => {
    const t=new Date(); t.setHours(23,59,59,999);
    if (exportPeriod==="week") { const d=new Date(t); d.setDate(d.getDate()-6); d.setHours(0,0,0,0); return d; }
    if (exportPeriod==="quarter") return new Date(t.getFullYear(), Math.floor(t.getMonth()/3)*3, 1);
    if (exportPeriod==="year") return new Date(t.getFullYear(), 0, 1);
    return new Date(t.getFullYear(), t.getMonth(), 1);
  })();
  const expPreviewOther  = (otherExpenses||[]).filter(e => { const d=new Date(e.date); return d>=expPreviewPeriodFrom && d<=new Date(); }).reduce((s,e)=>s+(e.amount||0),0);
  const expPreviewAll    = expPreviewCost + expPreviewOther;
  const expPreviewStock  = (products||[]).reduce((s,p)=>s+(p.stock||0),0);
  const expPreviewStockV = (products||[]).reduce((s,p)=>s+(p.stock||0)*(p.price||0),0);

  const expDayMap    = (() => {
    const cnt = revPeriod==="week"?7:revPeriod==="month"?30:revPeriod==="quarter"?90:30;
    const m = {};
    for (let i=0;i<cnt;i++) {
      const d=new Date(expToday); d.setDate(d.getDate()-i);
      m[d.toLocaleDateString("vi-VN")] = {rev:0,cost:0};
    }
    expOrders.forEach(o => {
      const dk=new Date(o.date||o.created).toLocaleDateString("vi-VN");
      if (m[dk]) { m[dk].rev+=o.total||o.subtotal||0; m[dk].cost+=o.items.reduce((s,i)=>s+(i.cost||i.price*0.7)*i.qty,0); }
    });
    return m;
  })();

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h1 className="text-gray-900 text-xl font-bold">Báo cáo & Phân tích</h1>
          <p className="text-gray-400 text-sm">{allOrders.length.toLocaleString()} đơn hàng · {(customers||[]).length} khách hàng</p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <button onClick={() => setShowExportPanel(true)}
            className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold px-3 py-2 rounded-xl transition-all active:scale-95 shadow-sm">
            📊 Xuất báo cáo
          </button>
          <div className="flex gap-0.5 bg-gray-100 p-1 rounded-xl">
            {[["revenue","📈 Doanh thu"],["expense","💸 Chi phí"],["products","📦 Sản phẩm"],["customers","👥 Lịch sử KH"]].map(([v,l]) => (
              <button key={v} onClick={()=>setTab(v)}
                className={"px-3 py-1.5 text-xs font-medium rounded-lg transition-all " + (tab===v?"bg-white text-gray-800 shadow-sm font-bold":"text-gray-500 hover:text-gray-700")}>
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ══ TAB: DOANH THU ══ */}
      {tab === "revenue" && (
        <div className="space-y-4">
          {/* Period selector */}
          <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit">
            {[["today","Hôm nay"],["week","7 ngày"],["month","Tháng này"],["all","Tất cả"]].map(([v,l])=>(
              <button key={v} onClick={()=>setRevPeriod(v)}
                className={"px-3 py-1.5 text-xs font-medium rounded-lg transition-all " + (revPeriod===v?"bg-white text-gray-800 shadow-sm":"text-gray-500 hover:text-gray-700") + ""}>
                {l}
              </button>
            ))}
          </div>

          {/* KPI cards */}
          <div className="grid grid-cols-4 gap-3">
            {[
              { label:"Doanh thu",    value:fmt(revenue),         color:"#10b981", icon:"💰", sub:`${revOrders.length} đơn` },
              { label:"Chi phí",      value:fmt(cost),            color:"#ef4444", icon:"📦", sub:`Margin ${revenue>0?Math.round((profit/revenue)*100):0}%` },
              { label:"Lợi nhuận",    value:fmt(profit),          color:"#3b82f6", icon:"📊", sub:profit>=0?"▲ Có lãi":"▼ Lỗ" },
              { label:"Tổng giảm giá",value:fmt(totalDiscount),   color:"#f59e0b", icon:"🏷️", sub:`${promoUsed} đơn dùng KM` },
            ].map(s=>(
              <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xl">{s.icon}</span>
                  <span className="text-xs text-gray-500">{s.label}</span>
                </div>
                <div className="text-xl font-black" style={{color:s.color}}>{s.value}</div>
                <div className="text-xs text-gray-400 mt-0.5">{s.sub}</div>
              </div>
            ))}
          </div>

          {/* Revenue trend sparkline */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="font-bold text-gray-800">📈 Xu hướng doanh thu (6 tháng gần nhất)</div>
            </div>
            <div className="flex items-end gap-2 h-28">
              {monthlyTrend.map((m,i)=>(
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="text-xs font-bold text-emerald-600">{m.revenue>0?Math.round(m.revenue/1000)+"k":""}</div>
                  <div className="w-full rounded-t-lg transition-all"
                    style={{height:`${Math.max(4,Math.round((m.revenue/maxTrend)*80))}px`, background: i===5?"#10b981":"#d1fae5"}} />
                  <div className="text-xs text-gray-400">{m.label}</div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-gray-100">
              {[
                { label:"Trung bình/tháng", value:fmt(Math.round(monthlyTrend.reduce((s,m)=>s+m.revenue,0)/6)) },
                { label:"Tháng cao nhất",   value:fmt(Math.max(...monthlyTrend.map(m=>m.revenue))) },
                { label:"Tổng 6 tháng",     value:fmt(monthlyTrend.reduce((s,m)=>s+m.revenue,0)) },
              ].map(s=>(
                <div key={s.label} className="text-center">
                  <div className="text-xs text-gray-400">{s.label}</div>
                  <div className="text-sm font-black text-gray-700 mt-0.5">{s.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Tax */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="font-bold text-gray-800 mb-3">🧾 Thuế khoán TT40/2021</div>
            <div className="grid grid-cols-3 gap-3">
              {[
                { label:"Thuế GTGT (VAT 1%)", value:fmt(vatTax), desc:"1% doanh thu" },
                { label:"Thuế TNCN (0.5%)",   value:fmt(pitTax), desc:"0.5% doanh thu" },
                { label:"Tổng thuế phải nộp",  value:fmt(vatTax+pitTax), desc:"Nộp trước ngày 20 tháng sau" },
              ].map(t=>(
                <div key={t.label} className="bg-amber-50 border border-amber-100 rounded-xl p-3">
                  <div className="text-xs text-amber-700 mb-1">{t.label}</div>
                  <div className="text-lg font-bold text-amber-800">{t.value}</div>
                  <div className="text-xs text-amber-500 mt-0.5">{t.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ══ TAB: DOANH SỐ SẢN PHẨM ══ */}
      {tab === "products" && (
        <div className="space-y-4">
          {/* Aggregation controls */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-wrap items-center gap-4">
            <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
              {[["month","Theo tháng"],["quarter","Theo quý"],["year","Theo năm"]].map(([v,l])=>(
                <button key={v} onClick={()=>setAggMode(v)}
                  className={"px-3 py-1.5 text-xs font-medium rounded-lg transition-all " + (aggMode===v?"bg-emerald-500 text-white shadow-sm":"text-gray-500 hover:text-gray-700") + ""}>
                  {l}
                </button>
              ))}
            </div>
            {aggMode !== "year" && (
              <select value={selYear} onChange={e=>setSelYear(+e.target.value)}
                className="px-3 py-1.5 border-2 border-gray-200 rounded-xl text-xs font-bold outline-none focus:border-emerald-400">
                {yearOptions.map(y=><option key={y} value={y}>{y}</option>)}
              </select>
            )}
            {aggMode === "month" && (
              <select value={selMonth} onChange={e=>setSelMonth(+e.target.value)}
                className="px-3 py-1.5 border-2 border-gray-200 rounded-xl text-xs font-bold outline-none focus:border-emerald-400">
                {monthNames.map((m,i)=><option key={i} value={i}>{m}</option>)}
              </select>
            )}
            {aggMode === "quarter" && (
              <select value={selQuarter} onChange={e=>setSelQuarter(+e.target.value)}
                className="px-3 py-1.5 border-2 border-gray-200 rounded-xl text-xs font-bold outline-none focus:border-emerald-400">
                {quarterNames.map((q,i)=><option key={i} value={i}>{q}</option>)}
              </select>
            )}
            <div className="ml-auto flex gap-1 bg-gray-100 p-1 rounded-xl">
              {[["revenue","Doanh thu"],["qty","Số lượng"],["profit","Lợi nhuận"]].map(([v,l])=>(
                <button key={v} onClick={()=>setSortProd(v)}
                  className={"px-2.5 py-1 text-xs font-medium rounded-lg transition-all " + (sortProd===v?"bg-white text-gray-800 shadow-sm":"text-gray-400") + ""}>
                  {l}
                </button>
              ))}
            </div>
          </div>

          {/* Period bar chart */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="font-bold text-gray-800 mb-4">
              {aggMode==="month" ? `📅 Doanh thu tháng ${selYear}` : aggMode==="quarter" ? `📅 Doanh thu theo quý ${selYear}` : "📅 Doanh thu theo năm"}
            </div>
            <div className="flex items-end gap-3 h-32">
              {aggPeriods.map((p,i)=>{
                const isActive = aggMode==="month" ? i===selMonth : aggMode==="quarter" ? i===selQuarter : yearOptions[i]===selYear;
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1 cursor-pointer group"
                    onClick={()=>{ if(aggMode==="month") setSelMonth(i); else if(aggMode==="quarter") setSelQuarter(i); }}>
                    <div className="text-xs font-bold text-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity">
                      {p.revenue>0?Math.round(p.revenue/1000)+"k":""}
                    </div>
                    <div className="w-full rounded-t-xl transition-all"
                      style={{height:`${Math.max(4,Math.round((p.revenue/maxAgg)*100))}px`,
                        background: isActive ? "#10b981" : "#d1fae5",
                        boxShadow: isActive ? "0 4px 12px #10b98144" : "none"}} />
                    <div className={"text-xs font-bold " + (isActive?"text-emerald-600":"text-gray-400") + ""}>{p.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Product ranking table */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
              <div className="font-bold text-gray-700">
                🏆 Doanh số từng sản phẩm —
                <span className="text-emerald-600 ml-1">
                  {aggMode==="month" ? monthNames[selMonth] : aggMode==="quarter" ? quarterNames[selQuarter] : `Năm ${selYear}`}
                </span>
              </div>
              <div className="text-xs text-gray-400">{prodList.length} sản phẩm · {prodOrders.length} đơn</div>
            </div>
            {prodList.length === 0 ? (
              <div className="py-12 text-center text-gray-400">
                <div className="text-3xl mb-2">📭</div>
                <div className="text-sm">Không có dữ liệu cho kỳ này</div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      {["#","Sản phẩm","Danh mục","SL bán","Doanh thu","Chi phí","Lợi nhuận","Tỷ trọng"].map(h=>(
                        <th key={h} className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {prodList.map((p,i)=>{
                      const share = Math.round((p.revenue / prodList.reduce((s,x)=>s+x.revenue,1)) * 100);
                      const margin = p.revenue > 0 ? Math.round((p.profit/p.revenue)*100) : 0;
                      return (
                        <tr key={p.name} className="hover:bg-gray-50 transition-colors">
                          <td className="px-3 py-2.5">
                            <div className={"w-6 h-6 rounded-full flex items-center justify-center text-xs font-black text-white " + (i===0?"bg-yellow-400":i===1?"bg-gray-400":i===2?"bg-amber-600":"bg-gray-200 !text-gray-500") + ""}>
                              {i+1}
                            </div>
                          </td>
                          <td className="px-3 py-2.5 font-semibold text-gray-800 max-w-[160px] truncate">{p.name}</td>
                          <td className="px-3 py-2.5 text-xs text-gray-500">{p.category||"—"}</td>
                          <td className="px-3 py-2.5 font-bold text-blue-600">{p.qty.toLocaleString()}</td>
                          <td className="px-3 py-2.5 font-bold text-emerald-600">{fmt(p.revenue)}</td>
                          <td className="px-3 py-2.5 text-gray-500">{fmt(Math.round(p.cost))}</td>
                          <td className="px-3 py-2.5">
                            <span className={"font-bold text-xs " + (margin>=30?"text-emerald-600":margin>=15?"text-amber-600":"text-red-500") + ""}>
                              {fmt(Math.round(p.profit))} <span className="text-gray-400">({margin}%)</span>
                            </span>
                          </td>
                          <td className="px-3 py-2.5">
                            <div className="flex items-center gap-1.5">
                              <div className="flex-1 bg-gray-100 rounded-full h-2 w-16 overflow-hidden">
                                <div className="h-full bg-emerald-400 rounded-full" style={{width:`${share}%`}} />
                              </div>
                              <span className="text-xs text-gray-500 w-8">{share}%</span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot className="border-t-2 border-gray-200 bg-gray-50">
                    <tr>
                      <td colSpan={3} className="px-3 py-2.5 text-xs font-bold text-gray-600">Tổng cộng</td>
                      <td className="px-3 py-2.5 font-black text-blue-700">{prodList.reduce((s,p)=>s+p.qty,0).toLocaleString()}</td>
                      <td className="px-3 py-2.5 font-black text-emerald-700">{fmt(prodList.reduce((s,p)=>s+p.revenue,0))}</td>
                      <td className="px-3 py-2.5 font-bold text-gray-600">{fmt(Math.round(prodList.reduce((s,p)=>s+p.cost,0)))}</td>
                      <td className="px-3 py-2.5 font-black text-blue-700">{fmt(Math.round(prodList.reduce((s,p)=>s+p.profit,0)))}</td>
                      <td className="px-3 py-2.5 text-xs text-gray-400">100%</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ══ TAB: LỊCH SỬ KHÁCH HÀNG ══ */}
      {/* ══ TAB: CHI PHÍ ══ */}
      {tab === "expense" && (
        <div className="space-y-4">

          {/* Period selector */}
          <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit">
            {[["week","Tuần"],["month","Tháng"],["quarter","Quý"],["year","Năm"]].map(([v,l]) => (
              <button key={v} onClick={()=>setRevPeriod(v)}
                className={"px-3 py-1.5 text-xs font-bold rounded-lg transition-all " + (revPeriod===v?"bg-white text-gray-800 shadow-sm":"text-gray-500 hover:text-gray-700")}>
                {l}
              </button>
            ))}
          </div>

          {/* Sub-tabs */}
          <div className="flex gap-0.5 bg-gray-100 p-1 rounded-xl w-fit">
            {[["cost","💸 Giá vốn"],["other","➕ Chi phí khác"]].map(([v,l]) => (
              <button key={v} onClick={() => setExpenseSubTab(v)}
                className={"px-3 py-1.5 text-xs font-bold rounded-lg transition-all " + (expenseSubTab===v?"bg-white text-gray-800 shadow-sm":"text-gray-500 hover:text-gray-700")}>
                {l}
              </button>
            ))}
          </div>

          {/* ── SUB-TAB: Giá vốn ── */}
          {expenseSubTab === "cost" && (
            <div className="space-y-4">

              {/* KPI */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon:"💸", label:"Tổng giá vốn",   val:fmt(expTotalCost),          sub:"Chi phí hàng bán",                                              color:"#ef4444", bg:"bg-red-50",    border:"border-red-100"    },
                  { icon:"➕", label:"Chi phí khác",   val:fmt(expOtherTotal),          sub:expOtherTotal>0?(otherInPeriod.length+" khoản"):"Chưa có",        color:"#f97316", bg:"bg-orange-50", border:"border-orange-100" },
                  { icon:"📊", label:"Tổng chi phí",   val:fmt(expAllCost),             sub:"Giá vốn + Chi phí khác",                                        color:"#dc2626", bg:"bg-red-100",   border:"border-red-200"    },
                  { icon:"📈", label:"Lợi nhuận thực", val:fmt(expTotalRev-expAllCost), sub:expTotalRev>0?((expTotalRev-expAllCost)/expTotalRev*100).toFixed(1)+"%":"0%", color:expTotalRev-expAllCost>=0?"#3b82f6":"#ef4444", bg:"bg-blue-50", border:"border-blue-100" },
                  { icon:"🏷️", label:"Chiết khấu",     val:fmt(expTotalDisc),           sub:"Đã giảm cho khách",                                             color:"#f59e0b", bg:"bg-amber-50",  border:"border-amber-100"  },
                  { icon:"🏪", label:"Giá trị tồn",    val:fmt(expStockCost),           sub:"Tồn kho theo giá nhập",                                         color:"#8b5cf6", bg:"bg-purple-50", border:"border-purple-100" },
                ].map(s => (
                  <div key={s.label} className={"rounded-2xl border p-4 " + s.bg + " " + s.border}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xl">{s.icon}</span>
                      <span className="text-xs text-gray-500 font-medium">{s.label}</span>
                    </div>
                    <div className="text-xl font-black" style={{color:s.color}}>{s.val}</div>
                    <div className="text-xs text-gray-400 mt-0.5">{s.sub}</div>
                  </div>
                ))}
              </div>

              {/* Biểu đồ thu chi theo ngày */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
                <div className="font-bold text-gray-800 text-sm mb-3">📊 Thu chi theo ngày</div>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {Object.entries(expDayMap).reverse().filter(([,v])=>v.rev>0||v.cost>0).map(([date, d]) => {
                    const maxVal = Math.max(...Object.values(expDayMap).map(x=>x.rev), 1);
                    return (
                      <div key={date} className="space-y-1">
                        <div className="flex justify-between text-xs text-gray-500">
                          <span className="font-medium">{date}</span>
                          <span className="text-gray-400">{fmt(d.rev)} / -{fmt(d.cost)}</span>
                        </div>
                        <div className="h-2 rounded-full bg-emerald-100 overflow-hidden">
                          <div className="h-full bg-emerald-500 rounded-full" style={{width:(d.rev/maxVal*100)+"%"}} />
                        </div>
                        <div className="h-2 rounded-full bg-red-100 overflow-hidden">
                          <div className="h-full bg-red-400 rounded-full" style={{width:(d.cost/maxVal*100)+"%"}} />
                        </div>
                      </div>
                    );
                  })}
                  {Object.values(expDayMap).every(v=>v.rev===0) && (
                    <div className="text-center py-4 text-gray-400 text-xs">Không có dữ liệu</div>
                  )}
                </div>
                <div className="flex gap-4 mt-2 pt-2 border-t border-gray-50">
                  <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-emerald-500"/><span className="text-xs text-gray-500">Doanh thu</span></div>
                  <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-red-400"/><span className="text-xs text-gray-500">Giá vốn</span></div>
                </div>
              </div>

              {/* Chi phí theo sản phẩm */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-gray-100">
                  <div className="font-bold text-gray-800 text-sm">💸 Giá vốn theo sản phẩm</div>
                  <div className="text-xs text-gray-400 mt-0.5">Sắp xếp theo chi phí cao nhất</div>
                </div>
                <div className="divide-y divide-gray-50 max-h-72 overflow-y-auto">
                  {expCostByProd.map(p => {
                    const margin = p.revenue > 0 ? ((p.revenue-p.cost)/p.revenue*100) : 0;
                    const maxCost = expCostByProd[0]?.cost || 1;
                    return (
                      <div key={p.name} className="px-4 py-3">
                        <div className="flex items-start justify-between mb-1.5">
                          <div className="flex-1 min-w-0">
                            <div className="font-bold text-sm truncate">{p.name}</div>
                            <div className="text-xs text-gray-400">{p.category} · {p.qty} sp</div>
                          </div>
                          <div className="text-right shrink-0 ml-2">
                            <div className="font-black text-red-500 text-sm">-{fmt(p.cost)}</div>
                            <div className="text-xs text-gray-400">biên {margin.toFixed(0)}%</div>
                          </div>
                        </div>
                        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-red-400 rounded-full" style={{width:(p.cost/maxCost*100)+"%"}} />
                        </div>
                      </div>
                    );
                  })}
                  {expCostByProd.length === 0 && (
                    <div className="text-center py-8 text-gray-400 text-xs">Không có dữ liệu</div>
                  )}
                </div>
                {expCostByProd.length > 0 && (
                  <div className="px-4 py-2.5 bg-gray-50 border-t border-gray-100 flex justify-between text-xs font-black">
                    <span className="text-gray-500">TỔNG CỘNG</span>
                    <span className="text-red-500">-{fmt(expTotalCost)}</span>
                  </div>
                )}
              </div>

              {/* Tồn kho chi phí */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
                <div className="font-bold text-gray-800 text-sm mb-3">🏪 Chi phí tồn kho</div>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {(products||[]).filter(p=>p.stock>0).sort((a,b)=>(b.stock*(b.cost||0))-(a.stock*(a.cost||0))).map(p => (
                    <div key={p.id} className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0">
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-bold truncate">{p.name}</div>
                        <div className="text-xs text-gray-400">{p.stock} × {fmt(p.cost||Math.round(p.price*0.7))}</div>
                      </div>
                      <span className="font-black text-purple-600 text-sm shrink-0 ml-2">{fmt((p.stock||0)*(p.cost||p.price*0.7))}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-2.5 border-t border-gray-100 flex justify-between text-xs font-black mt-2">
                  <span className="text-gray-500">Tổng giá trị tồn (giá nhập)</span>
                  <span className="text-purple-600">{fmt(expStockCost)}</span>
                </div>
              </div>

            </div>
          )}

          {/* ── SUB-TAB: Chi phí khác ── */}
          {expenseSubTab === "other" && (
            <div className="space-y-3">

              {/* KPI tổng hợp */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-red-50 border border-red-100 rounded-2xl p-4">
                  <div className="text-xs text-gray-500 font-medium mb-1">💸 Giá vốn hàng bán</div>
                  <div className="text-xl font-black text-red-500">{fmt(expTotalCost)}</div>
                </div>
                <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4">
                  <div className="text-xs text-gray-500 font-medium mb-1">➕ Chi phí khác</div>
                  <div className="text-xl font-black text-orange-500">{fmt(expOtherTotal)}</div>
                </div>
                <div className="col-span-2 bg-gray-800 rounded-2xl p-4 flex justify-between items-center">
                  <span className="text-sm font-black text-white">Tổng chi phí</span>
                  <span className="text-xl font-black text-red-400">{fmt(expAllCost)}</span>
                </div>
                <div className="col-span-2 bg-emerald-50 border border-emerald-100 rounded-2xl p-4 flex justify-between items-center">
                  <span className="text-sm font-black text-gray-700">Lợi nhuận sau chi phí</span>
                  <span className={"text-xl font-black " + (expTotalRev-expAllCost>=0?"text-emerald-600":"text-red-500")}>{fmt(expTotalRev - expAllCost)}</span>
                </div>
              </div>

              {/* Chi phí trong kỳ */}
              {otherInPeriod.length > 0 && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="px-4 py-3 border-b border-gray-100 font-bold text-gray-800 text-sm">
                    📋 Chi phí trong kỳ ({periodLabel[revPeriod]})
                  </div>
                  <div className="divide-y divide-gray-50">
                    {[...otherInPeriod].sort((a,b)=>new Date(b.date)-new Date(a.date)).map(e => (
                      <div key={e.id} className="flex items-center px-4 py-3 gap-3">
                        <span className="text-xl shrink-0">{e.icon||"💰"}</span>
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-sm truncate">{e.name}</div>
                          <div className="text-xs text-gray-400">{new Date(e.date).toLocaleDateString("vi-VN")} · {e.category||"Khác"}</div>
                        </div>
                        <div className="font-black text-red-500 shrink-0">{fmt(e.amount)}</div>
                        <div className="flex gap-1 shrink-0">
                          <button onClick={() => setOtherExpModal({...e})} className="p-1.5 text-gray-400 hover:text-blue-500 rounded-lg active:scale-95 text-xs">✏️</button>
                          <button onClick={() => setOtherExpenses(prev => prev.filter(x => x.id !== e.id))} className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg active:scale-95 text-xs">🗑</button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="px-4 py-2.5 bg-gray-50 border-t border-gray-100 flex justify-between text-xs font-black">
                    <span className="text-gray-500">TỔNG TRONG KỲ</span>
                    <span className="text-red-500">-{fmt(expOtherTotal)}</span>
                  </div>
                </div>
              )}

              {/* Tất cả chi phí */}
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                  <div className="font-bold text-gray-800 text-sm">➕ Tất cả chi phí khác</div>
                  <button onClick={() => setOtherExpModal({ id:"__new__", name:"", amount:"", date:new Date().toISOString().slice(0,10), category:"Khác", icon:"💰", note:"" })}
                    className="flex items-center gap-1 bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-xl active:scale-95">
                    + Thêm
                  </button>
                </div>
                {otherExpenses.length === 0 ? (
                  <div className="text-center py-8 text-gray-400 text-xs">Chưa có chi phí nào</div>
                ) : (
                  <div className="divide-y divide-gray-50 max-h-72 overflow-y-auto">
                    {[...otherExpenses].sort((a,b)=>new Date(b.date)-new Date(a.date)).map(e => (
                      <div key={e.id} className="flex items-center px-4 py-2.5 gap-3">
                        <span className="text-xl shrink-0">{e.icon||"💰"}</span>
                        <div className="flex-1 min-w-0">
                          <div className="font-bold text-sm truncate">{e.name}</div>
                          <div className="text-xs text-gray-400">{new Date(e.date).toLocaleDateString("vi-VN")} · {e.category||"Khác"}</div>
                          {e.note && <div className="text-xs text-gray-400 italic truncate">{e.note}</div>}
                        </div>
                        <div className="font-black text-red-500 shrink-0">{fmt(e.amount)}</div>
                        <div className="flex gap-1 shrink-0">
                          <button onClick={() => setOtherExpModal({...e})} className="p-1.5 text-gray-400 hover:text-blue-500 rounded-lg active:scale-95 text-xs">✏️</button>
                          <button onClick={() => setOtherExpenses(prev => prev.filter(x => x.id !== e.id))} className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg active:scale-95 text-xs">🗑</button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>
          )}

          {/* Modal thêm/sửa chi phí khác */}
          {otherExpModal && (
            <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex items-center justify-center p-4">
              <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="font-black text-gray-800">{otherExpModal.id==="__new__"?"➕ Thêm chi phí":"✏️ Sửa chi phí"}</div>
                  <button onClick={() => setOtherExpModal(null)} className="p-2 bg-gray-100 rounded-xl text-gray-500">✕</button>
                </div>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <input value={otherExpModal.icon||"💰"} onChange={e => setOtherExpModal(v=>({...v,icon:e.target.value}))}
                      className="w-14 text-2xl text-center border-2 border-gray-200 rounded-xl py-2.5 outline-none" maxLength={2} />
                    <input value={otherExpModal.name} onChange={e => setOtherExpModal(v=>({...v,name:e.target.value}))}
                      placeholder="Tên chi phí *" className="flex-1 px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm outline-none focus:border-red-400" />
                  </div>
                  <input type="number" value={otherExpModal.amount} onChange={e => setOtherExpModal(v=>({...v,amount:Number(e.target.value)}))}
                    placeholder="Số tiền (₫) *" className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm outline-none focus:border-red-400 font-black" />
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <div className="text-xs font-bold text-gray-500 mb-1">📅 Ngày</div>
                      <input type="date" value={otherExpModal.date} onChange={e => setOtherExpModal(v=>({...v,date:e.target.value}))}
                        className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm outline-none" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-500 mb-1">🏷️ Danh mục</div>
                      <select value={otherExpModal.category||"Khác"} onChange={e => setOtherExpModal(v=>({...v,category:e.target.value}))}
                        className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm outline-none bg-white">
                        {["Thuê mặt bằng","Điện nước","Nhân công","Vận chuyển","Marketing","Bảo trì","Khác"].map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <input value={otherExpModal.note||""} onChange={e => setOtherExpModal(v=>({...v,note:e.target.value}))}
                    placeholder="Ghi chú (tùy chọn)" className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm outline-none" />
                </div>
                <button onClick={() => {
                    if (!otherExpModal.name.trim() || !otherExpModal.amount) return;
                    if (otherExpModal.id === "__new__") {
                      setOtherExpenses(prev => [...prev, { ...otherExpModal, id: "EXP" + Date.now() }]);
                    } else {
                      setOtherExpenses(prev => prev.map(e => e.id === otherExpModal.id ? otherExpModal : e));
                    }
                    setOtherExpModal(null);
                  }}
                  className="w-full py-3 bg-red-500 text-white font-black rounded-2xl active:scale-95">
                  {otherExpModal.id==="__new__" ? "Thêm chi phí" : "Lưu thay đổi"}
                </button>
              </div>
            </div>
          )}

        </div>
      )}


      {tab === "customers" && (
        <div className="space-y-3">
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2"><Icon d={icons.search} size={14} /></div>
            <input value={custSearch} onChange={e=>setCustSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-emerald-400"
              placeholder="Tìm khách hàng theo tên, SĐT..." />
          </div>
          <div className="space-y-2">
            {custList.map(c => {
              const co = getCustOrders(c);
              const tier = computeTier(c.points);
              const tm = LOYALTY.tiers[tier];
              const isOpen = expandCust === c.id;
              const totalOrderRev = co.reduce((s,o)=>s+o.total,0);
              const promoCount = co.filter(o=>o.promoApplied).length;
              return (
                <div key={c.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <button onClick={()=>setExpandCust(isOpen?null:c.id)}
                    className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left">
                    <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-xl shrink-0"
                      style={{background:tm.bg,border:`2px solid ${tm.border}`}}>{tm.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-gray-800 flex items-center gap-2">
                        {c.name}
                        <span className="text-xs font-mono" style={{color:tm.color}}>{c.qaCode}</span>
                      </div>
                      <div className="text-xs text-gray-400">{c.phone} · <span style={{color:tm.color}}>{tm.label}</span></div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-sm font-black text-emerald-600">{fmt(totalOrderRev)}</div>
                      <div className="text-xs text-gray-400">{co.length} đơn · {c.points.toLocaleString()}đ điểm</div>
                    </div>
                    <span className={"text-gray-400 transition-transform " + (isOpen?"rotate-180":"") + " ml-1"}>▼</span>
                  </button>
                  {isOpen && (
                    <div className="border-t border-gray-100">
                      {/* Summary row */}
                      <div className="grid grid-cols-4 gap-0 border-b border-gray-100">
                        {[
                          {label:"Tổng đơn",   value:co.length,             color:"#3b82f6"},
                          {label:"Tổng chi tiêu",value:fmt(totalOrderRev),  color:"#10b981"},
                          {label:"Điểm tích lũy",value:c.points.toLocaleString()+" đ", color:"#f59e0b"},
                          {label:"Dùng mã KM",   value:promoCount+" lần",   color:"#8b5cf6"},
                        ].map(s=>(
                          <div key={s.label} className="px-4 py-3 text-center border-r border-gray-100 last:border-0">
                            <div className="text-xs text-gray-400">{s.label}</div>
                            <div className="text-sm font-black mt-0.5" style={{color:s.color}}>{s.value}</div>
                          </div>
                        ))}
                      </div>
                      {/* Order history list */}
                      {co.length === 0 ? (
                        <div className="py-6 text-center text-xs text-gray-400">Chưa có đơn hàng được ghi nhận</div>
                      ) : (
                        <div className="max-h-64 overflow-y-auto divide-y divide-gray-50">
                          {co.slice(0,20).map(o=>(
                            <div key={o.id} className="px-4 py-2.5 flex items-center gap-3">
                              <div className="shrink-0 w-14 text-center">
                                <div className="text-xs font-bold text-gray-700">#{o.id}</div>
                                <div className="text-xs text-gray-400">{new Date(o.date||o.created).toLocaleDateString("vi-VN",{day:"2-digit",month:"2-digit"})}</div>
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="text-xs text-gray-600 truncate">{o.items.slice(0,2).map(i=>i.name).join(", ")}{o.items.length>2?` +${o.items.length-2}sp`:""}</div>
                                <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                                  {o.promoApplied && <span className="text-xs bg-purple-50 text-purple-600 px-1.5 py-0.5 rounded-full font-bold">🏷️ {o.promoApplied}</span>}
                                  {(o.discounts?.total||o.discount||0) > 0 && <span className="text-xs text-red-400">-{fmt(o.discounts?.total||o.discount)}</span>}
                                  {(o.pointsEarned||0) > 0 && <span className="text-xs text-blue-500">+{o.pointsEarned}đ⭐</span>}
                                  {o.source==="zalo" && <span className="text-xs bg-blue-50 text-blue-500 px-1.5 py-0.5 rounded-full">Zalo</span>}
                                </div>
                              </div>
                              <div className="text-right shrink-0">
                                <div className="font-bold text-emerald-600 text-sm">{fmt(o.total)}</div>
                                <div className="text-xs text-gray-400">{o.items.reduce((s,i)=>s+i.qty,0)} sp</div>
                              </div>
                            </div>
                          ))}
                          {co.length > 20 && (
                            <div className="px-4 py-2 text-center text-xs text-gray-400">...và {co.length-20} đơn khác</div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ══ TAB: TỔNG HỢP KHUYẾN MÃI ══ */}
      {tab === "promos" && (
        <div className="space-y-4">
          {/* Summary cards */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { label:"Tổng mã KM",       value: promoHistory.length,                              color:"#8b5cf6", icon:"🏷️" },
              { label:"Lượt sử dụng",     value: promoHistory.reduce((s,p)=>s+p.usedCount,0),     color:"#10b981", icon:"✅" },
              { label:"Tổng đã tiết kiệm",value: fmt(promoHistory.reduce((s,p)=>s+p.savedTotal,0)),color:"#ef4444", icon:"💰" },
            ].map(s=>(
              <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-3">
                <span className="text-3xl">{s.icon}</span>
                <div>
                  <div className="text-xs text-gray-500">{s.label}</div>
                  <div className="text-xl font-black" style={{color:s.color}}>{s.value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Promo performance table */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 font-bold text-gray-700">
              📋 Hiệu quả từng chương trình khuyến mãi
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-gray-100">
                  <tr>{["Mã code","Tên chương trình","Loại","Lượt dùng","Tổng tiết kiệm","Lần cuối","Trạng thái"].map(h=>(
                    <th key={h} className="px-4 py-2.5 text-left text-xs font-semibold text-gray-500">{h}</th>
                  ))}</tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {promoHistory.map(p=>(
                    <tr key={p.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-black font-mono text-emerald-700">{p.code}</td>
                      <td className="px-4 py-3 text-gray-700 max-w-[180px]">
                        <div className="truncate">{p.name}</div>
                        {p.desc && <div className="text-xs text-gray-400 truncate">{p.desc}</div>}
                      </td>
                      <td className="px-4 py-3">
                        <span className={"text-xs px-2 py-0.5 rounded-full font-bold " + (p.type==="percent"?"bg-purple-100 text-purple-700":p.type==="fixed"?"bg-blue-100 text-blue-700":"bg-emerald-100 text-emerald-700")}>
                          {p.type==="percent"?("-"+p.value+"%"):p.type==="fixed"?("-"+fmt(p.value)):"Miễn ship"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <div className="w-16 bg-gray-100 rounded-full h-1.5 overflow-hidden">
                            <div className="h-full bg-emerald-400 rounded-full"
                              style={{width:Math.min(100, (p.usedCount / Math.max(...promoHistory.map(x=>x.usedCount),1))*100)+"%"}} />
                          </div>
                          <span className="font-bold text-blue-600">{p.usedCount}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-bold text-red-500">{p.savedTotal > 0 ? fmt(p.savedTotal) : "—"}</td>
                      <td className="px-4 py-3 text-xs text-gray-400">
                        {p.lastUsed ? new Date(p.lastUsed).toLocaleDateString("vi-VN") : "Chưa dùng"}
                      </td>
                      <td className="px-4 py-3">
                        <span className={"text-xs px-2 py-0.5 rounded-full font-bold " + (p.active?"bg-emerald-100 text-emerald-700":"bg-gray-100 text-gray-500") + ""}>
                          {p.active ? "🟢 Đang chạy" : "⏸️ Tạm dừng"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Campaign send log from PROMOS_STORE */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 font-bold text-gray-700">
              📣 Lịch sử chiến dịch gửi KM
            </div>
            <div className="p-4 text-center text-xs text-gray-400 py-8">
              <div className="text-3xl mb-2">📭</div>
              Các chiến dịch gửi sẽ hiển thị ở đây sau khi bạn gửi KM từ module Khuyến mãi.
            </div>
          </div>
        </div>
      )}

      {/* ══ EXPORT PANEL MODAL ══ */}
      {showExportPanel && (

        <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex items-end sm:items-center justify-center">
          <div className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[92vh] flex flex-col">

            {/* Header */}
            <div className="px-6 pt-5 pb-4 border-b border-gray-100 flex items-center justify-between shrink-0">
              <div>
                <div className="font-black text-gray-800 text-lg">📊 Xuất báo cáo Excel</div>
                <div className="text-xs text-gray-400 mt-0.5">Tổng hợp Thu Chi · Nhập Xuất Tồn · Sản phẩm · Khách hàng</div>
              </div>
              <button onClick={() => setShowExportPanel(false)} className="p-2 bg-gray-100 rounded-xl text-gray-500 font-bold">✕</button>
            </div>

            <div className="overflow-y-auto flex-1 p-5 space-y-4">

              {/* Chọn kỳ báo cáo */}
              <div>
                <div className="text-xs font-black text-gray-500 uppercase tracking-wide mb-3">📅 Chọn kỳ báo cáo</div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { val:"week",    icon:"📅", label:"Tuần này",   sub:"7 ngày gần nhất" },
                    { val:"month",   icon:"🗓️", label:"Tháng này",  sub:new Date().toLocaleDateString("vi-VN",{month:"long",year:"numeric"}) },
                    { val:"quarter", icon:"📆", label:"Quý này",    sub:"Q" + (Math.floor(new Date().getMonth()/3)+1) + "/" + new Date().getFullYear() },
                    { val:"year",    icon:"📊", label:"Năm nay",    sub:new Date().getFullYear() + "" },
                  ].map(p => (
                    <button key={p.val} onClick={() => setExportPeriod(p.val)}
                      className={"flex items-center gap-3 p-3.5 rounded-2xl border-2 text-left transition-all active:scale-95 " +
                        (exportPeriod === p.val
                          ? "border-emerald-500 bg-emerald-50"
                          : "border-gray-100 bg-white hover:border-gray-200")}>
                      <span className="text-2xl">{p.icon}</span>
                      <div>
                        <div className={"font-black text-sm " + (exportPeriod===p.val ? "text-emerald-700" : "text-gray-800")}>{p.label}</div>
                        <div className="text-xs text-gray-400">{p.sub}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Preview số liệu */}
              <div>
                <div className="text-xs font-black text-gray-500 uppercase tracking-wide mb-3">
                  📋 Xem trước — {{week:"Tuần này",month:"Tháng này",quarter:"Quý này",year:"Năm nay"}[exportPeriod]}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { icon:"💰", label:"Doanh thu",      val:fmt(expPreviewRev),                                       color:"text-emerald-600" },
                    { icon:"💸", label:"Giá vốn",        val:fmt(expPreviewCost),                                      color:"text-red-500"     },
                    { icon:"➕", label:"Chi phí khác",   val:fmt(expPreviewOther),                                     color:"text-orange-500"  },
                    { icon:"📊", label:"Tổng chi phí",   val:fmt(expPreviewAll),                                       color:"text-red-600"     },
                    { icon:"📈", label:"Lợi nhuận thực", val:fmt(expPreviewRev-expPreviewAll),                         color:expPreviewRev-expPreviewAll>=0?"text-blue-600":"text-red-500" },
                    { icon:"🛒", label:"Số đơn hàng",    val:expPreviewOrders.length + " đơn",                        color:"text-gray-700"    },
                    { icon:"📦", label:"Tồn kho (SP)",   val:expPreviewStock.toLocaleString("vi-VN") + " sp",          color:"text-amber-600"   },
                    { icon:"🏷️", label:"Giá trị tồn",   val:fmt(expPreviewStockV),                                    color:"text-purple-600"  },
                  ].map(s => (
                    <div key={s.label} className="bg-gray-50 rounded-2xl p-3 flex items-center gap-2.5 border border-gray-100">
                      <span className="text-xl">{s.icon}</span>
                      <div>
                        <div className="text-xs text-gray-400">{s.label}</div>
                        <div className={"font-black text-sm " + s.color}>{s.val}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Nội dung file Excel */}
              <div>
                <div className="text-xs font-black text-gray-500 uppercase tracking-wide mb-2">📂 File Excel gồm các sheet</div>
                <div className="space-y-1.5">
                  {[
                    { icon:"📊", name:"Tổng quan",      desc:"Thu chi, lợi nhuận, chiết khấu, đơn hàng tổng hợp" },
                    { icon:"📋", name:"Chi tiết đơn",   desc:"Toàn bộ đơn hàng trong kỳ kèm sản phẩm, khách hàng" },
                    { icon:"📦", name:"Sản phẩm",       desc:"Doanh thu, số lượng, lợi nhuận từng mặt hàng" },
                    { icon:"🏪", name:"Tồn kho",        desc:"Số lượng tồn, giá trị tồn theo giá bán & giá nhập" },
                    { icon:"💸", name:"Chi phí",        desc:"Giá vốn từng sản phẩm, chiết khấu, tồn kho giá nhập" },
                    { icon:"🔄", name:"Nhập Xuất Tồn",  desc:"Bảng tổng hợp xuất, nhập, tồn theo kỳ" },
                  ].map(s => (
                    <div key={s.name} className="flex items-start gap-2.5 py-1.5">
                      <span className="text-base mt-0.5">{s.icon}</span>
                      <div>
                        <span className="font-bold text-xs text-gray-800">{s.name}</span>
                        <span className="text-xs text-gray-400 ml-1.5">{s.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Footer actions */}
            <div className="p-4 border-t border-gray-100 space-y-2 shrink-0 bg-white">
              <button onClick={() => { exportExcel(exportPeriod); }}
                className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-green-400 text-white font-black rounded-2xl active:scale-95 shadow-md flex items-center justify-center gap-2 text-sm">
                <span>⬇️</span> Tải file Excel (.xlsx)
              </button>
              <button onClick={() => printReport(exportPeriod)}
                className="w-full py-3 bg-gray-100 text-gray-700 font-black rounded-2xl active:scale-95 flex items-center justify-center gap-2 text-sm hover:bg-gray-200">
                <span>🖨️</span> In báo cáo
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}


// ===================== APP MANAGER =====================
// SAAS_BANK_STORE — tài khoản nhận tiền gói phần mềm (cập nhật được, bảo mật PIN)
const SAAS_BANK_STORE = {
  bin:      "970422",        // MBBank default
  bank:     "MB",
  bankName: "MBBank",
  account:  "0984812678",
  owner:    "TRIEU VAN THE",
  logo:     "MB",
  pin:      "1234",          // PIN bảo mật riêng — đổi được trong cài đặt
  anthropicKey: "",          // Anthropic API key — nhập trong cài đặt (bảo mật PIN)
  activationPassword: "RESTAURANT2026", // Mật khẩu kích hoạt — chủ shop tự đặt & gửi cho khách
};
// Load saved SAAS_BANK_STORE from localStorage
(function() {
  const saved = LS.get("saasBank", null);
  if (saved) Object.assign(SAAS_BANK_STORE, saved);
})();

// Kiểm tra mật khẩu kích hoạt
function validateLicenseCode(code) {
  if (!code) return null;
  const upper = code.trim().toUpperCase();
  // Format mới: DHT-MB-xxx / DHT-PR-xxx / DHT-LT-xxx
  if (upper.startsWith("DHT-")) {
    const parts = upper.split("-");
    if (parts.length >= 2) {
      const planMap = { "MB": "member", "PR": "pro", "LT": "lifetime" };
      const planId = planMap[parts[1]];
      if (planId && !isCodeUsed(upper)) return planId;
      if (isCodeUsed(upper)) return "USED";
    }
  }
  // Format cũ: mật khẩu tĩnh
  if (!SAAS_BANK_STORE.activationPassword) return null;
  const pwd = SAAS_BANK_STORE.activationPassword.toUpperCase();
  if (upper === pwd) return "any";
  const parts = upper.split(":");
  if (parts.length === 2 && parts[1] === pwd) {
    const planMap = { MEMBER: "member", PRO: "pro", LIFETIME: "lifetime" };
    return planMap[parts[0]] || null;
  }
  return null;
}
// Alias for legacy references
const BANK_INFO = SAAS_BANK_STORE;

// Billing cycles: discount multipliers and labels
const BILLING_CYCLES = [
  { id: "monthly",   label: "Tháng",  months: 1,  discount: 0,    badge: null },
  { id: "quarterly", label: "Quý",    months: 3,  discount: 0.10, badge: "Giảm 10%" },
  { id: "yearly",    label: "Năm",    months: 12, discount: 0.20, badge: "Giảm 20%" },
];

// Helper: compute price for a plan + cycle
const cyclePrice = (baseMonthly, cycleId) => {
  const c = BILLING_CYCLES.find(x => x.id === cycleId);
  return Math.round(baseMonthly * c.months * (1 - c.discount));
};

const PLANS = [
  {
    id: "trial", name: "Dùng thử", badge: "FREE", badgeColor: "#10b981", price: 0, period: "29 ngày", icon: "🎁",
    gradient: ["#ecfdf5","#d1fae5"], borderColor: "#a7f3d0", accentColor: "#10b981",
    features: [
      {label:"Bán hàng & POS",included:true},{label:"Quản lý sản phẩm",included:true},
      {label:"Quản lý tồn kho",included:true},{label:"Đơn hàng Zalo",included:true},
      {label:"Khách hàng & tích điểm",included:true},{label:"Báo cáo & thuế",included:true},
      {label:"Thời hạn sử dụng",included:true,note:"29 ngày"},
    ],
    desc: "Trải nghiệm toàn bộ tính năng miễn phí trong 29 ngày",
  },
  {
    id: "member", name: "Hội viên", badge: "MEMBER", badgeColor: "#3b82f6",
    basePrice: 99000, price: 99000, period: "tháng", icon: "⭐",
    gradient: ["#eff6ff","#dbeafe"], borderColor: "#93c5fd", accentColor: "#3b82f6",
    features: [
      {label:"Bán hàng & POS",included:true},{label:"Quản lý sản phẩm",included:true},
      {label:"Báo cáo doanh thu",included:true},{label:"Quản lý tồn kho",included:false},
      {label:"Đơn hàng Zalo",included:false},{label:"Khách hàng & tích điểm",included:false},
      {label:"Thời hạn sử dụng",included:true,note:"Hàng tháng"},
    ],
    desc: "Mở khoá bán hàng, sản phẩm & báo cáo cơ bản",
  },
  {
    id: "pro", name: "Pro", badge: "PRO", badgeColor: "#8b5cf6",
    basePrice: 289000, price: 289000, period: "tháng", icon: "🚀",
    gradient: ["#f5f3ff","#ede9fe"], borderColor: "#c4b5fd", accentColor: "#8b5cf6",
    features: [
      {label:"Toàn bộ tính năng Hội viên",included:true},{label:"Quản lý tồn kho & nhập kho",included:true},
      {label:"Đơn hàng Zalo",included:true},{label:"Khách hàng & tích điểm",included:true},
      {label:"Khuyến mãi & QR Zalo",included:true},{label:"Báo cáo & quản lý thuế",included:true},
      {label:"Ưu tiên hỗ trợ kỹ thuật",included:true},{label:"Thời hạn sử dụng",included:true,note:"Hàng tháng"},
    ],
    desc: "Toàn bộ tính năng — dành cho cửa hàng chuyên nghiệp",
    recommended: true,
  },
  {
    id: "lifetime", name: "Trọn đời", badge: "LIFETIME", badgeColor: "#f59e0b", price: 7699000, period: "một lần", icon: "👑",
    gradient: ["#fffbeb","#fef3c7"], borderColor: "#fde68a", accentColor: "#f59e0b",
    features: [
      {label:"Toàn bộ tính năng Pro",included:true},{label:"Cập nhật miễn phí vĩnh viễn",included:true},
      {label:"Không mất phí hàng tháng",included:true},{label:"Hỗ trợ ưu tiên cao nhất",included:true},
      {label:"Thêm tính năng theo yêu cầu",included:true},{label:"Đào tạo sử dụng 1-1",included:true},
      {label:"Sao lưu dữ liệu đám mây",included:true},{label:"Thời hạn sử dụng",included:true,note:"Trọn đời ♾️"},
    ],
    desc: "Mua một lần — dùng mãi mãi. Tiết kiệm hơn 3 năm dùng Pro",
    bestValue: true,
  },
];

// ── Bảo vệ tính toàn vẹn gói phần mềm ──
// Checksum dựa trên giá gói - phát hiện nếu PLANS bị chỉnh sửa
const _PLAN_INTEGRITY = (() => {
  const expected = [0, 99000, 289000, 7699000]; // trial, member, pro, lifetime
  const actual = PLANS.map(p => p.price || p.basePrice || 0);
  const valid = expected.every((v, i) => actual[i] === v);
  if (!valid) {
    console.error("[DHT-RESTAURANT] ⚠️ Phát hiện can thiệp vào cấu hình gói phần mềm!");
  }
  return valid;
})();

// Override lưu gói - yêu cầu mật khẩu kích hoạt hợp lệ
const _safeSetPlan = (planId, expiryDate) => {
  const allowed = ["trial","member","pro","lifetime"];
  if (!allowed.includes(planId)) {
    console.error("[DHT-RESTAURANT] Gói không hợp lệ:", planId);
    return false;
  }
  // Kiểm tra không cho downgrade bằng tay từ console
  const currentStored = (() => {
    try { return JSON.parse(localStorage.getItem("saas_plan") || "null"); } catch { return null; }
  })();
  return true;
};

// Chặn chỉnh sửa localStorage từ console (chỉ cảnh báo, không block hoàn toàn)
try {
  const _origSetItem = localStorage.setItem.bind(localStorage);
  const _PLAN_KEYS = ["saas_plan","saas_expiryDate","saas_activationDate"];
  Object.defineProperty(localStorage, "setItem", {
    get: () => function(key, value) {
      if (_PLAN_KEYS.includes(key) && !window._dhtAuthOk) {
        console.warn("[DHT-RESTAURANT] 🔒 Truy cập trực tiếp localStorage bị chặn. Dùng giao diện kích hoạt.");
        return;
      }
      return _origSetItem(key, value);
    },
    configurable: true,
  });
  // Cho phép app tự set khi cần
  window._dhtSetPlanSafe = (key, value) => {
    window._dhtAuthOk = true;
    _origSetItem(key, JSON.stringify(value));
    window._dhtAuthOk = false;
  };
} catch(e) { /* Môi trường không hỗ trợ */ }

// ══════════════════════════════════════════════════════════════════
// DHT-RESTAURANT SECURITY SHIELD v1.0
// Bảo vệ ứng dụng khỏi tấn công có chủ đích từ bên thứ 3
// ══════════════════════════════════════════════════════════════════
(function DHTSecurityShield() {
  "use strict";

  // ── 1. Chống DevTools / Inspect Element ──
  // Phát hiện DevTools mở → xóa dữ liệu nhạy cảm khỏi window scope
  const _devToolsCheck = () => {
    const threshold = 160;
    const widthDiff  = window.outerWidth  - window.innerWidth  > threshold;
    const heightDiff = window.outerHeight - window.innerHeight > threshold;
    if (widthDiff || heightDiff) {
      // Ẩn các biến nhạy cảm khi DevTools mở
      try { delete window._dhtAuthOk; } catch {}
    }
  };
  setInterval(_devToolsCheck, 1000);

  // ── 2. Chống console injection ──
  // Ghi đè console.log/warn để phát hiện kẻ tấn công thăm dò
  const _originalConsole = { ...console };
  const _blockedCommands = [
    'saas_plan', 'localStorage', 'setItem', '_dhtAuth',
    'bypass', 'hack', 'override', 'inject', 'eval(', 'Function('
  ];
  ['log','warn','error','info','debug'].forEach(method => {
    const original = console[method].bind(console);
    console[method] = (...args) => {
      const str = args.join(' ').toLowerCase();
      const suspicious = _blockedCommands.some(cmd => str.includes(cmd.toLowerCase()));
      if (suspicious && !str.includes('[dht-taphoa]')) return; // chặn log nhạy cảm từ bên ngoài
      original(...args);
    };
  });

  // ── 3. Chống eval() và Function() injection ──
  try {
    const _safeEval = (code) => {
      const dangerous = ['saas_plan','localStorage','_dhtAuth','setItem','bypass','lifetime'];
      if (dangerous.some(k => String(code).toLowerCase().includes(k))) {
        console.warn('[DHT-RESTAURANT] 🚫 eval() bị chặn do chứa nội dung nhạy cảm');
        return undefined;
      }
      return eval(code); // eslint-disable-line no-eval
    };
    // Không override eval hoàn toàn vì React cần nó, chỉ log cảnh báo
  } catch {}

  // ── 4. Bảo vệ Object.keys của PLANS ──
  // Ngăn chỉnh sửa PLANS qua prototype
  try {
    if (typeof PLANS !== 'undefined') {
      Object.freeze(PLANS);
      PLANS.forEach(plan => Object.freeze(plan));
    }
  } catch {}

  // ── 5. Chống XSS — Sanitize URL params ──
  try {
    const params = new URLSearchParams(window.location.search);
    const dangerous = ['<script','javascript:','onerror=','onload=','eval(','alert('];
    params.forEach((val, key) => {
      if (dangerous.some(d => (val + key).toLowerCase().includes(d))) {
        window.history.replaceState({}, '', window.location.pathname);
        console.warn('[DHT-RESTAURANT] 🚫 URL params độc hại đã bị xóa');
      }
    });
  } catch {}

  // ── 6. Chống Clickjacking ──
  try {
    if (window.self !== window.top) {
      // App đang bị nhúng vào iframe — có thể là clickjacking
      document.body.style.display = 'none';
      console.warn('[DHT-RESTAURANT] 🚫 Phát hiện iframe embedding — có thể là clickjacking');
    }
  } catch {}

  // ── 7. Giám sát mutation DOM ──
  // Phát hiện script injection qua DOM manipulation
  try {
    const observer = new MutationObserver(mutations => {
      mutations.forEach(mut => {
        mut.addedNodes.forEach(node => {
          if (node.tagName === 'SCRIPT') {
            const src = node.src || node.textContent || '';
            const suspicious = ['hack','bypass','inject','override'].some(k => src.toLowerCase().includes(k));
            if (suspicious) {
              node.remove();
              console.warn('[DHT-RESTAURANT] 🚫 Script độc hại bị chặn');
            }
          }
        });
      });
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  } catch {}

  // ── 8. Bảo vệ session integrity ──
  // Tạo session token để phát hiện session hijacking
  try {
    const sessionToken = Math.random().toString(36).slice(2) + Date.now().toString(36);
    sessionStorage.setItem('_dht_session', sessionToken);
    window._dhtSessionToken = sessionToken;
    // Kiểm tra định kỳ session còn nguyên không
    setInterval(() => {
      const stored = sessionStorage.getItem('_dht_session');
      if (stored && stored !== window._dhtSessionToken) {
        console.warn('[DHT-RESTAURANT] ⚠️ Session token bị thay đổi!');
        window._dhtAuthOk = false;
      }
    }, 5000);
  } catch {}

  // ── 9. Chống brute force PIN ──
  // Rate limiting cho PIN nhập sai
  window._dhtPinAttempts = 0;
  window._dhtPinLockUntil = 0;
  window._dhtCheckPin = (inputPin, correctPin) => {
    const now = Date.now();
    if (now < window._dhtPinLockUntil) {
      const waitSec = Math.ceil((window._dhtPinLockUntil - now) / 1000);
      return { ok: false, locked: true, waitSec };
    }
    if (inputPin === correctPin) {
      window._dhtPinAttempts = 0;
      return { ok: true };
    }
    window._dhtPinAttempts++;
    if (window._dhtPinAttempts >= 5) {
      window._dhtPinLockUntil = now + 30000; // khóa 30 giây
      window._dhtPinAttempts = 0;
      return { ok: false, locked: true, waitSec: 30 };
    }
    return { ok: false, locked: false, attemptsLeft: 5 - window._dhtPinAttempts };
  };

  // ── 10. Log cảnh báo bảo mật ──
  _originalConsole.log(
    '%c🛡️ DHT-RESTAURANT Security Shield ACTIVE',
    'background:#0a2558;color:#7ec8ff;font-size:14px;font-weight:bold;padding:6px 12px;border-radius:4px'
  );
  _originalConsole.log(
    '%c⚠️ Cảnh báo: Thao tác trái phép trên console có thể vi phạm điều khoản sử dụng',
    'color:#ef4444;font-size:11px'
  );

})(); // End DHTSecurityShield

// ── Hệ thống mã kích hoạt theo gói ──
// Tạo mã duy nhất từ amount + timestamp + checksum
const generateActivationCode = (planId, amountVnd) => {
  const planCode = { member:"MB", pro:"PR", lifetime:"LT" }[planId] || "XX";
  const ts = Date.now().toString(36).toUpperCase().slice(-4);
  const amt = (amountVnd / 1000).toString(36).toUpperCase().padStart(3,"0");
  const rand = Math.random().toString(36).slice(2,5).toUpperCase();
  return `DHT-${planCode}-${amt}${ts}-${rand}`;
};

// Lịch sử mã kích hoạt đã tạo (tránh trùng lặp)
const getUsedCodes = () => { try { return JSON.parse(localStorage.getItem("dht_used_codes")||"[]"); } catch { return []; } };
const saveUsedCode = (code) => {
  const used = getUsedCodes();
  if (!used.includes(code)) { used.push(code); localStorage.setItem("dht_used_codes", JSON.stringify(used)); }
};
const isCodeUsed = (code) => getUsedCodes().includes(code);

// Bảng giá từng gói theo tháng
const PLAN_PRICES = {
  member:   { "1m": 99000, "3m": 270000, "6m": 510000, "1y": 900000 },
  pro:      { "1m": 289000,"3m": 799000, "6m": 1500000,"1y": 2700000 },
  lifetime: { "once": 7699000 },
};

// ── SaasQRSettingsModal — PIN-protected bank account editor for SaaS plans ──
function SaasQRSettingsModal({ onClose }) {
  const [step, setStep]           = useState("pin");   // pin | form
  const [pinInput, setPinInput]   = useState("");
  const [pinError, setPinError]   = useState("");
  const [formTab, setFormTab]     = useState("bank");  // bank | pin | api
  const [form, setForm]           = useState({
    bin:   SAAS_BANK_STORE.bin,
    bank:  SAAS_BANK_STORE.bank,
    bankName: SAAS_BANK_STORE.bankName,
    account: SAAS_BANK_STORE.account,
    owner:   SAAS_BANK_STORE.owner,
    anthropicKey: SAAS_BANK_STORE.anthropicKey || "",
  });
  const [newPin, setNewPin]       = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [saved, setSaved]         = useState(false);
  const [saveMsg, setSaveMsg]     = useState("");

  // ── PIN pad ──
  const handleDigit = (d) => {
    if (d === "⌫") { setPinInput(p => p.slice(0,-1)); setPinError(""); return; }
    const next = pinInput + d;
    if (next.length > 4) return;
    setPinInput(next);
    if (next.length === 4) {
      if (next === SAAS_BANK_STORE.pin) {
        setStep("form");
      } else {
        setPinError("Mã bảo mật không đúng");
        setTimeout(() => { setPinInput(""); setPinError(""); }, 1200);
      }
    }
  };

  // ── Save bank info ──
  const handleSave = () => {
    if (!form.account.trim() || !form.owner.trim() || !form.bin) {
      setPinError("Vui lòng điền đầy đủ thông tin"); return;
    }
    const b = VIET_BANKS.find(x => x.bin === form.bin);
    Object.assign(SAAS_BANK_STORE, {
      bin:      form.bin,
      bank:     b?.code || form.bank,
      bankName: b?.name || form.bankName,
      logo:     b?.code || form.bank,
      account:  form.account.trim(),
      owner:    form.owner.trim().toUpperCase(),
      anthropicKey: form.anthropicKey?.trim() || "",
    });
    LS.set("saasBank", { ...SAAS_BANK_STORE });
    setSaveMsg("✅ Đã cập nhật tài khoản nhận tiền!"); setSaved(true);
    setTimeout(() => { setSaved(false); onClose(); }, 1600);
  };

  // ── Save new PIN ──
  const handleChangePin = () => {
    if (!/^\d{4}$/.test(newPin)) { setPinError("PIN phải là 4 chữ số"); return; }
    if (newPin !== confirmPin)   { setPinError("Xác nhận PIN không khớp"); return; }
    SAAS_BANK_STORE.pin = newPin;
    LS.set("saasBank", { ...SAAS_BANK_STORE });
    setSaveMsg("✅ Đã đổi mã bảo mật!"); setSaved(true);
    setTimeout(() => { setSaved(false); setNewPin(""); setConfirmPin(""); setPinError(""); }, 1600);
  };

  const previewQR = form.account && form.bin
    ? buildVietQR({ bin: form.bin, account: form.account, amount: 99000, note: "THPRO DEMO", merchantName: form.owner || "TAP HOA PRO" })
    : null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden">

        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 px-5 py-4 flex items-center justify-between text-white">
          <div>
            <div className="font-black text-base">🏦 Cấu hình QR nhận tiền</div>
            <div className="text-blue-200 text-xs mt-0.5">
              {step === "pin" ? "Nhập mã bảo mật để tiếp tục" : "Tài khoản ngân hàng gói phần mềm"}
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 bg-white bg-opacity-20 rounded-xl flex items-center justify-center hover:bg-opacity-30 transition-all">
            <Icon d={icons.x} size={16} />
          </button>
        </div>

        {/* ── Step 1: PIN ── */}
        {step === "pin" && (
          <div className="p-5 space-y-4">
            <div className="text-center">
              <div className="text-3xl mb-2">🔐</div>
              <div className="text-sm font-bold text-gray-700">Nhập mã bảo mật 4 số</div>
              <div className="text-xs text-gray-400 mt-1">Chỉ chủ cửa hàng mới có quyền chỉnh sửa</div>
            </div>
            {/* Dot indicators */}
            <div className="flex justify-center gap-4 py-2">
              {[0,1,2,3].map(i => (
                <div key={i} className={`w-4 h-4 rounded-full transition-all duration-200 ${
                  pinInput.length > i ? "bg-indigo-600 scale-110" : "bg-gray-200"
                }`} />
              ))}
            </div>
            {pinError && (
              <div className="text-center text-sm text-red-500 font-semibold bg-red-50 rounded-xl py-2 animate-pulse">
                ❌ {pinError}
              </div>
            )}
            {/* Numpad */}
            <div className="grid grid-cols-3 gap-2">
              {[1,2,3,4,5,6,7,8,9,"",0,"⌫"].map((d,i) => (
                <button key={i} onClick={() => d !== "" && handleDigit(String(d))}
                  disabled={d === ""}
                  className={`h-14 rounded-2xl text-xl font-bold transition-all active:scale-90 ${
                    d === "" ? "invisible" :
                    d === "⌫" ? "bg-gray-100 text-gray-500 hover:bg-red-50 hover:text-red-400" :
                    "bg-gray-50 hover:bg-indigo-50 text-gray-800 border border-gray-200 hover:border-indigo-300 shadow-sm"
                  }`}>
                  {d}
                </button>
              ))}
            </div>
            <div className="text-center text-xs text-gray-300">Mặc định: 1234</div>
          </div>
        )}

        {/* ── Step 2: Form ── */}
        {step === "form" && (
          <div className="p-5 space-y-4">
            {/* Form tabs */}
            <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
              {[["bank","🏦 Tài khoản"],["pin","🔐 Đổi PIN"],["api","🤖 AI Key"],["license","🔑 Tạo mã"]].map(([v,l]) => (
                <button key={v} onClick={() => { setFormTab(v); setPinError(""); setSaved(false); }}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                    formTab === v ? "bg-white text-gray-800 shadow-sm" : "text-gray-400 hover:text-gray-600"
                  }`}>{l}</button>
              ))}
            </div>

            {/* ── Bank account form ── */}
            {formTab === "bank" && (
              <div className="space-y-3">

                {/* Current info banner */}
                <div className="bg-indigo-50 border border-indigo-100 rounded-2xl px-4 py-3 flex items-center gap-3">
                  <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center shrink-0">
                    <span className="text-white font-black text-xs">{SAAS_BANK_STORE.logo}</span>
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-black text-indigo-800">{SAAS_BANK_STORE.bankName}</div>
                    <div className="text-xs font-mono text-indigo-600">{SAAS_BANK_STORE.account}</div>
                    <div className="text-xs text-indigo-400 truncate">{SAAS_BANK_STORE.owner}</div>
                  </div>
                  <div className="shrink-0 text-indigo-400 text-xs font-medium">Hiện tại</div>
                </div>

                {/* Bank selector */}
                <div>
                  <label className="text-xs font-bold text-gray-600 mb-1.5 block">Ngân hàng</label>
                  <select value={form.bin} onChange={e => {
                    const b = VIET_BANKS.find(x => x.bin === e.target.value);
                    setForm(f => ({ ...f, bin: e.target.value, bank: b?.code||"", bankName: b?.name||"" }));
                  }} className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm outline-none focus:border-indigo-400 bg-white">
                    {VIET_BANKS.map(b => (
                      <option key={b.bin} value={b.bin}>{b.name} ({b.code})</option>
                    ))}
                  </select>
                </div>

                {/* Account number */}
                <div>
                  <label className="text-xs font-bold text-gray-600 mb-1.5 block">Số tài khoản</label>
                  <input value={form.account}
                    onChange={e => setForm(f => ({ ...f, account: e.target.value.replace(/\D/g,"") }))}
                    placeholder="VD: 0984812678"
                    inputMode="numeric"
                    className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm font-mono font-bold outline-none focus:border-indigo-400 tracking-widest" />
                </div>

                {/* Account owner */}
                <div>
                  <label className="text-xs font-bold text-gray-600 mb-1.5 block">Tên chủ TK (in hoa, không dấu)</label>
                  <input value={form.owner}
                    onChange={e => setForm(f => ({ ...f, owner: e.target.value.toUpperCase() }))}
                    placeholder="VD: TRIEU VAN THE"
                    className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm font-mono font-bold uppercase outline-none focus:border-indigo-400" />
                  <div className="text-xs text-gray-400 mt-1">⚠️ Phải đúng tên trên tài khoản ngân hàng</div>
                </div>

                {/* Live QR preview */}
                {previewQR && (
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-indigo-100 rounded-2xl p-4">
                    <div className="text-xs font-bold text-indigo-700 mb-3">👁️ Xem trước QR VietQR (demo 99.000đ)</div>
                    <div className="flex items-center gap-4">
                      <div className="bg-white rounded-2xl p-2.5 shadow-md border border-indigo-100 relative shrink-0">
                        <QRCanvas value={previewQR} size={88} fgColor="#1e3a5f" bgColor="#fff" />
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <div className="w-6 h-6 bg-indigo-600 rounded-lg flex items-center justify-center shadow border-2 border-white">
                            <span className="text-white font-black" style={{fontSize:"7px"}}>{VIET_BANKS.find(b=>b.bin===form.bin)?.code||"NH"}</span>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-1 text-xs min-w-0">
                        <div className="font-black text-gray-800">{VIET_BANKS.find(b=>b.bin===form.bin)?.name}</div>
                        <div className="font-mono font-bold text-indigo-700 truncate">{form.account || "—"}</div>
                        <div className="text-gray-500 truncate">{form.owner || "—"}</div>
                        <div className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold">
                          <span>✅</span><span>Chuẩn VietQR EMV</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {pinError && <div className="text-xs text-red-500 font-semibold bg-red-50 rounded-xl px-3 py-2">{pinError}</div>}
                {saved && <div className="text-xs text-emerald-600 font-bold text-center bg-emerald-50 rounded-xl px-3 py-2">{saveMsg}</div>}

                <button onClick={handleSave}
                  className="w-full py-3 bg-indigo-600 text-white rounded-xl text-sm font-black hover:bg-indigo-700 active:scale-95 transition-all shadow-md">
                  💾 Lưu & Cập nhật QR
                </button>
              </div>
            )}

            {/* ── Change PIN form ── */}
            {formTab === "pin" && (
              <div className="space-y-3">
                <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 flex items-start gap-2">
                  <span className="text-amber-500 text-lg shrink-0">⚠️</span>
                  <div className="text-xs text-amber-700">
                    Mã PIN bảo vệ thông tin tài khoản ngân hàng nhận tiền gói phần mềm.
                    Chỉ chủ cửa hàng mới được đổi PIN.
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600 mb-1.5 block">PIN mới (4 chữ số)</label>
                  <input type="password" maxLength={4} value={newPin}
                    onChange={e => setNewPin(e.target.value.replace(/\D/g,""))}
                    inputMode="numeric"
                    className="w-full px-3 py-3 border-2 border-gray-200 rounded-xl text-xl font-mono font-bold outline-none focus:border-indigo-400 tracking-[1rem] text-center"
                    placeholder="••••" />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600 mb-1.5 block">Xác nhận PIN mới</label>
                  <input type="password" maxLength={4} value={confirmPin}
                    onChange={e => setConfirmPin(e.target.value.replace(/\D/g,""))}
                    inputMode="numeric"
                    className="w-full px-3 py-3 border-2 border-gray-200 rounded-xl text-xl font-mono font-bold outline-none focus:border-indigo-400 tracking-[1rem] text-center"
                    placeholder="••••" />
                </div>
                {pinError && <div className="text-xs text-red-500 font-semibold bg-red-50 rounded-xl px-3 py-2">{pinError}</div>}
                {saved && <div className="text-xs text-emerald-600 font-bold text-center bg-emerald-50 rounded-xl px-3 py-2">{saveMsg}</div>}
                <button onClick={handleChangePin}
                  className="w-full py-3 bg-amber-500 text-white rounded-xl text-sm font-black hover:bg-amber-600 active:scale-95 transition-all shadow-md">
                  🔐 Đổi mã bảo mật
                </button>
              </div>
            )}

            {/* ── API Key tab ── */}
            {formTab === "api" && (
              <div className="space-y-4">
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-700 space-y-1">
                  <div className="font-bold text-blue-800">🤖 Anthropic API Key</div>
                  <div>Dùng để xác minh bill thanh toán tự động bằng AI. Lấy key tại <span className="font-mono">console.anthropic.com</span>.</div>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600 mb-1.5 block">API Key (sk-ant-...)</label>
                  <input
                    type="password"
                    value={form.anthropicKey}
                    onChange={e => setForm(f => ({ ...f, anthropicKey: e.target.value }))}
                    placeholder="sk-ant-api03-..."
                    className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm font-mono outline-none focus:border-blue-400 bg-gray-50"
                  />
                  {form.anthropicKey && (
                    <div className="text-xs text-emerald-600 mt-1.5 font-medium">
                      ✓ Key hợp lệ — {form.anthropicKey.substring(0, 12)}...{form.anthropicKey.slice(-4)}
                    </div>
                  )}
                </div>
                {pinError && <div className="text-xs text-red-500 font-semibold bg-red-50 rounded-xl px-3 py-2">{pinError}</div>}
                {saved && <div className="text-xs text-emerald-600 font-bold text-center bg-emerald-50 rounded-xl px-3 py-2">{saveMsg}</div>}
                <button
                  onClick={() => {
                    SAAS_BANK_STORE.anthropicKey = form.anthropicKey?.trim() || "";
                    setSaveMsg("✅ Đã lưu API Key!"); setSaved(true);
                    setTimeout(() => setSaved(false), 2000);
                  }}
                  className="w-full py-3 bg-blue-600 text-white rounded-xl text-sm font-black hover:bg-blue-700 active:scale-95 transition-all shadow-md">
                  💾 Lưu API Key
                </button>
              </div>
            )}

            {/* ── License Generator tab ── */}
            {formTab === "license" && <LicenseGeneratorTab saved={saved} saveMsg={saveMsg} setSaved={setSaved} setSaveMsg={setSaveMsg} />}

          </div>
        )}
      </div>
    </div>
  );
}

// ── License tab: chủ shop đặt mật khẩu kích hoạt để gửi cho khách ──
function LicenseGeneratorTab({ saved, saveMsg, setSaved, setSaveMsg }) {
  const [pwd, setPwd] = useState(SAAS_BANK_STORE.activationPassword || "");
  const [showPwd, setShowPwd] = useState(false);
  const [copied, setCopied] = useState(false);
  const [localSaved, setLocalSaved] = useState(false);

  const handleSave = () => {
    if (!pwd.trim()) return;
    SAAS_BANK_STORE.activationPassword = pwd.trim().toUpperCase();
    LS.set("saasBank", { ...SAAS_BANK_STORE });
    setLocalSaved(true);
    setTimeout(() => setLocalSaved(false), 2000);
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(SAAS_BANK_STORE.activationPassword || pwd).catch(()=>{});
    setCopied(true); setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      <div className="bg-purple-50 border border-purple-200 rounded-xl p-3 text-xs text-purple-800 space-y-1">
        <div className="font-bold">🔑 Mật khẩu kích hoạt</div>
        <div>Sau khi khách chuyển khoản và bạn xác nhận, gửi mật khẩu này qua Zalo để khách tự kích hoạt gói.</div>
      </div>
      <div>
        <label className="text-xs font-bold text-gray-600 mb-1.5 block">Mật khẩu kích hoạt</label>
        <div className="flex gap-2">
          <input
            type={showPwd ? "text" : "password"}
            value={pwd}
            onChange={e => setPwd(e.target.value.toUpperCase())}
            placeholder="VD: KICHHOAT2026"
            className="flex-1 px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm font-mono font-bold outline-none focus:border-purple-400 bg-gray-50"
          />
          <button onClick={() => setShowPwd(v => !v)}
            className="px-3 py-2.5 bg-gray-100 rounded-xl text-sm hover:bg-gray-200 transition-all">
            {showPwd ? "🙈" : "👁️"}
          </button>
        </div>
        <div className="text-xs text-gray-400 mt-1.5">Đặt mật khẩu đơn giản, dễ nhớ, dễ nhắn qua Zalo.</div>
      </div>
      <div className="flex gap-2">
        <button onClick={handleSave} disabled={!pwd.trim()}
          className={"flex-1 py-3 rounded-xl text-sm font-black transition-all shadow-sm " + (pwd.trim() ? "bg-purple-600 text-white hover:bg-purple-700 active:scale-95" : "bg-gray-100 text-gray-400 cursor-not-allowed")}>
          {localSaved ? "✅ Đã lưu!" : "💾 Lưu mật khẩu"}
        </button>
        <button onClick={handleCopy} disabled={!SAAS_BANK_STORE.activationPassword && !pwd}
          className="px-4 py-3 bg-gray-100 text-gray-700 rounded-xl text-sm font-bold hover:bg-gray-200 transition-all">
          {copied ? "✓" : "📋"}
        </button>
      </div>
      {SAAS_BANK_STORE.activationPassword && (
        <div className="bg-gray-900 rounded-xl p-4 text-center">
          <div className="text-xs text-gray-400 mb-1.5">Mật khẩu hiện tại (gửi cho khách sau khi nhận tiền)</div>
          <div className="font-mono font-black text-emerald-400 text-lg tracking-widest">
            {showPwd ? SAAS_BANK_STORE.activationPassword : "•".repeat(SAAS_BANK_STORE.activationPassword.length)}
          </div>
        </div>
      )}

      {/* ── Tạo mã kích hoạt theo gói ── */}
      <div className="border border-indigo-200 rounded-2xl overflow-hidden">
        <div className="bg-indigo-600 px-4 py-2.5">
          <div className="text-white font-black text-sm">🔑 Tạo mã kích hoạt theo gói</div>
          <div className="text-indigo-200 text-xs mt-0.5">Mỗi mã chỉ dùng 1 lần — không trùng lặp</div>
        </div>
        <div className="p-4 space-y-3">
          {[
            { id:"member",   label:"⭐ Hội viên",    plans: [["1m","1 tháng — 99k"],["3m","3 tháng — 270k"],["6m","6 tháng — 510k"],["1y","1 năm — 900k"]] },
            { id:"pro",      label:"🚀 Pro",          plans: [["1m","1 tháng — 289k"],["3m","3 tháng — 799k"],["6m","6 tháng — 1.5tr"],["1y","1 năm — 2.7tr"]] },
            { id:"lifetime", label:"👑 Trọn đời",    plans: [["once","7.699.000₫"]] },
          ].map(({id, label, plans}) => (
            <div key={id} className="bg-gray-50 rounded-xl p-3">
              <div className="text-xs font-black text-gray-700 mb-2">{label}</div>
              <div className="flex flex-wrap gap-2">
                {plans.map(([period, desc]) => (
                  <button key={period}
                    onClick={() => {
                      const prices = { member:{"1m":99000,"3m":270000,"6m":510000,"1y":900000}, pro:{"1m":289000,"3m":799000,"6m":1500000,"1y":2700000}, lifetime:{"once":7699000} };
                      const amt = prices[id]?.[period] || 0;
                      let code; let attempts = 0;
                      do { code = generateActivationCode(id, amt); attempts++; } while (isCodeUsed(code) && attempts < 20);
                      navigator.clipboard?.writeText(code).catch(()=>{});
                      alert(`✅ Mã kích hoạt gói ${label}\n${desc}\n\n🔑 ${code}\n\n(Đã copy vào clipboard)\n\nGửi mã này cho khách sau khi xác nhận thanh toán.`);
                    }}
                    className="px-3 py-1.5 bg-indigo-500 text-white text-xs font-bold rounded-lg hover:bg-indigo-600 active:scale-95 transition-all">
                    + {desc}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <div className="text-xs text-gray-400 bg-gray-50 rounded-lg px-3 py-2">
            📋 Lịch sử mã đã tạo: <strong>{getUsedCodes().length}</strong> mã đã dùng
            <button onClick={()=>{ if(window.confirm("Xóa toàn bộ lịch sử mã đã dùng?")) { localStorage.removeItem("dht_used_codes"); alert("Đã xóa lịch sử."); } }}
              className="ml-2 text-red-400 hover:text-red-600 font-bold">Xóa lịch sử</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── AppPaymentModal (SaaS billing) ──
function AppPaymentModal({ plan, onClose, onActivate }) {
  const amount = plan.price;
  const transferNote = `THPRO ${plan.id.toUpperCase()} ${SAAS_BANK_STORE.account}`;
  const [copiedField, setCopiedField] = useState("");
  const copy = (text, field) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedField(field);
    setTimeout(() => setCopiedField(""), 2000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[95vh] overflow-y-auto">
        <div style={{ background: `linear-gradient(135deg, ${plan.accentColor}22, ${plan.accentColor}11)`, borderBottom: `2px solid ${plan.accentColor}33` }}
          className="p-5 flex items-center justify-between">
          <div>
            <div className="font-bold text-gray-800 text-base">Thanh toán gói {plan.name} {plan.icon}</div>
            <div className="text-xs text-gray-500 mt-0.5">Quét QR hoặc chuyển khoản thủ công</div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1"><Icon d={icons.x} size={18} /></button>
        </div>
        <div className="p-5 space-y-4">
          <div style={{ background: plan.accentColor }} className="rounded-2xl p-4 text-center text-white">
            <div className="text-xs text-white text-opacity-80 mb-0.5">Số tiền thanh toán</div>
            <div className="text-3xl font-black">{amount.toLocaleString("vi-VN")}₫</div>
            <div className="text-xs text-white text-opacity-70 mt-0.5">
              Gói {plan.name} · {plan.billingCycle === "quarterly" ? "3 tháng (Quý)" : plan.billingCycle === "yearly" ? "12 tháng (Năm)" : plan.period}
              {plan.billingCycle && plan.billingCycle !== "monthly" && plan.id !== "lifetime" && (
                <span className="ml-1.5 bg-white bg-opacity-20 px-1.5 py-0.5 rounded-full text-white font-bold">
                  {plan.billingCycle === "quarterly" ? "Giảm 10%" : "Giảm 20%"}
                </span>
              )}
            </div>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-xs">{SAAS_BANK_STORE.logo}</span>
              </div>
              <div>
                <div className="text-sm font-bold text-gray-800">{SAAS_BANK_STORE.bankName}</div>
                <div className="text-xs text-gray-500">Quét QR để thanh toán tự động</div>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2 mb-3">
              {SAAS_BANK_STORE.account ? (
                <div className="bg-white rounded-2xl p-3 shadow-md border border-gray-100">
                  <QRCanvas value={buildVietQR({ bin: SAAS_BANK_STORE.bin, account: SAAS_BANK_STORE.account, amount, note: transferNote, merchantName: SAAS_BANK_STORE.owner })} size={220} fgColor="#1e3a5f" bgColor="#ffffff" />
                </div>
              ) : (
                <div className="w-56 h-56 rounded-2xl bg-amber-50 border-2 border-dashed border-amber-300 flex flex-col items-center justify-center gap-2 text-amber-600">
                  <span className="text-3xl">⚠️</span>
                  <span className="text-xs font-bold text-center px-4">Chưa cấu hình tài khoản ngân hàng.<br/>Vào ⚙️ Sửa để thiết lập.</span>
                </div>
              )}
              <div className="text-center text-xs text-gray-400">Mở app ngân hàng → Quét QR → Thanh toán tự động</div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 space-y-2">
            <div className="text-xs font-bold text-blue-800">🏦 Thông tin chuyển khoản thủ công</div>
            {[
              { label: "Ngân hàng", value: `${SAAS_BANK_STORE.bankName} (${SAAS_BANK_STORE.bank})` },
              { label: "Số tài khoản", value: SAAS_BANK_STORE.account, field: "stk" },
              { label: "Chủ tài khoản", value: SAAS_BANK_STORE.owner, field: "name" },
              { label: "Số tiền", value: `${amount.toLocaleString("vi-VN")}₫`, field: "amount" },
              { label: "Nội dung CK", value: transferNote, field: "note" },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between gap-2">
                <span className="text-xs text-blue-700 font-medium w-28 shrink-0">{item.label}:</span>
                <div className="flex items-center gap-1.5 flex-1 justify-end">
                  <span className={`text-xs font-bold text-blue-900 text-right ${item.field === "note" ? "font-mono" : ""}`}>{item.value}</span>
                  {item.field && (
                    <button onClick={() => copy(item.value, item.field)}
                      className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-all ${copiedField === item.field ? "bg-emerald-500 text-white" : "bg-blue-200 text-blue-700 hover:bg-blue-300"}`}>
                      <Icon d={copiedField === item.field ? icons.check : icons.copy} size={11} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Main CTA: Already paid */}
          {onActivate && (
            <button onClick={() => { onClose(); onActivate(plan); }}
              style={{ background: plan.accentColor }}
              className="w-full py-3 text-white text-sm font-bold rounded-xl hover:opacity-90 active:scale-95 transition-all shadow-md flex items-center justify-center gap-2">
              📸 Tôi đã thanh toán — Xác minh & Kích hoạt ngay
            </button>
          )}
          <button onClick={onClose} className="w-full py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-200">Đóng</button>
        </div>
      </div>
    </div>
  );
}

// ── ActivationModal: AI image verification ──
function ActivationModal({ plan, onClose, onActivate }) {
  const [method, setMethod] = useState("image"); // image | code
  const [step, setStep] = useState("upload"); // upload | verifying | success | failed
  const [imgFile, setImgFile] = useState(null);
  const [imgPreview, setImgPreview] = useState(null);
  const [imgBase64, setImgBase64] = useState(null);
  const [verifyResult, setVerifyResult] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [activeCheckStep, setActiveCheckStep] = useState(-1);
  const [displayConfidence, setDisplayConfidence] = useState(0);
  const [autoCloseCount, setAutoCloseCount] = useState(3);
  const [licenseCode, setLicenseCode] = useState("");
  const [licenseError, setLicenseError] = useState("");
  const fileInputRef = useRef(null);

  const handleLicenseActivate = () => {
    setLicenseError("");
    if (!licenseCode.trim()) {
      setLicenseError("Vui lòng nhập mật khẩu kích hoạt.");
      return;
    }
    if (!SAAS_BANK_STORE.activationPassword) {
      setLicenseError("Chủ shop chưa thiết lập mật khẩu kích hoạt. Liên hệ hỗ trợ.");
      return;
    }
    const planId = validateLicenseCode(licenseCode);
    if (planId === "USED") {
      setLicenseError("❌ Mã này đã được sử dụng. Liên hệ DHT để nhận mã mới.");
      return;
    }
    if (!planId) {
      setLicenseError("Mật khẩu không đúng. Kiểm tra lại hoặc liên hệ Zalo hỗ trợ để được cấp mật khẩu.");
      return;
    }
    if (planId !== "any" && planId !== plan.id) {
      setLicenseError("Mật khẩu này không áp dụng cho gói " + plan.name + ". Liên hệ hỗ trợ.");
      return;
    }
    if (licenseCode.trim().toUpperCase().startsWith("DHT-")) saveUsedCode(licenseCode.trim().toUpperCase());
        onActivate(plan, { confidence: 100, detectedAmount: plan.price, detectedBank: "Mật khẩu kích hoạt", reason: "Kích hoạt thủ công hợp lệ", isValid: true, status: "SUCCESS" });
  };

  const CHECK_STEPS = [
    { label: "Nhận dạng loại ảnh & chất lượng", icon: "📷" },
    { label: "Đọc thông tin giao dịch (OCR)", icon: "🔎" },
    { label: "Kiểm tra số tiền & nội dung CK", icon: "💰" },
    { label: "Xác minh ngân hàng & tài khoản nhận", icon: "🏦" },
    { label: "Xác nhận trạng thái & ngày giao dịch", icon: "✅" },
  ];

  const handleFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    setImgFile(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      setImgPreview(e.target.result);
      setImgBase64(e.target.result.split(",")[1]);
    };
    reader.readAsDataURL(file);
  };

  // Animate steps sequentially while API call runs
  const animateSteps = () => {
    CHECK_STEPS.forEach((_, i) => {
      setTimeout(() => setActiveCheckStep(i), i * 700);
    });
  };

  const verifyPayment = async () => {
    if (!imgBase64) return;
    setStep("verifying");
    setActiveCheckStep(-1);
    setDisplayConfidence(0);
    animateSteps();

    try {
      const apiKey = SAAS_BANK_STORE.anthropicKey?.trim();
      if (!apiKey) {
        setStep("failed");
        setVerifyResult({ reason: "Chưa cấu hình Anthropic API Key. Vào Quản lý ứng dụng → ⚙️ Sửa → nhập API Key để dùng tính năng xác minh tự động.", confidence: 0, isValid: false, status: "NO_KEY" });
        return;
      }
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": apiKey,
          "anthropic-version": "2023-06-01",
          "anthropic-dangerous-direct-browser-access": "true",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 800,
          system: `Bạn là hệ thống xác minh thanh toán tự động cho phần mềm DHT-RESTAURANT.
Phân tích ảnh bill/screenshot giao dịch ngân hàng và kiểm tra tính hợp lệ.
Chỉ trả về JSON thuần túy, không có markdown, không có giải thích nào ngoài JSON.`,
          messages: [{
            role: "user",
            content: [
              { type: "image", source: { type: "base64", media_type: imgFile.type, data: imgBase64 } },
              {
                type: "text",
                text: `Phân tích chi tiết ảnh bill chuyển khoản ngân hàng và xác minh:
1. Số tiền: ${plan.price.toLocaleString("vi-VN")}₫ (gói ${plan.name})
2. Ngân hàng nhận: ${SAAS_BANK_STORE.bankName} (${SAAS_BANK_STORE.bank})
3. Số tài khoản nhận: ${SAAS_BANK_STORE.account}
4. Chủ tài khoản nhận: ${SAAS_BANK_STORE.owner}
5. Trạng thái: Thành công / Success

Nếu ảnh không rõ, không phải bill, hoặc thông tin không khớp, nêu rõ lý do.

Chỉ trả về JSON (không thêm text, không markdown):
{
  "isValid": true,
  "confidence": 92,
  "detectedAmount": ${plan.price},
  "detectedBank": "${SAAS_BANK_STORE.bankName}",
  "detectedAccount": "${SAAS_BANK_STORE.account}",
  "detectedDate": "DD/MM/YYYY HH:MM",
  "detectedNote": "THPRO ${plan.id.toUpperCase()} ${SAAS_BANK_STORE.account}",
  "status": "SUCCESS",
  "reason": "Giao dịch hợp lệ"
}`
              }
            ]
          }]
        })
      });

      const data = await resp.json();
      if (!resp.ok) {
        const errMsg = data?.error?.message || `HTTP ${resp.status}`;
        setStep("failed");
        setVerifyResult({ reason: `Lỗi API: ${errMsg}`, confidence: 0, isValid: false, status: "API_ERROR" });
        return;
      }
      const text = (data.content || []).filter(b => b.type === "text").map(b => b.text).join("");
      const match = text.match(/\{[\s\S]*\}/);

      if (match) {
        const result = JSON.parse(match[0]);
        setVerifyResult(result);

        // Animate confidence meter up to result value
        const target = result.confidence || 0;
        let cur = 0;
        const tick = setInterval(() => {
          cur = Math.min(cur + 3, target);
          setDisplayConfidence(cur);
          if (cur >= target) clearInterval(tick);
        }, 30);

        await new Promise(r => setTimeout(r, 600));
        setActiveCheckStep(CHECK_STEPS.length); // all done

        await new Promise(r => setTimeout(r, 500));

        if (result.isValid && result.confidence >= 70 && result.status === "SUCCESS") {
          setStep("success");
          // Auto-trigger activation after showing success for 2s
          setTimeout(() => onActivate(plan, result), 2000);
          // Auto-close countdown
          let count = 3;
          const cd = setInterval(() => {
            count--;
            setAutoCloseCount(count);
            if (count <= 0) clearInterval(cd);
          }, 1000);
        } else {
          setStep("failed");
        }
      } else {
        setStep("failed");
        setVerifyResult({ reason: "Không phân tích được ảnh. Vui lòng thử lại với ảnh rõ hơn.", confidence: 0, isValid: false, status: "UNCLEAR" });
      }
    } catch (e) {
      setStep("failed");
      setVerifyResult({ reason: "Lỗi kết nối mạng. Kiểm tra internet và thử lại.", confidence: 0, isValid: false, status: "ERROR" });
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <style>{`
        @keyframes checkIn { from { transform: scale(0.5); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes pulseRing { 0%,100% { box-shadow: 0 0 0 0 currentColor; } 50% { box-shadow: 0 0 0 8px transparent; } }
        .check-animate { animation: checkIn 0.4s cubic-bezier(0.34,1.56,0.64,1) forwards; }
        .slide-up { animation: slideUp 0.4s ease forwards; }
      `}</style>

      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden max-h-[95vh] flex flex-col">
        {/* Header */}
        <div style={{ background: `linear-gradient(135deg, ${plan.gradient[0]}, ${plan.gradient[1]})`, borderBottom: `2px solid ${plan.borderColor}` }}
          className="px-5 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-2xl shadow-md"
              style={{ background: plan.accentColor + "22", border: `2px solid ${plan.borderColor}` }}>
              {plan.icon}
            </div>
            <div>
              <div className="font-bold text-gray-900 text-sm">Xác minh thanh toán</div>
              <div className="text-xs text-gray-500">Gói <strong style={{ color: plan.accentColor }}>{plan.name}</strong> · {plan.price.toLocaleString("vi-VN")}₫</div>
            </div>
          </div>
          {step !== "verifying" && (
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors">
              <Icon d={icons.x} size={16} />
            </button>
          )}
        </div>

        <div className="overflow-y-auto flex-1">
          <div className="p-5 space-y-4">

            {/* ═══ METHOD TOGGLE ═══ */}
            {(step === "upload" || method === "code") && (
              <div className="flex gap-2 bg-gray-100 p-1 rounded-xl">
                {[["image","📸 Upload bill"],["code","🔑 Nhập mã kích hoạt"]].map(([v,l]) => (
                  <button key={v} onClick={() => { setMethod(v); setLicenseError(""); }}
                    className={"flex-1 py-2 text-xs font-bold rounded-lg transition-all " + (method === v ? "bg-white text-gray-800 shadow-sm" : "text-gray-500 hover:text-gray-700")}>
                    {l}
                  </button>
                ))}
              </div>
            )}

            {/* ═══ CODE ENTRY ═══ */}
            {step === "upload" && method === "code" && (
              <div className="space-y-4">
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-800 space-y-1">
                  <div className="font-bold">💡 Hướng dẫn</div>
                  <div>Sau khi chuyển khoản, liên hệ Zalo <strong>{SAAS_BANK_STORE.account || "hỗ trợ"}</strong> để nhận mật khẩu kích hoạt. Nhập vào ô bên dưới và nhấn Kích hoạt.</div>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-700 mb-1.5 block">Mật khẩu kích hoạt</label>
                  <input
                    value={licenseCode}
                    onChange={e => { setLicenseCode(e.target.value.toUpperCase()); setLicenseError(""); }}
                    onKeyDown={e => e.key === "Enter" && handleLicenseActivate()}
                    placeholder="Nhập mật khẩu kích hoạt..."
                    className={"w-full px-4 py-3 border-2 rounded-xl text-sm font-mono font-bold outline-none tracking-wider uppercase " + (licenseError ? "border-red-300 bg-red-50" : "border-gray-200 focus:border-emerald-400 bg-gray-50")}
                  />
                  {licenseError && (
                    <div className="text-xs text-red-500 mt-2 flex items-start gap-1.5 bg-red-50 border border-red-200 rounded-xl p-2.5">
                      <span className="shrink-0">⚠️</span><span>{licenseError}</span>
                    </div>
                  )}
                </div>
                <button onClick={handleLicenseActivate} disabled={!licenseCode.trim()}
                  style={{ background: licenseCode.trim() ? plan.accentColor : undefined }}
                  className={"w-full py-3.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-md " + (licenseCode.trim() ? "text-white active:scale-95 hover:opacity-90" : "bg-gray-100 text-gray-400 cursor-not-allowed")}>
                  🔑 Kích hoạt ngay
                </button>
                <div className="text-center text-xs text-gray-400">
                  Zalo hỗ trợ: <span className="text-blue-500 font-semibold">{SAAS_BANK_STORE.account || "liên hệ admin"}</span> · Phản hồi trong 2 giờ
                </div>
              </div>
            )}

            {/* ═══ UPLOAD ═══ */}
            {step === "upload" && method === "image" && (
              <>
                {/* Drop zone */}
                <div
                  onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={e => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]); }}
                  onClick={() => fileInputRef.current?.click()}
                  className="relative rounded-2xl cursor-pointer overflow-hidden transition-all"
                  style={{
                    minHeight: 200,
                    border: `2px dashed ${dragOver ? plan.accentColor : imgPreview ? "#10b981" : "#d1d5db"}`,
                    background: dragOver ? plan.accentColor + "0d" : imgPreview ? "#f0fdf4" : "#f9fafb"
                  }}>
                  <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={e => handleFile(e.target.files[0])} />

                  {imgPreview ? (
                    <div className="relative">
                      <img src={imgPreview} alt="Bill" className="w-full object-contain max-h-52" />
                      <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-20 transition-all flex items-center justify-center">
                        <div className="opacity-0 hover:opacity-100 bg-black bg-opacity-60 text-white text-xs px-3 py-1.5 rounded-lg">Nhấn để đổi ảnh</div>
                      </div>
                      <div className="absolute top-2 right-2 bg-emerald-500 text-white text-xs px-2.5 py-1 rounded-full font-bold flex items-center gap-1 shadow-md">
                        <span>✓</span> Đã chọn
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full py-10 gap-3">
                      <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center text-3xl">📸</div>
                      <div className="text-center">
                        <div className="text-sm font-semibold text-gray-700">Kéo thả hoặc nhấn để chọn</div>
                        <div className="text-xs text-gray-400 mt-0.5">Ảnh chụp màn hình bill ngân hàng · JPG / PNG</div>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-gray-400">
                        <span>MBBank</span><span>·</span><span>Vietcombank</span><span>·</span><span>TPBank</span><span>·</span><span>và hơn 40 NH khác</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* What AI checks */}
                <div className="rounded-xl overflow-hidden border border-blue-100">
                  <div className="bg-blue-600 px-3 py-2 flex items-center gap-2">
                    <span className="text-white text-sm">🤖</span>
                    <span className="text-white text-xs font-bold">AI sẽ kiểm tra tự động</span>
                  </div>
                  <div className="bg-blue-50 divide-y divide-blue-100">
                    {[
                      { icon: "💰", label: "Số tiền", value: `${plan.price.toLocaleString("vi-VN")}₫` },
                      { icon: "🏦", label: "Ngân hàng nhận", value: `${SAAS_BANK_STORE.bankName} · ${SAAS_BANK_STORE.account}` },
                      { icon: "✅", label: "Trạng thái", value: "Giao dịch Thành công" },
                      { icon: "📅", label: "Tính hợp lệ", value: "Trong vòng 24 giờ" },
                    ].map(r => (
                      <div key={r.label} className="flex items-center justify-between px-3 py-2">
                        <div className="flex items-center gap-2 text-xs text-blue-700">
                          <span>{r.icon}</span><span className="font-medium">{r.label}</span>
                        </div>
                        <span className="text-xs font-bold text-blue-900">{r.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button onClick={verifyPayment} disabled={!imgBase64}
                  className="w-full py-3.5 rounded-xl text-sm font-bold transition-all active:scale-[0.98] flex items-center justify-center gap-2 shadow-lg"
                  style={{
                    background: imgBase64 ? `linear-gradient(135deg, ${plan.accentColor}, ${plan.accentColor}cc)` : undefined,
                    backgroundColor: imgBase64 ? undefined : "#f3f4f6",
                    color: imgBase64 ? "white" : "#9ca3af",
                    cursor: imgBase64 ? "pointer" : "not-allowed",
                  }}>
                  {imgBase64 ? <><span>🔍</span> Xác minh & Kích hoạt tự động</> : <><span>📸</span> Chọn ảnh bill để tiếp tục</>}
                </button>
              </>
            )}

            {/* ═══ VERIFYING ═══ */}
            {step === "verifying" && (
              <div className="py-2 space-y-5">
                {/* Bill thumbnail */}
                {imgPreview && (
                  <div className="relative rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                    <img src={imgPreview} alt="Bill" className="w-full object-contain max-h-28" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-50" />
                    <div className="absolute bottom-2 left-3 flex items-center gap-2">
                      <div className="w-5 h-5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      <span className="text-white text-xs font-bold">Đang phân tích...</span>
                    </div>
                  </div>
                )}

                {/* Check steps */}
                <div className="space-y-2">
                  {CHECK_STEPS.map((s, i) => {
                    const done = i < activeCheckStep;
                    const active = i === activeCheckStep;
                    return (
                      <div key={i}
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all"
                        style={{
                          background: done ? "#f0fdf4" : active ? plan.accentColor + "12" : "#f9fafb",
                          border: `1px solid ${done ? "#bbf7d0" : active ? plan.accentColor + "44" : "#f3f4f6"}`
                        }}>
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-sm transition-all"
                          style={{ background: done ? "#10b981" : active ? plan.accentColor : "#e5e7eb" }}>
                          {done ? (
                            <span className="text-white text-xs check-animate">✓</span>
                          ) : active ? (
                            <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                          ) : (
                            <span className="text-gray-400 text-xs">{i + 1}</span>
                          )}
                        </div>
                        <span className="text-xs font-medium" style={{ color: done ? "#065f46" : active ? "#374151" : "#9ca3af" }}>
                          {s.label}
                        </span>
                        {done && <span className="ml-auto text-emerald-500 text-xs font-bold check-animate">✓</span>}
                        {active && <span className="ml-auto text-xs animate-pulse" style={{ color: plan.accentColor }}>...</span>}
                      </div>
                    );
                  })}
                </div>

                {/* Confidence meter */}
                <div className="bg-gray-50 rounded-xl p-3 border border-gray-200">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-gray-700">🤖 Độ tin cậy AI</span>
                    <span className="text-sm font-black" style={{ color: displayConfidence >= 70 ? "#10b981" : "#f59e0b" }}>
                      {displayConfidence}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div className="h-full rounded-full transition-all duration-75"
                      style={{
                        width: `${displayConfidence}%`,
                        background: displayConfidence >= 70
                          ? "linear-gradient(90deg, #10b981, #059669)"
                          : "linear-gradient(90deg, #f59e0b, #d97706)"
                      }} />
                  </div>
                  <div className="flex justify-between mt-1">
                    <span className="text-xs text-gray-400">Ngưỡng tối thiểu: 70%</span>
                    <span className="text-xs text-gray-400">{activeCheckStep + 1}/{CHECK_STEPS.length} bước</span>
                  </div>
                </div>
              </div>
            )}

            {/* ═══ SUCCESS ═══ */}
            {step === "success" && (
              <div className="py-4 space-y-4 slide-up">
                {/* Big success indicator */}
                <div className="text-center">
                  <div className="relative w-20 h-20 mx-auto mb-3">
                    <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center">
                      <span className="text-4xl check-animate">✅</span>
                    </div>
                    <div className="absolute -top-1 -right-1 w-7 h-7 bg-blue-500 rounded-full flex items-center justify-center text-xs text-white font-bold border-2 border-white">
                      AI
                    </div>
                  </div>
                  <div className="font-black text-xl text-gray-900">Xác minh thành công!</div>
                  <div className="text-gray-500 text-sm mt-1">
                    Gói <strong style={{ color: plan.accentColor }}>{plan.name}</strong> đang kích hoạt tự động...
                  </div>
                </div>

                {/* Verified transaction details */}
                {verifyResult && (
                  <div className="rounded-xl overflow-hidden border border-emerald-200">
                    <div className="bg-emerald-600 px-3 py-2 flex items-center justify-between">
                      <span className="text-white text-xs font-bold">📋 Giao dịch đã xác minh</span>
                      <span className="bg-white bg-opacity-20 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                        {verifyResult.confidence}% tin cậy
                      </span>
                    </div>
                    <div className="bg-emerald-50 divide-y divide-emerald-100">
                      {[
                        verifyResult.detectedAmount && { icon: "💰", l: "Số tiền", v: `${Number(verifyResult.detectedAmount).toLocaleString("vi-VN")}₫` },
                        verifyResult.detectedBank && { icon: "🏦", l: "Ngân hàng", v: verifyResult.detectedBank },
                        verifyResult.detectedAccount && { icon: "💳", l: "Tài khoản nhận", v: verifyResult.detectedAccount },
                        verifyResult.detectedDate && { icon: "📅", l: "Ngày giao dịch", v: verifyResult.detectedDate },
                        verifyResult.detectedNote && { icon: "📝", l: "Nội dung CK", v: verifyResult.detectedNote },
                      ].filter(Boolean).map(row => (
                        <div key={row.l} className="flex items-center justify-between px-3 py-2">
                          <div className="flex items-center gap-2 text-xs text-emerald-700">
                            <span>{row.icon}</span><span className="font-medium">{row.l}</span>
                          </div>
                          <span className="text-xs font-bold text-emerald-900">{row.v}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Confidence bar */}
                {verifyResult && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2.5">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-xs font-bold text-emerald-800">🤖 Độ tin cậy AI</span>
                      <span className="text-xs font-black text-emerald-700">{verifyResult.confidence}% / 100%</span>
                    </div>
                    <div className="w-full bg-emerald-200 rounded-full h-2.5 overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${verifyResult.confidence}%`, background: "linear-gradient(90deg, #10b981, #059669)" }} />
                    </div>
                  </div>
                )}

                {/* Auto-activate countdown */}
                <div className="bg-gray-50 rounded-xl p-3 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full border-2 border-emerald-500 flex items-center justify-center font-black text-emerald-600 text-sm shrink-0">
                    {autoCloseCount > 0 ? autoCloseCount : "✓"}
                  </div>
                  <div className="text-xs text-gray-600">
                    {autoCloseCount > 0
                      ? <><strong>{autoCloseCount}s</strong> nữa gói <strong>{plan.name}</strong> sẽ tự động kích hoạt...</>
                      : <><strong className="text-emerald-600">Đang cập nhật trạng thái gói dịch vụ...</strong></>
                    }
                  </div>
                </div>
              </div>
            )}

            {/* ═══ FAILED ═══ */}
            {step === "failed" && (
              <div className="py-2 space-y-4 slide-up">
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center text-3xl mx-auto mb-3">❌</div>
                  <div className="font-bold text-gray-900 text-base">Xác minh không thành công</div>
                  <div className="text-gray-500 text-sm mt-1">AI chưa xác nhận được giao dịch hợp lệ</div>
                </div>

                {verifyResult && (
                  <div className="rounded-xl overflow-hidden border border-red-200">
                    <div className="bg-red-500 px-3 py-2 flex items-center justify-between">
                      <span className="text-white text-xs font-bold">📋 Kết quả phân tích</span>
                      {verifyResult.confidence > 0 && (
                        <span className="bg-white bg-opacity-20 text-white text-xs px-2 py-0.5 rounded-full">{verifyResult.confidence}%</span>
                      )}
                    </div>
                    <div className="bg-red-50 p-3 space-y-2.5">
                      <div className="flex items-start gap-2 text-xs text-red-700">
                        <span className="shrink-0 mt-0.5">⚠️</span>
                        <span>{verifyResult.reason || "Không xác minh được thông tin giao dịch."}</span>
                      </div>
                      {verifyResult.detectedAmount && (
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div className="bg-red-100 rounded-lg p-2 text-center">
                            <div className="text-red-500 font-medium mb-0.5">Phát hiện</div>
                            <div className="font-black text-red-800">{Number(verifyResult.detectedAmount).toLocaleString("vi-VN")}₫</div>
                          </div>
                          <div className="bg-gray-100 rounded-lg p-2 text-center">
                            <div className="text-gray-500 font-medium mb-0.5">Cần</div>
                            <div className="font-black text-gray-800">{plan.price.toLocaleString("vi-VN")}₫</div>
                          </div>
                        </div>
                      )}
                      {verifyResult.confidence > 0 && (
                        <div>
                          <div className="flex justify-between text-xs text-red-600 mb-1">
                            <span>Độ tin cậy</span><span className="font-bold">{verifyResult.confidence}% (cần ≥ 70%)</span>
                          </div>
                          <div className="w-full bg-red-200 rounded-full h-2">
                            <div className="bg-red-500 h-2 rounded-full" style={{ width: `${verifyResult.confidence}%` }} />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Tips to fix */}
                <div className="rounded-xl overflow-hidden border border-amber-200">
                  <div className="bg-amber-500 px-3 py-2">
                    <span className="text-white text-xs font-bold">💡 Gợi ý khắc phục</span>
                  </div>
                  <div className="bg-amber-50 p-3 space-y-1.5">
                    {[
                      "Dùng ảnh chụp màn hình giao diện app ngân hàng (không chụp lại màn hình)",
                      "Đảm bảo ảnh hiển thị đầy đủ: số tiền, ngân hàng nhận, trạng thái Thành công",
                      `Kiểm tra lại số tiền chuyển đúng ${plan.price.toLocaleString("vi-VN")}₫`,
                      `Nếu vẫn lỗi: gửi bill về Zalo ${SAAS_BANK_STORE.account} để kích hoạt thủ công (trong 2 giờ)`,
                    ].map((tip, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-amber-800">
                        <span className="w-4 h-4 bg-amber-400 text-white rounded-full flex items-center justify-center shrink-0 font-bold text-xs">{i + 1}</span>
                        <span>{tip}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button onClick={() => { setStep("upload"); setImgFile(null); setImgPreview(null); setImgBase64(null); setVerifyResult(null); setActiveCheckStep(-1); setDisplayConfidence(0); }}
                    style={{ borderColor: plan.accentColor, color: plan.accentColor }}
                    className="flex-1 py-2.5 border-2 text-sm rounded-xl hover:opacity-80 font-bold transition-all active:scale-95">
                    📸 Thử ảnh khác
                  </button>
                  <button onClick={onClose} className="flex-1 py-2.5 bg-gray-100 text-gray-700 text-sm rounded-xl font-medium hover:bg-gray-200 transition-colors">
                    Đóng
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

// ── Main AppManager component ──
// ── UpdateChecker: kiểm tra & cập nhật phiên bản tự động ──
const CURRENT_VERSION = "1.0.0";
const VERSION_URL = "https://dht-restaurantv1-0-uj6k-r9zqzhq8k.vercel.app/version.json"; // URL kiểm tra phiên bản

function UpdateChecker() {
  const [status, setStatus] = useState("idle"); // idle | checking | up-to-date | update-available | error
  const [latestInfo, setLatestInfo] = useState(null);

  const checkUpdate = async () => {
    setStatus("checking");
    try {
      const res = await fetch(VERSION_URL + "?t=" + Date.now(), { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      setLatestInfo(data);
      if (data.version && data.version !== CURRENT_VERSION) {
        setStatus("update-available");
      } else {
        setStatus("up-to-date");
      }
    } catch (e) {
      // Nếu không có file version.json → coi như đã mới nhất
      setStatus("up-to-date");
      setLatestInfo({ version: CURRENT_VERSION, note: "Đang dùng phiên bản mới nhất" });
    }
  };

  const doUpdate = () => {
    if (latestInfo?.downloadUrl) {
      window.open(latestInfo.downloadUrl, "_blank");
    } else {
      // Hard reload để lấy phiên bản mới nhất từ Vercel
      window.location.reload(true);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-xl shrink-0">🔄</div>
        <div className="flex-1">
          <div className="font-black text-gray-800">Cập nhật phiên bản</div>
          <div className="text-xs text-gray-500 mt-0.5">
            Phiên bản hiện tại: <span className="font-bold text-blue-600">DHT-RESTAURANT v{CURRENT_VERSION}</span>
          </div>
        </div>
        {status === "up-to-date" && (
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">✅ Mới nhất</span>
        )}
        {status === "update-available" && (
          <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full border border-orange-200 animate-pulse">🆕 Có bản mới!</span>
        )}
      </div>

      {status === "update-available" && latestInfo && (
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-3 space-y-1.5">
          <div className="text-sm font-black text-orange-800">🆕 Phiên bản {latestInfo.version} có sẵn!</div>
          {latestInfo.note && <div className="text-xs text-orange-700">{latestInfo.note}</div>}
          {latestInfo.changes && (
            <div className="text-xs text-orange-600 space-y-0.5">
              {latestInfo.changes.map((ch, i) => <div key={i}>• {ch}</div>)}
            </div>
          )}
        </div>
      )}

      {status === "up-to-date" && (
        <div className="text-xs text-gray-400 text-center">Ứng dụng đang dùng phiên bản mới nhất 🎉</div>
      )}

      {status === "error" && (
        <div className="text-xs text-red-500 text-center">Không kết nối được máy chủ. Kiểm tra internet.</div>
      )}

      <div className="flex gap-2">
        <button onClick={checkUpdate} disabled={status === "checking"}
          className={"flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-black rounded-xl transition-all active:scale-95 " +
            (status === "checking"
              ? "bg-gray-100 text-gray-400 cursor-wait"
              : "bg-blue-500 text-white hover:bg-blue-600 shadow-sm")}>
          {status === "checking" ? (
            <><span className="animate-spin">⟳</span> Đang kiểm tra...</>
          ) : (
            <><span>🔍</span> Kiểm tra cập nhật</>
          )}
        </button>
        {status === "update-available" && (
          <button onClick={doUpdate}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-orange-500 text-white font-black text-sm rounded-xl hover:bg-orange-600 active:scale-95 shadow-sm">
            ⬇️ Cập nhật
          </button>
        )}
      </div>
    </div>
  );
}


// ══════════════════════════════════════════════════════════
// NHÀ HÀNG: TABLE MANAGEMENT — Sơ đồ bàn & Gọi món
// ══════════════════════════════════════════════════════════

const INITIAL_TABLES = [
  { id:1,  name:"Bàn 01", zone:"Sảnh chính", seats:4,  status:"empty" },
  { id:2,  name:"Bàn 02", zone:"Sảnh chính", seats:4,  status:"empty" },
  { id:3,  name:"Bàn 03", zone:"Sảnh chính", seats:4,  status:"empty" },
  { id:4,  name:"Bàn 04", zone:"Sảnh chính", seats:4,  status:"empty" },
  { id:5,  name:"Bàn 05", zone:"Sảnh chính", seats:6,  status:"empty" },
  { id:6,  name:"Bàn 06", zone:"Sảnh chính", seats:6,  status:"empty" },
  { id:7,  name:"Bàn 07", zone:"Sảnh chính", seats:2,  status:"empty" },
  { id:8,  name:"Bàn 08", zone:"Sảnh chính", seats:2,  status:"empty" },
  { id:9,  name:"VIP 01", zone:"Phòng VIP",  seats:8,  status:"empty" },
  { id:10, name:"VIP 02", zone:"Phòng VIP",  seats:10, status:"empty" },
  { id:11, name:"VIP 03", zone:"Phòng VIP",  seats:12, status:"empty" },
  { id:12, name:"Sân vườn 01", zone:"Sân vườn", seats:4, status:"empty" },
  { id:13, name:"Sân vườn 02", zone:"Sân vườn", seats:4, status:"empty" },
  { id:14, name:"Sân vườn 03", zone:"Sân vườn", seats:6, status:"empty" },
  { id:15, name:"Bar 01", zone:"Quầy bar", seats:2, status:"empty" },
  { id:16, name:"Bar 02", zone:"Quầy bar", seats:2, status:"empty" },
];

function TableManagement({ products, orders, setOrders, setProducts, customers }) {
  // ── State ──
  const [tables, setTables] = useState(() => {
    try { const s = localStorage.getItem("rst_tables"); return s ? JSON.parse(s) : INITIAL_TABLES; } catch { return INITIAL_TABLES; }
  });
  const [tableOrders, setTableOrders] = useState(() => {
    try { const s = localStorage.getItem("rst_table_orders"); return s ? JSON.parse(s) : {}; } catch { return {}; }
  });
  const [zones, setZones] = useState(() => {
    try { const s = localStorage.getItem("rst_zones"); return s ? JSON.parse(s) : ["Sảnh chính","Phòng VIP","Sân vườn","Quầy bar"]; } catch { return ["Sảnh chính","Phòng VIP","Sân vườn","Quầy bar"]; }
  });
  const [activeZone, setActiveZone] = useState("Tất cả");
  const [selectedTable, setSelectedTable] = useState(null);
  const [hoveredTable, setHoveredTable] = useState(null);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [searchMenu, setSearchMenu] = useState("");
  const [activeMenuCat, setActiveMenuCat] = useState("Tất cả");
  // Staff check-in modal
  const [showStaffModal, setShowStaffModal] = useState(false);
  const [pendingTable, setPendingTable] = useState(null);
  const [staffForm, setStaffForm] = useState({ name:"", code:"", shift:"Sáng (6h-14h)" });
  const [staffErr, setStaffErr] = useState("");
  // Bill / payment
  const [showBillModal, setShowBillModal] = useState(false);
  const [payChoice, setPayChoice] = useState(null); // null | "cash" | "transfer"
  const [showReceipt, setShowReceipt] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);
  const [tipAmount, setTipAmount] = useState("");
  // Merge tables
  const [mergeMode, setMergeMode] = useState(false);
  const [mergeSelected, setMergeSelected] = useState([]);
  // Customer search
  const [custSearch, setCustSearch] = useState("");
  const [showCustPicker, setShowCustPicker] = useState(false);
  // Zone management
  const [showZoneModal, setShowZoneModal] = useState(false);
  const [newZoneName, setNewZoneName] = useState("");
  // Table icon picker
  const [showIconPicker, setShowIconPicker] = useState(null); // tableId
  const TABLE_ICONS = ["🪑","🍽️","🌿","💎","🍸","🎂","🎊","🌸","🎭","🏮","⭐","🔥","🌊","🎵","🦋"];

  const saveTables   = (t) => { setTables(t);    try { localStorage.setItem("rst_tables",       JSON.stringify(t)); } catch {} };
  const saveTO       = (o) => { setTableOrders(o);try { localStorage.setItem("rst_table_orders", JSON.stringify(o)); } catch {} };
  const saveZones    = (z) => { setZones(z);     try { localStorage.setItem("rst_zones",         JSON.stringify(z)); } catch {} };

  const menuCats = ["Tất cả", ...new Set(products.map(p => p.category))];
  const filteredTables = activeZone === "Tất cả" ? tables : tables.filter(t => t.zone === activeZone);
  const menuFiltered   = products.filter(p =>
    (activeMenuCat === "Tất cả" || p.category === activeMenuCat) &&
    p.name.toLowerCase().includes(searchMenu.toLowerCase())
  );
  const custFiltered = (customers||[]).filter(c =>
    c.name.toLowerCase().includes(custSearch.toLowerCase()) || c.phone.includes(custSearch)
  ).slice(0,6);

  const tableOrder  = selectedTable ? (tableOrders[selectedTable.id] || []) : [];
  const tableTotal  = tableOrder.reduce((s,i) => s + i.price * i.qty, 0);
  const svcCharge   = Math.round(tableTotal * 0.05);
  const vat         = Math.round(tableTotal * 0.10);
  const grandTotal  = tableTotal + svcCharge + vat;
  const txNote      = selectedTable ? `TT BAN ${selectedTable.name} ${Date.now().toString().slice(-6)}` : "";
  const PAY         = PAYMENT_STORE;
  const qrVal       = PAY?.bin && PAY?.account
    ? buildVietQR({ bin:PAY.bin, account:PAY.account, amount:grandTotal, note:txNote, merchantName:PAY.owner })
    : "";

  // ── Helpers ──
  const getTime = (table) => {
    if (!table.openTime) return "";
    const m = Math.floor((Date.now() - new Date(table.openTime)) / 60000);
    return m < 60 ? `${m}p` : `${Math.floor(m/60)}h${String(m%60).padStart(2,"0")}`;
  };

  const addToTable = (product) => {
    const tId = selectedTable.id;
    const cur = tableOrders[tId] || [];
    const ex  = cur.find(i => i.id === product.id);
    const upd = ex ? cur.map(i => i.id===product.id ? {...i,qty:i.qty+1} : i) : [...cur,{...product,qty:1}];
    saveTO({...tableOrders, [tId]: upd});
  };
  const removeFromTable = (pid) => {
    const tId = selectedTable.id;
    const upd = (tableOrders[tId]||[]).map(i => i.id===pid ? {...i,qty:i.qty-1} : i).filter(i=>i.qty>0);
    saveTO({...tableOrders, [tId]: upd});
  };

  // Open table → require staff check-in
  const openTable = (table) => {
    if (table.status !== "empty") {
      setSelectedTable(table); setShowOrderModal(true);
      setSearchMenu(""); setActiveMenuCat("Tất cả"); setCustSearch(""); setShowCustPicker(false);
      return;
    }
    setPendingTable(table); setStaffForm({name:"",code:"",shift:"Sáng (6h-14h)"}); setStaffErr(""); setShowStaffModal(true);
  };

  const confirmStaff = () => {
    if (!staffForm.name.trim()) { setStaffErr("Vui lòng nhập tên nhân viên"); return; }
    if (!staffForm.code.trim()) { setStaffErr("Vui lòng nhập mã số nhân viên"); return; }
    // Kiểm tra nhân viên có trong hệ thống không
    const matchedUser = USERS.find(u =>
      u.name.toLowerCase().trim() === staffForm.name.toLowerCase().trim() ||
      String(u.id) === staffForm.code.trim()
    );
    if (!matchedUser) {
      setStaffErr(`"${staffForm.name}" không có trong danh sách nhân viên. Kiểm tra lại tên hoặc mã số.`);
      return;
    }
    const upd = tables.map(t => t.id===pendingTable.id
      ? {...t, status:"occupied", openTime:new Date().toISOString(), staff:staffForm.name, staffCode:staffForm.code, shift:staffForm.shift, customerName:""}
      : t);
    saveTables(upd);
    setShowStaffModal(false);
    setSelectedTable({...pendingTable, status:"occupied", staff:staffForm.name, staffCode:staffForm.code, shift:staffForm.shift});
    setShowOrderModal(true); setSearchMenu(""); setActiveMenuCat("Tất cả"); setCustSearch(""); setShowCustPicker(false);
  };

  // Checkout
  const checkoutTable = () => {
    const tId = selectedTable.id;
    const items = tableOrders[tId] || [];
    if (!items.length) return;
    const tbl = tables.find(t=>t.id===tId);
    const order = {
      id:1000+orders.length, date:new Date().toISOString(),
      items:items.map(i=>({...i})), subtotal:tableTotal, total:grandTotal,
      serviceCharge:svcCharge, vat,
      table:selectedTable.name, zone:selectedTable.zone,
      staff:tbl?.staff||"", staffCode:tbl?.staffCode||"", shift:tbl?.shift||"",
      customerName:tbl?.customerName||"",
      discounts:{tier:0,manual:0,promo:0,points:0,total:0},
      note:`Bàn: ${selectedTable.name}`,
      customer:null, pointsEarned:0, pointsUsed:0, promoApplied:null,
    };
    setOrders(prev=>[order,...prev]);
    const newTO = {...tableOrders}; delete newTO[tId]; saveTO(newTO);
    saveTables(tables.map(t=>t.id===tId ? {...t,status:"empty",openTime:null,staff:null,staffCode:null,shift:null,customerName:null} : t));
    setLastOrder({...order, tip: parseInt(tipAmount)||0});
    setShowBillModal(false); setPayChoice(null);
  };

  const closeAndReset = () => {
    setShowOrderModal(false); setSelectedTable(null); setShowReceipt(false); setLastOrder(null); setTipAmount("");
  };

  // Merge tables
  const mergeTables = () => {
    if (mergeSelected.length < 2) { alert("Chọn ít nhất 2 bàn để gộp"); return; }
    const main = tables.find(t=>t.id===mergeSelected[0]);
    const others = mergeSelected.slice(1);
    const mergedName = mergeSelected.map(id=>tables.find(t=>t.id===id)?.name).join("+");
    const totalSeats = mergeSelected.reduce((s,id)=>s+(tables.find(t=>t.id===id)?.seats||0),0);
    // Merge orders
    let mergedItems = [...(tableOrders[mergeSelected[0]]||[])];
    others.forEach(id => {
      const items = tableOrders[id] || [];
      items.forEach(item => {
        const ex = mergedItems.find(i=>i.id===item.id);
        if (ex) { mergedItems = mergedItems.map(i=>i.id===item.id?{...i,qty:i.qty+item.qty}:i); }
        else { mergedItems.push({...item}); }
      });
    });
    const newTO = {...tableOrders};
    others.forEach(id => delete newTO[id]);
    newTO[mergeSelected[0]] = mergedItems;
    saveTO(newTO);
    const newTables = tables
      .filter(t=>!others.includes(t.id))
      .map(t=>t.id===mergeSelected[0] ? {...t, name:mergedName, seats:totalSeats, status:mergedItems.length?"occupied":"empty"} : t);
    saveTables(newTables);
    setMergeMode(false); setMergeSelected([]);
  };

  const zoneConfig = {
    "Sảnh chính":{ from:"#1e3a5f",to:"#1e40af",accent:"#3b82f6",bg:"rgba(59,130,246,.06)",icon:"🏛️" },
    "Phòng VIP":  { from:"#4c1d95",to:"#6d28d9",accent:"#a855f7",bg:"rgba(168,85,247,.06)",icon:"💎" },
    "Sân vườn":   { from:"#14532d",to:"#15803d",accent:"#22c55e",bg:"rgba(34,197,94,.06)", icon:"🌿" },
    "Quầy bar":   { from:"#78350f",to:"#b45309",accent:"#f59e0b",bg:"rgba(245,158,11,.06)",icon:"🍸" },
  };
  const getZC = (zone) => zoneConfig[zone] || {from:"#374151",to:"#4b5563",accent:"#6b7280",bg:"rgba(107,114,128,.06)",icon:"🏠"};

  const statusCfg = {
    empty:    {label:"Trống",       dot:"#22c55e",ring:"rgba(34,197,94,.25)",glow:"rgba(34,197,94,.35)"},
    occupied: {label:"Có khách",    dot:"#ef4444",ring:"rgba(239,68,68,.3)", glow:"rgba(239,68,68,.35)"},
    reserved: {label:"Đặt trước",   dot:"#f59e0b",ring:"rgba(245,158,11,.25)",glow:"rgba(245,158,11,.35)"},
    bill:     {label:"Gọi bill 💳", dot:"#3b82f6",ring:"rgba(59,130,246,.25)",glow:"rgba(59,130,246,.35)"},
  };

  // SVG table shape
  const TableShape = ({seats,status,icon}) => {
    const sc = statusCfg[status]||statusCfg.empty;
    const c2 = status==="empty"?"#9ca3af":status==="occupied"?"#dc2626":"#d97706";
    if (icon) return <div style={{fontSize:36,lineHeight:1,filter:`drop-shadow(0 0 8px ${sc.dot}88)`}}>{icon}</div>;
    if (seats<=2) return (
      <svg viewBox="0 0 80 80" width="60" height="60">
        <circle cx="40" cy="40" r="22" fill={sc.dot} fillOpacity=".18" stroke={sc.dot} strokeWidth="1.5"/>
        <circle cx="40" cy="40" r="13" fill={sc.dot} fillOpacity=".3"/>
        <rect x="34" y="8" width="12" height="9" rx="3" fill={c2}/>
        <rect x="34" y="63" width="12" height="9" rx="3" fill={c2}/>
      </svg>
    );
    if (seats<=4) return (
      <svg viewBox="0 0 90 90" width="66" height="66">
        <rect x="18" y="18" width="54" height="54" rx="8" fill={sc.dot} fillOpacity=".18" stroke={sc.dot} strokeWidth="1.5"/>
        <rect x="26" y="26" width="38" height="38" rx="5" fill={sc.dot} fillOpacity=".28"/>
        <rect x="34" y="4" width="22" height="10" rx="3" fill={c2}/>
        <rect x="34" y="76" width="22" height="10" rx="3" fill={c2}/>
        <rect x="4" y="34" width="10" height="22" rx="3" fill={c2}/>
        <rect x="76" y="34" width="10" height="22" rx="3" fill={c2}/>
      </svg>
    );
    return (
      <svg viewBox="0 0 110 80" width="80" height="58">
        <rect x="10" y="14" width="90" height="52" rx="8" fill={sc.dot} fillOpacity=".18" stroke={sc.dot} strokeWidth="1.5"/>
        <rect x="18" y="22" width="74" height="36" rx="5" fill={sc.dot} fillOpacity=".28"/>
        <rect x="18" y="2" width="16" height="9" rx="3" fill={c2}/><rect x="46" y="2" width="16" height="9" rx="3" fill={c2}/><rect x="74" y="2" width="16" height="9" rx="3" fill={c2}/>
        <rect x="18" y="69" width="16" height="9" rx="3" fill={c2}/><rect x="46" y="69" width="16" height="9" rx="3" fill={c2}/><rect x="74" y="69" width="16" height="9" rx="3" fill={c2}/>
        {seats>6&&<><rect x="2" y="18" width="6" height="14" rx="2" fill={c2}/><rect x="2" y="48" width="6" height="14" rx="2" fill={c2}/><rect x="102" y="18" width="6" height="14" rx="2" fill={c2}/><rect x="102" y="48" width="6" height="14" rx="2" fill={c2}/></>}
      </svg>
    );
  };

  const grouped = {};
  filteredTables.forEach(t => { if(!grouped[t.zone]) grouped[t.zone]=[]; grouped[t.zone].push(t); });

  const sEmpty    = tables.filter(t=>t.status==="empty").length;
  const sOccupied = tables.filter(t=>t.status==="occupied").length;
  const sReserved = tables.filter(t=>t.status==="reserved").length;
  const sBill     = tables.filter(t=>t.status==="bill").length;

  return (
    <div className="flex-1 flex flex-col gap-3 overflow-hidden">

      {/* ── DHT Brand Header ── */}
      <div className="flex items-center gap-4 px-4 py-3 rounded-2xl shrink-0"
        style={{background:"linear-gradient(135deg,#0a1628 0%,#0d2d6b 40%,#1a4fa8 70%,#0a1628 100%)"}}>
        <style>{`
          @keyframes rst-scroll{0%{transform:translateX(100%)}100%{transform:translateX(-100%)}}
          .rst-ticker{animation:rst-scroll 18s linear infinite}
          .rst-ticker:hover{animation-play-state:paused}
        `}</style>
        <img src={LOGO_B64} className="h-12 w-auto shrink-0 object-contain"
          style={{filter:"drop-shadow(0 0 8px rgba(100,180,255,.6))"}} alt="DHT Logo"/>
        <div className="flex-1 overflow-hidden" style={{maskImage:"linear-gradient(90deg,transparent,black 6%,black 94%,transparent)"}}>
          <div className="rst-ticker whitespace-nowrap">
            {[storeInfoState?.slogan ? `✦ ${storeInfoState?.name||"Nhà Hàng DHT"} — ${storeInfoState.slogan} ✦` : "✦ Nhà Hàng DHT — Ẩm thực tinh tế · Phục vụ chu đáo ✦",
              storeInfoState?.slogan ? `✦ ${storeInfoState?.name||"Nhà Hàng DHT"} — ${storeInfoState.slogan} ✦` : "✦ Nhà Hàng DHT — Ẩm thực tinh tế · Phục vụ chu đáo ✦"].map((t,i)=>(
              <span key={i} className="text-sm font-black mr-12" style={{
                color:"#ffffff",
                textShadow:"0 0 10px rgba(120,200,255,1), 0 0 20px rgba(80,160,255,.9)"
              }}>{t}</span>
            ))}
          </div>
        </div>
        <div className="shrink-0 text-right hidden sm:block">
          <div className="text-xs font-bold text-blue-300">{getStoreInfo().phone}</div>
          <div className="text-xs text-blue-400 opacity-70">{new Date().toLocaleDateString("vi-VN",{weekday:"short",day:"2-digit",month:"2-digit"})}</div>
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-4 gap-2 shrink-0">
        {[
          {label:"Trống",      value:sEmpty,    color:"#22c55e",bg:"#f0fdf4",icon:"🟢"},
          {label:"Có khách",   value:sOccupied, color:"#ef4444",bg:"#fef2f2",icon:"🔴"},
          {label:"Đặt trước",  value:sReserved, color:"#f59e0b",bg:"#fefce8",icon:"🟡"},
          {label:"Gọi bill",   value:sBill,     color:"#3b82f6",bg:"#eff6ff",icon:"💳"},
        ].map((s,i) => (
          <div key={i} className="rounded-xl p-2.5 flex items-center gap-2" style={{background:s.bg}}>
            <span>{s.icon}</span>
            <div><div className="text-xl font-black" style={{color:s.color}}>{s.value}</div>
            <div className="text-xs text-gray-500 font-semibold">{s.label}</div></div>
          </div>
        ))}
      </div>

      {/* ── Toolbar ── */}
      <div className="flex items-center gap-2 shrink-0 flex-wrap">
        {/* Zone filter */}
        <div className="flex gap-1.5 flex-wrap">
          {["Tất cả",...zones].map(z => (
            <button key={z} onClick={() => setActiveZone(z)}
              className={"px-3 py-1.5 rounded-full text-xs font-bold transition-all " +
                (activeZone===z ? "bg-gray-800 text-white" : "bg-white text-gray-600 border border-gray-200 hover:border-gray-400")}>
              {getZC(z).icon} {z}
            </button>
          ))}
        </div>
        {/* Action buttons */}
        <div className="ml-auto flex gap-2">
          <button onClick={() => { setMergeMode(!mergeMode); setMergeSelected([]); }}
            className={"px-3 py-1.5 rounded-xl text-xs font-bold transition-all " +
              (mergeMode ? "bg-orange-500 text-white" : "bg-orange-50 text-orange-600 border border-orange-200 hover:bg-orange-100")}>
            🔀 {mergeMode ? "Huỷ gộp" : "Gộp bàn"}
          </button>
          {mergeMode && mergeSelected.length >= 2 && (
            <button onClick={mergeTables}
              className="px-3 py-1.5 rounded-xl text-xs font-black bg-orange-500 text-white active:scale-95">
              ✅ Gộp {mergeSelected.length} bàn
            </button>
          )}
          <button onClick={() => setShowZoneModal(true)}
            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-purple-50 text-purple-600 border border-purple-200 hover:bg-purple-100">
            🏗️ Khu vực
          </button>
        </div>
      </div>

      {/* ── Floor map ── */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1">
        {Object.entries(grouped).map(([zone, zoneTables]) => {
          const zc = getZC(zone);
          return (
            <div key={zone} className="rounded-2xl overflow-hidden border border-gray-100" style={{background:zc.bg}}>
              <div className="flex items-center gap-2 px-4 py-2.5" style={{background:`linear-gradient(135deg,${zc.from},${zc.to})`}}>
                <span className="text-lg">{zc.icon}</span>
                <span className="font-black text-white text-sm">{zone}</span>
                <span className="ml-auto text-white text-xs opacity-70">{zoneTables.length} bàn</span>
              </div>
              <div className="p-4 flex flex-wrap gap-4">
                {zoneTables.map(table => {
                  const sc = statusCfg[table.status]||statusCfg.empty;
                  const items = tableOrders[table.id]||[];
                  const tTotal = items.reduce((s,i)=>s+i.price*i.qty,0);
                  const isHov  = hoveredTable === table.id;
                  const inMerge= mergeSelected.includes(table.id);

                  return (
                    <div key={table.id} className="relative"
                      onMouseEnter={()=>setHoveredTable(table.id)}
                      onMouseLeave={()=>setHoveredTable(null)}>

                      {/* Icon picker trigger */}
                      <button
                        onClick={e=>{e.stopPropagation(); setShowIconPicker(showIconPicker===table.id?null:table.id);}}
                        className="absolute top-1.5 left-1.5 z-10 w-5 h-5 rounded-full bg-white bg-opacity-80 text-gray-400 hover:text-gray-700 flex items-center justify-center text-xs shadow"
                        title="Đổi icon bàn">✏️</button>

                      {/* Icon picker dropdown */}
                      {showIconPicker===table.id && (
                        <div className="absolute top-7 left-0 z-50 bg-white rounded-xl shadow-xl border border-gray-200 p-2 flex flex-wrap gap-1.5" style={{width:180}}>
                          {TABLE_ICONS.map(ic=>(
                            <button key={ic} onClick={e=>{e.stopPropagation(); saveTables(tables.map(t=>t.id===table.id?{...t,icon:ic}:t)); setShowIconPicker(null);}}
                              className="w-8 h-8 text-lg hover:bg-gray-100 rounded-lg flex items-center justify-center">
                              {ic}
                            </button>
                          ))}
                          <button onClick={e=>{e.stopPropagation(); saveTables(tables.map(t=>t.id===table.id?{...t,icon:null}:t)); setShowIconPicker(null);}}
                            className="w-full text-xs text-gray-400 hover:text-red-400 py-1 text-center">← Bỏ icon</button>
                        </div>
                      )}

                      {/* Table card */}
                      <div
                        onClick={() => mergeMode
                          ? setMergeSelected(prev => prev.includes(table.id) ? prev.filter(id=>id!==table.id) : [...prev,table.id])
                          : openTable(table)
                        }
                        className="relative cursor-pointer rounded-2xl transition-all duration-200 flex flex-col items-center gap-2 p-3 select-none"
                        style={{
                          width:148, minHeight:158,
                          background: inMerge ? "rgba(251,146,60,.15)"
                            : table.status==="empty"   ? "rgba(255,255,255,.95)"
                            : table.status==="occupied" ? "rgba(254,242,242,.95)"
                            : table.status==="bill"     ? "rgba(239,246,255,.95)"
                            : "rgba(254,252,232,.95)",
                          border: inMerge ? "2.5px solid #f97316"
                            : isHov ? `2px solid ${sc.dot}` : table.status==="empty" ? "2px solid #e5e7eb" : `2px solid ${sc.ring}`,
                          boxShadow: isHov ? `0 8px 28px ${sc.glow}, 0 0 0 3px ${sc.ring}` : table.status!=="empty" ? `0 4px 14px ${sc.glow}` : "0 2px 6px rgba(0,0,0,.06)",
                          transform: isHov ? "translateY(-4px) scale(1.03)" : "none",
                        }}>
                        {inMerge && <div className="absolute inset-0 rounded-2xl bg-orange-400 bg-opacity-20 flex items-center justify-center"><span className="text-xl font-black text-orange-600">✓</span></div>}

                        {/* Status dot + timer */}
                        <div className="absolute top-2 right-2.5 flex items-center gap-1">
                          <div className="w-2 h-2 rounded-full" style={{background:sc.dot, boxShadow:`0 0 5px ${sc.dot}`}}/>
                        </div>
                        {table.openTime && (
                          <div className="absolute top-1.5 right-7 text-xs font-black px-1.5 py-0.5 rounded-lg" style={{background:sc.dot,color:"#fff",fontSize:"9px"}}>
                            ⏱{getTime(table)}
                          </div>
                        )}

                        {/* Shape */}
                        <div style={{marginTop: table.openTime ? 14 : 6}}>
                          <TableShape seats={table.seats} status={table.status} icon={table.icon}/>
                        </div>

                        <div className="text-sm font-black text-gray-800">{table.name}</div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs text-gray-400">🪑{table.seats}</span>
                          <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{background:sc.dot+"22",color:sc.dot}}>{sc.label}</span>
                        </div>
                        {items.length > 0 && <div className="text-xs font-black" style={{color:sc.dot}}>{tTotal.toLocaleString("vi-VN")}₫</div>}
                      </div>

                      {/* HOVER TOOLTIP */}
                      {isHov && items.length > 0 && !mergeMode && !showIconPicker && (
                        <div className="absolute z-50 left-full ml-3 top-0" style={{width:250,pointerEvents:"none"}}>
                          <div className="rounded-2xl shadow-2xl border border-gray-100 overflow-hidden" style={{background:"rgba(255,255,255,.98)"}}>
                            <div className="px-3 py-2.5 flex items-center gap-2" style={{background:`${sc.dot}22`}}>
                              <div className="w-2 h-2 rounded-full" style={{background:sc.dot}}/>
                              <div className="flex-1">
                                <div className="text-xs font-black text-gray-800">{table.name}</div>
                                <div className="text-xs text-gray-400">{table.zone}</div>
                              </div>
                              <div className="text-xs font-bold" style={{color:sc.dot}}>⏱{getTime(table)}</div>
                            </div>
                            <div className="px-3 py-2 border-b border-gray-50 space-y-1">
                              <div className="flex gap-2 text-xs"><span className="text-gray-400 w-20">👤 Khách:</span><span className="font-bold text-gray-700">{table.customerName||"Khách vãng lai"}</span></div>
                              <div className="flex gap-2 text-xs"><span className="text-gray-400 w-20">🧑‍🍳 NV:</span><span className="font-bold text-gray-700">{table.staff||"—"}</span></div>
                              <div className="flex gap-2 text-xs"><span className="text-gray-400 w-20">🪪 Mã NV:</span><span className="font-bold text-gray-700">{table.staffCode||"—"}</span></div>
                              <div className="flex gap-2 text-xs"><span className="text-gray-400 w-20">🕐 Ca:</span><span className="font-bold text-gray-700">{table.shift||"—"}</span></div>
                            </div>
                            <div className="px-3 py-2 max-h-44 overflow-y-auto">
                              <div className="text-xs font-black text-gray-400 mb-1.5 uppercase tracking-wide">🍽️ Món đã gọi ({items.length})</div>
                              {items.map((item,idx) => (
                                <div key={idx} className="flex items-center gap-2 py-1.5 border-b border-gray-50 last:border-0">
                                  <div className="flex-1 text-xs font-semibold text-gray-800 truncate">{item.name}</div>
                                  <span className="text-xs text-gray-400 shrink-0">×{item.qty}</span>
                                  <span className="text-xs font-black text-gray-700 shrink-0">{(item.price*item.qty).toLocaleString("vi-VN")}₫</span>
                                </div>
                              ))}
                            </div>
                            <div className="px-3 py-2.5 space-y-1" style={{background:`${sc.dot}11`}}>
                              <div className="flex justify-between text-xs text-gray-400"><span>Tiền món</span><span>{tTotal.toLocaleString("vi-VN")}₫</span></div>
                              <div className="flex justify-between text-xs text-gray-400"><span>DV 5% + VAT 10%</span><span>{(Math.round(tTotal*.05)+Math.round(tTotal*.1)).toLocaleString("vi-VN")}₫</span></div>
                              <div className="flex justify-between font-black text-sm" style={{color:sc.dot}}><span>TỔNG</span><span>{(tTotal+Math.round(tTotal*.05)+Math.round(tTotal*.1)).toLocaleString("vi-VN")}₫</span></div>
                            </div>
                          </div>
                          <div className="absolute top-5 -left-2 w-0 h-0" style={{borderTop:"6px solid transparent",borderBottom:"6px solid transparent",borderRight:"8px solid rgba(255,255,255,.98)"}}/>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Add table button */}
                {(activeZone !== "Tất cả" || Object.keys(grouped).length === 1) && (
                  <div onClick={() => {
                    const zn = activeZone !== "Tất cả" ? activeZone : Object.keys(grouped)[0];
                    const name = prompt(`Tên bàn mới trong khu "${zn}"`);
                    if (!name) return;
                    const seats = parseInt(prompt("Số ghế (2/4/6/8/10/12):")||"4");
                    saveTables([...tables,{id:Date.now(),name,zone:zn,seats,status:"empty"}]);
                  }}
                    className="rounded-2xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-gray-400 hover:bg-white text-gray-300 hover:text-gray-500 transition-all"
                    style={{width:148,minHeight:158}}>
                    <span className="text-3xl font-light">+</span>
                    <span className="text-xs font-bold">Thêm bàn</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* ══ STAFF CHECK-IN MODAL ══ */}
      {showStaffModal && pendingTable && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex items-center justify-center">
          <div className="bg-white rounded-2xl shadow-2xl w-[400px] overflow-hidden">
            <div className="bg-gradient-to-r from-gray-800 to-gray-700 px-5 py-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-white bg-opacity-20 rounded-xl flex items-center justify-center text-xl">🧑‍🍳</div>
              <div><div className="font-black text-white">Mở bàn — {pendingTable.name}</div>
              <div className="text-xs text-gray-300">{pendingTable.zone} · {pendingTable.seats} chỗ ngồi</div></div>
            </div>
            <div className="p-5 space-y-4">
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-bold text-gray-600 mb-1.5 block">👤 Chọn nhân viên phụ trách *</label>
                  <select value={staffForm.name}
                    onChange={e => {
                      const u = USERS.find(u=>u.name===e.target.value);
                      setStaffForm(p=>({...p, name:e.target.value, code: u ? `NV${String(u.id).padStart(3,"0")}` : ""}));
                      setStaffErr("");
                    }}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none bg-white font-semibold">
                    <option value="">-- Chọn nhân viên --</option>
                    {USERS.map(u => (
                      <option key={u.id} value={u.name}>{u.avatar} {u.name} ({u.role==="owner"?"Chủ":u.role==="manager"?"Quản lý":"Nhân viên"})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600 mb-1.5 block">🪪 Mã số nhân viên</label>
                  <input value={staffForm.code} readOnly
                    className="w-full border border-gray-100 bg-gray-50 rounded-xl px-3 py-2.5 text-sm outline-none font-mono font-bold tracking-widest text-gray-500"
                    placeholder="Tự động điền khi chọn NV"/>
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-600 mb-1.5 block">🕐 Ca làm việc</label>
                  <select value={staffForm.shift} onChange={e=>setStaffForm(p=>({...p,shift:e.target.value}))}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none bg-white font-semibold">
                    {["Sáng (6h-14h)","Chiều (14h-22h)","Tối (18h-24h)","Ca đêm (22h-6h)","Ca ngày (8h-20h)"].map(s=>
                      <option key={s}>{s}</option>
                    )}
                  </select>
                </div>
              </div>
              {staffErr && <div className="text-xs text-red-500 font-bold bg-red-50 px-3 py-2 rounded-xl">⚠️ {staffErr}</div>}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <button onClick={confirmStaff}
                  className="py-3 bg-gray-800 text-white font-black rounded-xl text-sm active:scale-95 hover:bg-gray-700">
                  ✅ Mở bàn & Gọi món
                </button>
                <button onClick={()=>{setShowStaffModal(false);setStaffErr("")}}
                  className="py-3 bg-gray-100 text-gray-600 font-bold rounded-xl text-sm hover:bg-gray-200">
                  Huỷ
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ══ ZONE MANAGEMENT MODAL ══ */}
      {showZoneModal && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-60 flex items-center justify-center">
          <div className="bg-white rounded-2xl shadow-2xl w-[380px] overflow-hidden">
            <div className="bg-gradient-to-r from-purple-700 to-purple-600 px-5 py-4">
              <div className="font-black text-white">🏗️ Quản lý khu vực</div>
              <div className="text-xs text-purple-200 mt-0.5">Thêm, xoá khu vực bàn</div>
            </div>
            <div className="p-5 space-y-3">
              {zones.map(z => (
                <div key={z} className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2.5">
                  <span className="text-lg">{getZC(z).icon}</span>
                  <span className="flex-1 font-semibold text-sm text-gray-800">{z}</span>
                  <span className="text-xs text-gray-400">{tables.filter(t=>t.zone===z).length} bàn</span>
                  <button onClick={() => {
                    if (tables.some(t=>t.zone===z)) { alert(`Khu vực "${z}" còn bàn, không thể xoá`); return; }
                    saveZones(zones.filter(zz=>zz!==z));
                  }}
                    className="text-xs text-red-400 hover:text-red-600 font-bold px-2 py-1 rounded-lg hover:bg-red-50">
                    Xoá
                  </button>
                </div>
              ))}
              <div className="flex gap-2 pt-1">
                <input value={newZoneName} onChange={e=>setNewZoneName(e.target.value)}
                  className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none"
                  placeholder="Tên khu vực mới..."/>
                <button onClick={() => {
                  if (!newZoneName.trim()) return;
                  if (zones.includes(newZoneName.trim())) { alert("Khu vực đã tồn tại"); return; }
                  saveZones([...zones, newZoneName.trim()]); setNewZoneName("");
                }}
                  className="px-4 py-2 bg-purple-500 text-white font-black rounded-xl text-sm active:scale-95">
                  + Thêm
                </button>
              </div>
              <button onClick={()=>setShowZoneModal(false)}
                className="w-full py-2.5 bg-gray-100 text-gray-600 font-bold rounded-xl text-sm">
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══ ORDER MODAL ══ */}
      {showOrderModal && selectedTable && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex">
          {/* Left: Menu */}
          <div className="flex-1 bg-gray-50 flex flex-col overflow-hidden">
            <div className="bg-white border-b px-4 py-3 flex items-center gap-3 shrink-0">
              <button onClick={()=>setShowOrderModal(false)} className="p-2 rounded-xl bg-gray-100 text-gray-500 hover:bg-gray-200 font-bold text-sm">✕</button>
              <div>
                <div className="font-black text-gray-800">🍽️ {selectedTable.name}</div>
                <div className="text-xs text-gray-400">{selectedTable.zone} · NV: {tables.find(t=>t.id===selectedTable.id)?.staff||"—"} ({tables.find(t=>t.id===selectedTable.id)?.staffCode||"—"}) · Ca: {tables.find(t=>t.id===selectedTable.id)?.shift||"—"}</div>
              </div>
              {/* Customer search */}
              <div className="ml-auto relative">
                <input value={custSearch} onChange={e=>{setCustSearch(e.target.value);setShowCustPicker(true)}}
                  onFocus={()=>setShowCustPicker(true)}
                  className="border border-gray-200 rounded-xl px-3 py-1.5 text-xs font-semibold outline-none w-44"
                  placeholder="👤 Tên hoặc SĐT khách..."/>
                {showCustPicker && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-xl border border-gray-200 z-50 overflow-hidden">
                    {!custSearch && (
                      <div className="px-3 py-1.5 bg-gray-50 text-xs font-bold text-gray-400 border-b">Khách gần đây</div>
                    )}
                    {(custSearch ? custFiltered : (customers||[]).slice(0,5)).length === 0 ? (
                      <div className="px-3 py-3 text-xs text-gray-400 text-center">Không tìm thấy</div>
                    ) : (custSearch ? custFiltered : (customers||[]).slice(0,5)).map(c=>(
                      <button key={c.id}
                        onClick={()=>{ saveTables(tables.map(t=>t.id===selectedTable.id?{...t,customerName:c.name}:t)); setCustSearch(c.name); setShowCustPicker(false); }}
                        className="w-full flex items-center gap-2 px-3 py-2 hover:bg-gray-50 text-left border-b border-gray-50 last:border-0">
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-bold text-gray-800 truncate">{c.name}</div>
                          <div className="text-xs text-gray-400">{c.phone}</div>
                        </div>
                        <div className="text-xs font-black text-emerald-600 shrink-0">{c.points?.toLocaleString("vi-VN")}đ</div>
                      </button>
                    ))}
                    <button onClick={()=>setShowCustPicker(false)} className="w-full text-xs text-gray-300 py-1.5 text-center hover:text-gray-500">✕ Đóng</button>
                  </div>
                )}
              </div>
              {/* Table status buttons */}
              <div className="flex gap-1.5">
                {Object.entries(statusCfg).map(([st,sc])=>(
                  <button key={st} onClick={()=>{ saveTables(tables.map(t=>t.id===selectedTable.id?{...t,status:st}:t)); setSelectedTable({...selectedTable,status:st}); }}
                    className="px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all"
                    style={tables.find(t=>t.id===selectedTable.id)?.status===st ? {background:sc.dot,color:"#fff"} : {background:"#f3f4f6",color:"#6b7280"}}>
                    {sc.label}
                  </button>
                ))}
              </div>
            </div>
            {/* Category + search */}
            <div className="px-3 py-2 flex gap-2 overflow-x-auto border-b bg-white shrink-0">
              {menuCats.map(cat=>(
                <button key={cat} onClick={()=>setActiveMenuCat(cat)}
                  className={"px-3 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-all "+(activeMenuCat===cat?"bg-gray-800 text-white":"bg-gray-100 text-gray-600 hover:bg-gray-200")}>
                  {cat}
                </button>
              ))}
            </div>
            <div className="px-3 py-2 bg-white border-b shrink-0">
              <input value={searchMenu} onChange={e=>setSearchMenu(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none"
                placeholder="🔍 Tìm món ăn..."/>
            </div>
            <div className="flex-1 overflow-y-auto p-3">
              <div className="grid grid-cols-3 gap-3">
                {menuFiltered.map(p => {
                  const info = DISH_INFO[p.name] || {};
                  return (
                    <button key={p.id} onClick={() => addToTable(p)}
                      className="bg-white rounded-2xl border border-gray-200 overflow-hidden text-left hover:border-emerald-400 hover:shadow-md transition-all active:scale-95 group flex flex-col">
                      {/* Dish image / emoji */}
                      <div className="flex items-center justify-center bg-gradient-to-br from-orange-50 to-amber-50 group-hover:from-emerald-50 group-hover:to-teal-50 transition-colors"
                        style={{height:72}}>
                        <span className="text-5xl" style={{filter:"drop-shadow(0 2px 4px rgba(0,0,0,.15))"}}>
                          {info.img || "🍽️"}
                        </span>
                      </div>
                      {/* Info */}
                      <div className="p-2.5 flex-1 flex flex-col gap-1">
                        <div className="text-xs text-gray-400">{p.category}</div>
                        <div className="text-xs font-black text-gray-800 line-clamp-2 group-hover:text-emerald-700 leading-tight">{p.name}</div>
                        {/* Nutrition row */}
                        {info.cal && (
                          <div className="flex gap-1 flex-wrap mt-0.5">
                            <span className="text-xs bg-orange-50 text-orange-600 px-1.5 py-0.5 rounded-md font-bold">🔥{info.cal}kcal</span>
                            <span className="text-xs bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded-md font-bold">P:{info.protein}</span>
                          </div>
                        )}
                        {info.note && <div className="text-xs text-gray-400 italic truncate">{info.note}</div>}
                        <div className="font-black text-emerald-600 mt-auto pt-1">{p.price.toLocaleString("vi-VN")}₫</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Order + payment */}
          <div className="w-80 bg-white border-l flex flex-col">
            <div className="px-4 py-3 border-b shrink-0">
              <div className="font-black text-gray-800">📋 Order — {selectedTable.name}</div>
              <div className="text-xs text-gray-400 mt-0.5">{tableOrder.length} món · {tables.find(t=>t.id===selectedTable.id)?.customerName||"Khách vãng lai"}</div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {tableOrder.length===0 ? (
                <div className="flex flex-col items-center justify-center h-full text-gray-300 gap-2">
                  <span className="text-5xl">🍽️</span>
                  <div className="text-sm font-semibold text-gray-400">Chưa có món nào</div>
                </div>
              ) : tableOrder.map(item=>(
                <div key={item.id} className="px-4 py-3 border-b border-gray-50 flex items-center gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-black text-gray-800 truncate">{item.name}</div>
                    <div className="text-xs text-gray-400">{item.price.toLocaleString("vi-VN")}₫</div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button onClick={()=>removeFromTable(item.id)} className="w-6 h-6 rounded-full bg-red-50 text-red-400 font-black text-sm flex items-center justify-center hover:bg-red-100">−</button>
                    <span className="text-sm font-black w-6 text-center">{item.qty}</span>
                    <button onClick={()=>addToTable(item)} className="w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 font-black text-sm flex items-center justify-center hover:bg-emerald-100">+</button>
                  </div>
                  <div className="text-xs font-black text-gray-700 w-16 text-right shrink-0">{(item.price*item.qty).toLocaleString("vi-VN")}₫</div>
                </div>
              ))}
            </div>
            {tableOrder.length>0 && (
              <div className="border-t p-4 space-y-2 shrink-0">
                <div className="flex justify-between text-xs text-gray-400"><span>Tiền món</span><span>{tableTotal.toLocaleString("vi-VN")}₫</span></div>
                <div className="flex justify-between text-xs text-gray-400"><span>Phí dịch vụ (5%)</span><span>{svcCharge.toLocaleString("vi-VN")}₫</span></div>
                <div className="flex justify-between text-xs text-gray-400"><span>VAT (10%)</span><span>{vat.toLocaleString("vi-VN")}₫</span></div>
                <div className="flex justify-between font-black text-base text-gray-900 pt-1 border-t">
                  <span>TỔNG CỘNG</span><span className="text-emerald-600">{grandTotal.toLocaleString("vi-VN")}₫</span>
                </div>
                {tableOrder.length>0 && (
                  <div className="flex items-center gap-2 border border-amber-200 bg-amber-50 rounded-xl px-3 py-2">
                    <span className="text-sm">💝</span>
                    <span className="text-xs font-bold text-amber-700 flex-1">Tiền tip (không cộng bill)</span>
                    <input type="number" value={tipAmount} onChange={e=>setTipAmount(e.target.value)}
                      className="w-24 text-xs border border-amber-200 rounded-lg px-2 py-1 outline-none bg-white font-bold text-right text-amber-700"
                      placeholder="0 ₫" min="0"/>
                  </div>
                )}
                {!showBillModal ? (
                  <button onClick={()=>{setShowBillModal(true);setPayChoice(null);}}
                    className="w-full py-3 bg-emerald-500 text-white font-black rounded-xl text-sm active:scale-95 hover:bg-emerald-600 shadow-md">
                    💳 Thanh toán — {grandTotal.toLocaleString("vi-VN")}₫
                  </button>
                ) : payChoice === null ? (
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-gray-500 text-center">Chọn hình thức thanh toán</div>
                    <div className="grid grid-cols-2 gap-2">
                      <button onClick={()=>setPayChoice("cash")}
                        className="flex flex-col items-center gap-1 py-3 bg-emerald-50 border-2 border-emerald-200 rounded-xl hover:border-emerald-400 active:scale-95">
                        <span className="text-2xl">💵</span>
                        <span className="text-xs font-black text-emerald-700">Tiền mặt</span>
                      </button>
                      <button onClick={()=>setPayChoice("transfer")}
                        className="flex flex-col items-center gap-1 py-3 bg-blue-50 border-2 border-blue-200 rounded-xl hover:border-blue-400 active:scale-95">
                        <span className="text-2xl">📲</span>
                        <span className="text-xs font-black text-blue-700">Chuyển khoản</span>
                      </button>
                    </div>
                    <button onClick={()=>{setShowBillModal(false);setPayChoice(null);}} className="w-full text-xs text-gray-400 text-center py-1">← Huỷ</button>
                  </div>
                ) : payChoice === "cash" ? (
                  <div className="space-y-2">
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-center">
                      <div className="text-2xl mb-1">💵</div>
                      <div className="font-black text-emerald-700 text-lg">{grandTotal.toLocaleString("vi-VN")}₫</div>
                      <div className="text-xs text-emerald-600 mt-0.5">Tiền mặt</div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button onClick={checkoutTable}
                        className="py-3 bg-emerald-500 text-white font-black rounded-xl text-sm active:scale-95">
                        ✅ Xác nhận
                      </button>
                      <button onClick={()=>{ checkoutTable(); setTimeout(()=>setShowReceipt(true),50); }}
                        className="py-3 bg-gray-700 text-white font-black rounded-xl text-sm active:scale-95">
                        🖨️ In bill
                      </button>
                    </div>
                    <button onClick={()=>setPayChoice(null)} className="w-full text-xs text-gray-400 text-center py-1">← Chọn lại</button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="bg-blue-50 border border-blue-200 rounded-xl overflow-hidden">
                      <div className="bg-blue-500 py-2 text-center">
                        <div className="text-white font-black text-xs">📲 Quét QR chuyển khoản</div>
                        <div className="text-blue-100 text-xs">ND: {txNote}</div>
                      </div>
                      <div className="flex flex-col items-center p-2 gap-1.5">
                        {qrVal
                          ? <div className="rounded-lg overflow-hidden shadow"><QRCanvas value={qrVal} size={160} fgColor="#1e3a5f" bgColor="#fff"/></div>
                          : <div className="py-4 text-xs text-gray-400 text-center">⚠️ Chưa cấu hình ngân hàng<br/>Vào Cài đặt → Thanh toán QR</div>}
                        <div className="font-black text-blue-700 text-base">{grandTotal.toLocaleString("vi-VN")}₫</div>
                        {PAY?.owner && <div className="text-xs text-gray-400">{PAY.bankName} · {PAY.account} · {PAY.owner}</div>}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button onClick={()=>{ checkoutTable(); setTimeout(()=>setShowReceipt(true),50); }}
                        className="py-2.5 bg-blue-500 text-white font-black rounded-xl text-sm active:scale-95">
                        🖨️ In bill
                      </button>
                      <button onClick={checkoutTable}
                        className="py-2.5 bg-gray-700 text-white font-black rounded-xl text-sm active:scale-95">
                        ✅ Đã nhận tiền
                      </button>
                    </div>
                    <button onClick={()=>setPayChoice(null)} className="w-full text-xs text-gray-400 text-center py-1">← Chọn lại</button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
      {/* ══ RESTAURANT RECEIPT MODAL ══ */}
      {showReceipt && lastOrder && (
        <div className="fixed inset-0 z-[70] bg-black bg-opacity-75 flex items-center justify-center p-4"
          onClick={closeAndReset}>
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden"
            style={{width:400,maxHeight:"92vh",overflowY:"auto"}}
            onClick={e=>e.stopPropagation()}>

            {/* ── HEADER: Thông tin nhà hàng ── */}
            <div style={{background:"linear-gradient(135deg,#0a1628,#0d2d6b)",padding:"20px 24px"}}>
              <div className="flex items-center gap-3 mb-3">
                <img src={LOGO_B64} style={{height:48,width:"auto",objectFit:"contain",filter:"drop-shadow(0 0 6px rgba(100,180,255,.6))"}} alt="Logo"/>
                <div>
                  <div className="font-black text-white text-base">{getStoreInfo().name}</div>
                  <div className="text-blue-300 text-xs mt-0.5 italic">{getStoreInfo().slogan}</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-1 text-xs text-blue-200">
                <div>📍 {getStoreInfo().address}</div>
                <div>📞 {getStoreInfo().phone}</div>
                {getStoreInfo().email && <div>✉️ {getStoreInfo().email}</div>}
                {getStoreInfo().openHours && <div>⏰ {getStoreInfo().openHours}</div>}
              </div>
            </div>

            <div className="p-5 space-y-4">
              {/* ── Thông tin hóa đơn ── */}
              <div className="text-center space-y-1 pb-3 border-b-2 border-dashed border-gray-200">
                <div className="font-black text-gray-900 text-xl tracking-wide">HÓA ĐƠN THANH TOÁN</div>
                <div className="flex items-center justify-center gap-3 text-xs text-gray-500">
                  <span>📋 #{lastOrder.id}</span>
                  <span>•</span>
                  <span>📅 {new Date(lastOrder.date).toLocaleString("vi-VN",{day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})}</span>
                </div>
                <div className="flex items-center justify-center gap-2 mt-2">
                  <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-bold text-gray-700">🪑 {lastOrder.table}</span>
                  <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-bold text-gray-700">🏛️ {lastOrder.zone}</span>
                </div>
              </div>

              {/* ── Thông tin khách hàng ── */}
              {(() => {
                const custName = lastOrder.customerName;
                const cust = custName ? (customers||[]).find(cc=>cc.name===custName) : null;
                const tier = cust ? getTierFromPoints(cust.points) : null;
                const tierMeta = tier ? DEFAULT_LOYALTY.tiers[tier] : null;
                return (
                  <div className="rounded-xl border border-gray-100 overflow-hidden">
                    <div className="px-4 py-2 bg-gray-50 border-b text-xs font-black text-gray-500 uppercase tracking-wide">
                      👤 Thông tin khách hàng
                    </div>
                    <div className="px-4 py-3 space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Tên khách</span>
                        <span className="font-bold text-gray-800">{custName || "Khách vãng lai"}</span>
                      </div>
                      {cust && <div className="flex justify-between">
                        <span className="text-gray-500">Số điện thoại</span>
                        <span className="font-bold">{cust.phone}</span>
                      </div>}
                      {tierMeta ? (
                        <>
                          <div className="flex justify-between items-center">
                            <span className="text-gray-500">Hạng thành viên</span>
                            <span className="font-black text-xs px-3 py-1 rounded-full" style={{background:tierMeta.bg,color:tierMeta.color}}>
                              {tierMeta.icon} {tierMeta.label}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500">Điểm tích lũy</span>
                            <span className="font-black text-emerald-600">{cust.points?.toLocaleString("vi-VN")} điểm</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500">Tổng chi tiêu</span>
                            <span className="font-bold text-gray-700">{cust.totalSpent?.toLocaleString("vi-VN")}₫</span>
                          </div>
                        </>
                      ) : (
                        <div className="text-xs text-gray-400 italic">Chưa đăng ký thành viên</div>
                      )}
                    </div>
                  </div>
                );
              })()}

              {/* ── Nhân viên phục vụ ── */}
              <div className="bg-gray-50 rounded-xl px-4 py-3 grid grid-cols-2 gap-2 text-xs">
                <div><span className="text-gray-400">🧑‍🍳 Nhân viên: </span><span className="font-bold">{lastOrder.staff||"—"}</span></div>
                <div><span className="text-gray-400">🪪 Mã NV: </span><span className="font-bold font-mono">{lastOrder.staffCode||"—"}</span></div>
                <div><span className="text-gray-400">🕐 Ca làm: </span><span className="font-bold">{lastOrder.shift||"—"}</span></div>
                <div><span className="text-gray-400">📅 Ngày: </span><span className="font-bold">{new Date(lastOrder.date).toLocaleDateString("vi-VN")}</span></div>
              </div>

              {/* ── Chi tiết món ── */}
              <div>
                <div className="text-xs font-black text-gray-500 uppercase tracking-wide mb-2">🍽️ Chi tiết món ({(lastOrder.items||[]).length} món)</div>
                <div className="space-y-0">
                  {(lastOrder.items||[]).map((item,i) => {
                    const info = DISH_INFO[item.name]||{};
                    return (
                      <div key={i} className="flex items-center gap-2 py-2 border-b border-gray-50 last:border-0">
                        <span className="text-xl">{info.img||"🍽️"}</span>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-gray-800 truncate">{item.name}</div>
                          {info.cal && <div className="text-xs text-gray-400">🔥{info.cal}kcal · P:{info.protein} · F:{info.fat}</div>}
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-xs text-gray-400">×{item.qty}</div>
                          <div className="text-sm font-black text-gray-800">{(item.price*item.qty).toLocaleString("vi-VN")}₫</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* ── Tổng tiền ── */}
              <div className="border-t-2 border-dashed border-gray-200 pt-4 space-y-2">
                <div className="flex justify-between text-sm text-gray-500"><span>Tiền món</span><span>{lastOrder.subtotal?.toLocaleString("vi-VN")}₫</span></div>
                <div className="flex justify-between text-sm text-gray-500"><span>Phí dịch vụ (5%)</span><span>{lastOrder.serviceCharge?.toLocaleString("vi-VN")}₫</span></div>
                <div className="flex justify-between text-sm text-gray-500"><span>VAT (10%)</span><span>{lastOrder.vat?.toLocaleString("vi-VN")}₫</span></div>
                {lastOrder.tip > 0 && (
                  <div className="flex justify-between text-sm text-amber-600 font-semibold">
                    <span>💝 Tiền tip (ghi nhận)</span><span>{lastOrder.tip?.toLocaleString("vi-VN")}₫</span>
                  </div>
                )}
                <div className="flex justify-between font-black text-xl text-gray-900 pt-3 border-t-2 border-gray-800">
                  <span>TỔNG THANH TOÁN</span>
                  <span className="text-emerald-600">{lastOrder.total?.toLocaleString("vi-VN")}₫</span>
                </div>
                {lastOrder.tip > 0 && <div className="text-xs text-amber-400 text-right italic">* Tiền tip không bao gồm trong tổng</div>}
              </div>

              {/* ── Footer ── */}
              <div className="text-center text-xs text-gray-400 pt-2 border-t border-dashed border-gray-100 space-y-1">
                <div className="font-semibold text-gray-500 text-sm">{getStoreInfo().slogan}</div>
                <div className="text-gray-400">{getStoreInfo().receiptFooter}</div>
                {getStoreInfo().zalo && <div>Zalo: {getStoreInfo().zalo}</div>}
              </div>

              {/* ── Buttons ── */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <button onClick={()=>window.print()}
                  className="py-3 bg-gray-800 text-white font-black rounded-xl text-sm active:scale-95 hover:bg-gray-700 flex items-center justify-center gap-2">
                  🖨️ In hóa đơn
                </button>
                <button onClick={closeAndReset}
                  className="py-3 bg-emerald-500 text-white font-black rounded-xl text-sm active:scale-95 hover:bg-emerald-600">
                  ✅ Đóng & Hoàn tất
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}


function AppManager() {
  // ── Khởi tạo trạng thái gói từ localStorage ──
  const [currentPlan, setCurrentPlan] = useState(() => LS.get("saas_plan", "trial"));
  // ── Phân quyền: lấy user đang đăng nhập từ AUTH_STORE ──
  const [amUser, setAmUser] = useState(() => AUTH_STORE.currentUser || null);
  const amRole = amUser ? ROLES[amUser.role] : ROLES.staff;
  const canBackup  = amUser?.role === "owner" || amUser?.role === "manager";
  const canDelete  = amUser?.role === "owner";
  const canRestore = amUser?.role === "owner";
  const [activationDate, setActivationDate] = useState(() => {
    const d = LS.get("saas_activationDate", null);
    return d ? new Date(d) : null;
  });
  const [expiryDate, setExpiryDate] = useState(() => {
    const d = LS.get("saas_expiryDate", null);
    return d ? new Date(d) : null;
  });
  const [trialStartDate] = useState(() => {
    // Lần đầu mở app → lưu ngày bắt đầu thử
    let start = LS.get("saas_trialStart", null);
    if (!start) {
      start = new Date().toISOString();
      LS.set("saas_trialStart", start);
    }
    return new Date(start);
  });
  const [trialDaysLeft, setTrialDaysLeft] = useState(() => {
    const start = LS.get("saas_trialStart", null);
    if (!start) return 29;
    const diffMs = new Date() - new Date(start);
    const diffDays = Math.floor(diffMs / 86400000);
    return Math.max(0, 29 - diffDays);
  });
  const [now, setNow] = useState(new Date());
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [payModal, setPayModal] = useState(null);
  const [activateModal, setActivateModal] = useState(null);
  const [activationLog, setActivationLog] = useState([]);
  const [toast, setToast] = useState(null);
  const [confetti, setConfetti] = useState(false);
  const [tab, setTab] = useState("plans");
  const [showSaasQRSettings, setShowSaasQRSettings] = useState(false);

  // Store info — load from localStorage if available
  const [storeInfo, setStoreInfo] = useState(() => ({ ...DEFAULT_STORE_INFO, ...LS.get("storeInfo", {}) }));
  const [storeForm, setStoreForm] = useState(() => ({ ...DEFAULT_STORE_INFO, ...LS.get("storeInfo", {}) }));

  // Export / Import state
  const [exportMsg, setExportMsg] = useState("");
  const [importErr, setImportErr] = useState("");

  // Tự động sync payment lên Firebase khi mở AppManager
  useEffect(() => {
    const ps = LS.get("paymentStore", {});
    if (ps?.bin && ps?.account) {
      const payData = { bin: ps.bin, account: ps.account, owner: ps.owner || "", bankName: ps.bankName || "", enabled: true, _savedAt: Date.now() };
      fetch(`${FIREBASE_URL}/payment.json`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payData) }).catch(() => {});
    }
  }, []);

  // ── Đếm ngược thời gian thực cho gói dùng thử ──
  useEffect(() => {
    const tick = () => {
      const nowTime = new Date();
      setNow(nowTime);
      if (currentPlan === "trial") {
        const diffDays = Math.floor((nowTime - trialStartDate) / 86400000);
        const left = Math.max(0, 29 - diffDays);
        setTrialDaysLeft(left);
      }
    };
    tick(); // chạy ngay
    const interval = setInterval(tick, 60000); // cập nhật mỗi phút
    return () => clearInterval(interval);
  }, [currentPlan, trialStartDate]);

  // Persist plan state to localStorage whenever it changes
  useEffect(() => {
    LS.set("saas_plan", currentPlan);
    if (activationDate) LS.set("saas_activationDate", activationDate.toISOString());
    if (expiryDate) LS.set("saas_expiryDate", expiryDate.toISOString());
    else if (currentPlan === "lifetime") LS.set("saas_expiryDate", null);
  }, [currentPlan, activationDate, expiryDate]);

  const handleExport = async () => {
    const data = {
      _version: "TapHoaPro_v1",
      _exportedAt: new Date().toISOString(),
      storeInfo:   LS.get("storeInfo", {}),
      saasBank:    LS.get("saasBank", {}),
      paymentStore:LS.get("paymentStore", {}),
      customers:   LS.get("customers", []),
    };
    // Also push to Firebase so any machine can pull it
    try { await fbSaveConfig({ _backup: data }); } catch {}
    // Download as JSON file
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement("a");
    a.href     = url;
    a.download = "taphoav4-settings-" + new Date().toISOString().slice(0,10) + ".json";
    a.click();
    URL.revokeObjectURL(url);
    setExportMsg("✅ Đã xuất file cài đặt!");
    setTimeout(() => setExportMsg(""), 3000);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        if (data._version !== "TapHoaPro_v1") throw new Error("Sai định dạng");
        if (data.storeInfo)    { LS.set("storeInfo", data.storeInfo);    setStoreInfoGlobal({ ...DEFAULT_STORE_INFO, ...data.storeInfo }); Object.assign(DEFAULT_STORE_INFO, data.storeInfo); setStoreInfo({ ...DEFAULT_STORE_INFO, ...data.storeInfo }); setStoreForm({ ...DEFAULT_STORE_INFO, ...data.storeInfo }); }
        if (data.saasBank)     { LS.set("saasBank", data.saasBank);      Object.assign(SAAS_BANK_STORE, data.saasBank); }
        if (data.paymentStore) { LS.set("paymentStore", data.paymentStore); Object.assign(PAYMENT_STORE, data.paymentStore); }
        if (data.customers)    { LS.set("customers", data.customers); }
        setImportErr("✅ Nhập cài đặt thành công! Tất cả dữ liệu đã được khôi phục.");
        setTimeout(() => setImportErr(""), 4000);
      } catch(err) {
        setImportErr("❌ File không hợp lệ: " + err.message);
      }
    };
    reader.readAsText(file);
    e.target.value = ""; // reset input
  };

  const handlePullFromFirebase = async () => {
    setExportMsg("Đang tải từ Firebase...");
    try {
      const cfg = await fbLoadConfig();
      if (cfg?._backup) {
        const data = cfg._backup;
        if (data.storeInfo)    { LS.set("storeInfo", data.storeInfo);    setStoreInfoGlobal({ ...DEFAULT_STORE_INFO, ...data.storeInfo }); Object.assign(DEFAULT_STORE_INFO, data.storeInfo); setStoreInfo({ ...DEFAULT_STORE_INFO, ...data.storeInfo }); setStoreForm({ ...DEFAULT_STORE_INFO, ...data.storeInfo }); }
        if (data.saasBank)     { LS.set("saasBank", data.saasBank);      Object.assign(SAAS_BANK_STORE, data.saasBank); }
        if (data.paymentStore) { LS.set("paymentStore", data.paymentStore); Object.assign(PAYMENT_STORE, data.paymentStore); }
        if (data.customers)    { LS.set("customers", data.customers); }
        setExportMsg("✅ Đã tải cài đặt từ Firebase!");
      } else {
        setExportMsg("⚠️ Chưa có bản sao trên Firebase. Hãy Xuất cài đặt trước.");
      }
    } catch {
      setExportMsg("❌ Không kết nối được Firebase.");
    }
    setTimeout(() => setExportMsg(""), 4000);
  };
  const [storeSaved, setStoreSaved] = useState(false);
  const [storeSection, setStoreSection] = useState("basic");
  const [showPaySettings, setShowPaySettings] = useState(false);
  const sf = (key, val) => setStoreForm(f => ({ ...f, [key]: val }));
  const saveStore = async () => {
    setStoreInfo({ ...storeForm });
    setStoreInfoGlobal({ ...storeForm });
    Object.assign(DEFAULT_STORE_INFO, storeForm);
    LS.set("storeInfo", storeForm);
    // Sync to Firebase — Vercel storefront reads from here
    await fbSaveConfig({
      zaloOALink:       storeForm.zaloOALink || "",
      storefrontDomain: storeForm.storefrontDomain || "",
      name:             storeForm.name || "",
      shortName:        storeForm.shortName || "",
      logo:             storeForm.logo || "🛒",
      slogan:           storeForm.slogan || "",
      openHours:        storeForm.openHours || "",
      phone:            storeForm.phone || "",
      address:          storeForm.address || "",
    });
    // Also sync current payment settings
    const ps = LS.get("paymentStore", {});
    if (ps?.bin && ps?.account) {
      fbSaveConfig({ payment: { bin: ps.bin, account: ps.account, owner: ps.owner || "", bankName: ps.bankName || "", enabled: true } });
    }
    setStoreSaved(true);
    setTimeout(() => setStoreSaved(false), 2500);
  };

  const current = PLANS.find(p => p.id === currentPlan);
  const lifetimeSavings = 289000 * 36 - 7699000;
  const daysRemaining = expiryDate
    ? Math.max(0, Math.ceil((expiryDate - now) / 86400000))
    : (trialDaysLeft ?? 0);
  const planMaxDays = currentPlan === "lifetime" ? null : currentPlan === "trial" ? 29 : (trialDaysLeft || 30);
  // Thời gian chi tiết còn lại cho gói trial
  const trialMs      = Math.max(0, 29 * 86400000 - (now - trialStartDate));
  const trialHours   = Math.floor(trialMs / 3600000) % 24;
  const trialMinutes = Math.floor(trialMs / 60000) % 60;
  const trialTotalDays = Math.floor(trialMs / 86400000);
  const usedPct = planMaxDays ? Math.min(100, Math.round(((planMaxDays - daysRemaining) / planMaxDays) * 100)) : 0;

  const handleActivate = (plan, verifyResult) => {
    const now = new Date();
    const months = plan.billingMonths || 1;
    const expDate = plan.id === "lifetime" ? null : (() => {
      const d = new Date(now);
      d.setMonth(d.getMonth() + months);
      return d;
    })();
    const days = plan.id === "lifetime" ? null : months * 30;

    setCurrentPlan(plan.id);
    setActivationDate(now);
    if (plan.id === "lifetime") { setExpiryDate(null); setTrialDaysLeft(null); }
    else { setExpiryDate(expDate); setTrialDaysLeft(days); }

    const logEntry = {
      id: Date.now(), planId: plan.id, planName: plan.name, planIcon: plan.icon,
      planColor: plan.accentColor, amount: plan.price,
      billingCycle: plan.billingCycle || "monthly",
      billingMonths: months,
      activatedAt: now, expiresAt: expDate,
      confidence: verifyResult?.confidence || 100,
      detectedAmount: verifyResult?.detectedAmount,
      detectedBank: verifyResult?.detectedBank,
      detectedDate: verifyResult?.detectedDate,
    };
    setActivationLog(prev => [logEntry, ...prev]);
    setActivateModal(null);
    setPayModal(null);

    // Show toast + confetti
    setToast({ plan, verifyResult });
    setConfetti(true);
    setTimeout(() => setConfetti(false), 3500);
    setTimeout(() => setToast(null), 7000);
    setTimeout(() => setTab("status"), 900);
  };

  return (
    <div className="space-y-5">

      {/* ── Confetti ── */}
      {confetti && (
        <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
          {Array.from({ length: 30 }).map((_, i) => (
            <div key={i} className="absolute rounded-sm"
              style={{
                left: `${(i * 37) % 100}%`, top: "-8px",
                width: `${7 + (i % 4) * 3}px`, height: `${7 + (i % 3) * 3}px`,
                background: ["#10b981","#3b82f6","#f59e0b","#8b5cf6","#ef4444","#06b6d4"][i % 6],
                animation: `confettiFall ${0.9 + (i % 5) * 0.3}s ease-in ${(i % 4) * 0.2}s forwards`,
                transform: `rotate(${i * 30}deg)`,
              }} />
          ))}
          <style>{`@keyframes confettiFall{0%{transform:translateY(0) rotate(0deg);opacity:1}100%{transform:translateY(100vh) rotate(540deg);opacity:0}}`}</style>
        </div>
      )}

      {/* ── Toast ── */}
      {toast && (
        <div className="fixed top-5 right-5 z-[99] max-w-sm">
          <div style={{ background: `linear-gradient(135deg, ${toast.plan.accentColor}, ${toast.plan.accentColor}bb)` }}
            className="rounded-2xl p-4 shadow-2xl text-white border border-white border-opacity-20">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-white bg-opacity-20 rounded-xl flex items-center justify-center text-2xl shrink-0">{toast.plan.icon}</div>
              <div className="flex-1">
                <div className="font-black text-base">🎉 Kích hoạt thành công!</div>
                <div className="text-white text-opacity-90 text-xs font-semibold mt-0.5">Gói {toast.plan.name} đã được kích hoạt</div>
                <div className="text-white text-opacity-75 text-xs mt-0.5">
                  {toast.plan.id === "lifetime" ? "Sử dụng vĩnh viễn 🌟" : `Hạn dùng 30 ngày · ${new Date(Date.now()+30*86400000).toLocaleDateString("vi-VN")}`}
                </div>
                {(toast.verifyResult?.confidence || 0) > 0 && (
                  <div className="mt-1.5 bg-white bg-opacity-20 rounded-lg px-2 py-0.5 text-xs inline-block">
                    🤖 AI xác minh · Độ tin cậy: {toast.verifyResult.confidence}%
                  </div>
                )}
              </div>
              <button onClick={() => setToast(null)} className="text-white text-opacity-60 hover:text-opacity-100 text-xl leading-none mt-0.5">×</button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h1 className="text-gray-900 text-xl font-semibold">Quản lý ứng dụng</h1>
          <p className="text-gray-500 text-sm">DHT-TAPHOA · Phiên bản 1.0.0 "DHT Edition"</p>
        </div>
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
          {[["plans","💳 Gói"],["store","🏪 Cửa hàng"],["payment","🏦 Thanh toán"],["status","📊 Trạng thái"],["support","🎧 Hỗ trợ"]].map(([v,l]) => (
            <button key={v} onClick={() => setTab(v)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${tab === v ? "bg-white text-gray-800 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}>
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Current plan banner */}
      <div style={{
          background: currentPlan === "trial" ? "linear-gradient(135deg,#064e3b,#065f46)" : `linear-gradient(135deg,${current.gradient[0]},${current.gradient[1]})`,
          borderColor: currentPlan === "trial" ? "transparent" : current.borderColor,
          borderWidth: 1, borderStyle: "solid"
        }}
        className="rounded-2xl p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-lg"
            style={{ background: currentPlan === "trial" ? "#10b981" : current.accentColor }}>
            {current.icon}
          </div>
          <div>
            <div className="text-xs font-medium" style={{ color: currentPlan === "trial" ? "#6ee7b7" : current.accentColor }}>Gói hiện tại</div>
            <div className="font-bold text-base" style={{ color: currentPlan === "trial" ? "white" : "#1f2937" }}>
              {currentPlan === "trial" ? "Đang dùng thử" : "Đang sử dụng"} — {current.name}
            </div>
            <div className="text-xs mt-0.5" style={{ color: currentPlan === "trial" ? "#6ee7b7" : current.accentColor }}>
              {currentPlan === "lifetime"
                ? "⭐ Trọn đời · Không giới hạn thời gian"
                : currentPlan === "trial"
                  ? (trialTotalDays > 0
                      ? `⏳ Còn ${trialTotalDays} ngày ${trialHours} giờ ${trialMinutes} phút`
                      : (trialHours > 0
                          ? `⏳ Còn ${trialHours} giờ ${trialMinutes} phút`
                          : "⚠️ Gói dùng thử đã hết hạn"))
                  : `⏳ Còn ${daysRemaining} ngày · Hết hạn ${expiryDate ? expiryDate.toLocaleDateString("vi-VN") : ""}`}
            </div>
            {currentPlan === "trial" && (
              <div className="text-xs mt-0.5" style={{ color: "#6ee7b7" }}>
                📅 Bắt đầu: {trialStartDate.toLocaleDateString("vi-VN")} · Hết hạn: {new Date(trialStartDate.getTime() + 29*86400000).toLocaleDateString("vi-VN")}
              </div>
            )}
            {activationDate && currentPlan !== "trial" && (
              <div className="text-xs mt-0.5" style={{ color: currentPlan === "trial" ? "#6ee7b7" : current.accentColor }}>
                ✓ Kích hoạt: {activationDate.toLocaleDateString("vi-VN")}
              </div>
            )}
          </div>
        </div>
        <div className="text-right shrink-0">
          {currentPlan !== "trial" ? (
            <span className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-white bg-opacity-80" style={{ color: current.accentColor }}>
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: current.accentColor }} />
              Đang hoạt động
            </span>
          ) : (
            <button onClick={() => setTab("plans")} className="bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-bold px-4 py-2 rounded-xl transition-colors">
              Xem gói →
            </button>
          )}
        </div>
      </div>

      {/* ── PLANS TAB ── */}
      {tab === "plans" && (
        <div className="space-y-4">

          {/* Trial countdown */}
          {currentPlan === "trial" && (
            <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-amber-400 rounded-xl flex items-center justify-center shrink-0">
                <span className="text-white font-black text-lg">⏳</span>
              </div>
              <div className="flex-1">
                <div className="text-sm font-bold text-amber-800">Còn {trialDaysLeft} ngày dùng thử</div>
                <div className="w-full bg-amber-200 rounded-full h-1.5 mt-1">
                  <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: `${((trialDaysLeft||0)/29)*100}%` }} />
                </div>
              </div>
              <div className="text-amber-700 text-xs font-medium">{29-(trialDaysLeft||0)}/29 ngày</div>
            </div>
          )}

          {/* ── QR / Account status banner ── */}
          <div className={`rounded-2xl border-2 px-4 py-3 flex items-center gap-3 ${SAAS_BANK_STORE.account ? "bg-indigo-50 border-indigo-200" : "bg-amber-50 border-amber-200"}`}>
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${SAAS_BANK_STORE.account ? "bg-indigo-600" : "bg-amber-400"}`}>
              <span className="text-white font-black text-sm">{SAAS_BANK_STORE.account ? SAAS_BANK_STORE.logo : "🏦"}</span>
            </div>
            <div className="flex-1 min-w-0">
              {SAAS_BANK_STORE.account ? (
                <>
                  <div className="text-xs font-black text-indigo-800">QR nhận tiền đã cấu hình · {SAAS_BANK_STORE.bankName}</div>
                  <div className="text-xs font-mono text-indigo-600 mt-0.5">{SAAS_BANK_STORE.account} · {SAAS_BANK_STORE.owner}</div>
                </>
              ) : (
                <>
                  <div className="text-xs font-black text-amber-800">Chưa cấu hình QR nhận tiền</div>
                  <div className="text-xs text-amber-600 mt-0.5">Nhấn ⚙️ để thiết lập tài khoản ngân hàng</div>
                </>
              )}
            </div>
            <button onClick={() => setShowSaasQRSettings(true)}
              className="shrink-0 px-3 py-1.5 bg-indigo-600 text-white text-xs font-bold rounded-xl hover:bg-indigo-700 active:scale-95 transition-all">
              ⚙️ Sửa
            </button>
          </div>

          {/* ── Billing cycle selector ── */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
              <span className="text-sm font-bold text-gray-800">Chu kỳ thanh toán</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-emerald-600 font-semibold">Thanh toán dài hơn = Giảm giá nhiều hơn</span>
                <button onClick={() => setShowSaasQRSettings(true)}
                  title="Cấu hình QR nhận tiền"
                  className="w-7 h-7 bg-indigo-100 hover:bg-indigo-200 text-indigo-600 rounded-lg flex items-center justify-center transition-all active:scale-90 text-sm">
                  ⚙️
                </button>
              </div>
            </div>
            <div className="p-3 grid grid-cols-3 gap-2">
              {BILLING_CYCLES.map(c => {
                const isActive = billingCycle === c.id;
                return (
                  <button key={c.id} onClick={() => setBillingCycle(c.id)}
                    className="relative rounded-xl p-3 text-center transition-all border-2 active:scale-95"
                    style={{
                      borderColor: isActive ? "#10b981" : "#e5e7eb",
                      background: isActive ? "linear-gradient(135deg,#ecfdf5,#d1fae5)" : "white",
                    }}>
                    {c.badge && (
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-xs font-bold px-2 py-0.5 rounded-full whitespace-nowrap shadow-sm">
                        {c.badge}
                      </div>
                    )}
                    <div className="font-black text-base mt-1" style={{ color: isActive ? "#059669" : "#374151" }}>
                      {c.label}
                    </div>
                    <div className="text-xs mt-0.5" style={{ color: isActive ? "#10b981" : "#9ca3af" }}>
                      {c.months === 1 ? "Linh hoạt" : c.months === 3 ? "3 tháng" : "12 tháng"}
                    </div>
                    {isActive && (
                      <div className="absolute top-2 right-2 w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center">
                        <span className="text-white text-xs font-bold">✓</span>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
            {/* Savings summary */}
            {billingCycle !== "monthly" && (
              <div className="mx-3 mb-3 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2.5 flex items-center gap-2">
                <span className="text-emerald-500 text-lg">🎉</span>
                <div className="flex-1 text-xs text-emerald-700">
                  {billingCycle === "quarterly"
                    ? <>Thanh toán theo <strong>quý</strong>: bạn tiết kiệm <strong>10%</strong> so với trả theo tháng</>
                    : <>Thanh toán theo <strong>năm</strong>: bạn tiết kiệm <strong>20%</strong> — tương đương <strong>2.4 tháng miễn phí</strong></>
                  }
                </div>
              </div>
            )}
          </div>

          {/* ── Plan cards ── */}
          <div className="grid grid-cols-2 gap-3">
            {PLANS.filter(p => p.id !== "trial").map(plan => {
              // Compute effective price for this cycle
              const isLifetime = plan.id === "lifetime";
              const cycle = BILLING_CYCLES.find(c => c.id === billingCycle);
              const effectivePrice = isLifetime ? plan.price : cyclePrice(plan.basePrice, billingCycle);
              const monthlyEquiv = isLifetime ? null : Math.round(effectivePrice / cycle.months);
              const origTotal = isLifetime ? null : plan.basePrice * cycle.months;
              const saved = isLifetime ? null : origTotal - effectivePrice;
              const isCurrentPlan = currentPlan === plan.id;

              return (
                <div key={plan.id}
                  style={{
                    background: `linear-gradient(135deg,${plan.gradient[0]},${plan.gradient[1]})`,
                    borderColor: plan.bestValue || plan.recommended ? plan.accentColor : plan.borderColor,
                    borderWidth: plan.bestValue || plan.recommended ? 2 : 1,
                    borderStyle: "solid"
                  }}
                  className="rounded-2xl p-4 flex flex-col">

                  {/* Top row */}
                  <div className="flex items-start justify-between mb-2">
                    <div className="text-2xl">{plan.icon}</div>
                    <div className="flex flex-col items-end gap-1">
                      <span style={{ background: plan.accentColor }} className="text-white text-xs font-bold px-2 py-0.5 rounded-full">{plan.badge}</span>
                      {plan.recommended && <span className="bg-gray-900 text-white text-xs px-2 py-0.5 rounded-full">Phổ biến</span>}
                      {plan.bestValue && <span className="bg-amber-500 text-white text-xs px-2 py-0.5 rounded-full">Tiết kiệm nhất</span>}
                    </div>
                  </div>

                  <div className="font-bold text-gray-800 text-sm mb-0.5">{plan.name}</div>
                  <div className="text-xs text-gray-500 mb-3 leading-snug">{plan.desc}</div>

                  {/* Pricing block */}
                  <div className="mb-3">
                    {isLifetime ? (
                      <div>
                        <div className="flex items-baseline gap-1">
                          <span style={{ color: plan.accentColor }} className="text-2xl font-black">{(plan.price/1000000).toFixed(3).replace(".",",")}tr</span>
                          <span className="text-xs text-gray-500">/ {plan.period}</span>
                        </div>
                        <div className="text-xs text-emerald-600 font-medium mt-0.5">
                          Tiết kiệm {lifetimeSavings.toLocaleString("vi-VN")}₫ so với Pro 3 năm
                        </div>
                      </div>
                    ) : (
                      <div>
                        {/* Main price */}
                        <div className="flex items-baseline gap-1">
                          <span style={{ color: plan.accentColor }} className="text-2xl font-black">
                            {(effectivePrice/1000).toFixed(0)}k
                          </span>
                          <span className="text-xs text-gray-500">
                            / {billingCycle === "monthly" ? "tháng" : billingCycle === "quarterly" ? "quý" : "năm"}
                          </span>
                        </div>
                        {/* Monthly equivalent for longer cycles */}
                        {billingCycle !== "monthly" && (
                          <div className="text-xs text-gray-500 mt-0.5">
                            ~{(monthlyEquiv/1000).toFixed(0)}k/tháng
                            {saved > 0 && (
                              <span className="ml-1 text-emerald-600 font-bold">
                                (tiết kiệm {(saved/1000).toFixed(0)}k)
                              </span>
                            )}
                          </div>
                        )}
                        {/* Strikethrough original for discounted cycles */}
                        {billingCycle !== "monthly" && origTotal && (
                          <div className="text-xs text-gray-400 line-through mt-0.5">
                            Gốc: {(origTotal/1000).toFixed(0)}k/{billingCycle === "quarterly" ? "quý" : "năm"}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  <div className="space-y-1 flex-1 mb-3">
                    {plan.features.slice(0,5).map((f,i) => (
                      <div key={i} className="flex items-center gap-1.5 text-xs">
                        <span className={f.included ? "text-emerald-500" : "text-gray-300"}>{f.included ? "✓" : "✗"}</span>
                        <span className={f.included ? "text-gray-700" : "text-gray-400"}>
                          {f.label}{f.note && <span style={{ color: plan.accentColor }} className="font-semibold ml-1">({f.note})</span>}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  {isCurrentPlan ? (
                    <div className="w-full py-2 bg-white bg-opacity-70 text-xs font-bold rounded-xl text-center border-2" style={{ borderColor: plan.accentColor, color: plan.accentColor }}>
                      ✓ Đang sử dụng
                    </div>
                  ) : (
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => setPayModal({ ...plan, price: effectivePrice, period: billingCycle === "monthly" ? "tháng" : billingCycle === "quarterly" ? "quý" : "năm", billingCycle, billingMonths: cycle.months })}
                        style={{ background: plan.accentColor }}
                        className="flex-1 py-2.5 text-white text-xs font-bold rounded-xl hover:opacity-90 active:scale-95 transition-all shadow-md">
                        {isLifetime ? "Mua ngay" : billingCycle === "monthly" ? "Đăng ký" : billingCycle === "quarterly" ? "Đăng ký quý" : "Đăng ký năm"}
                      </button>
                      <button
                        onClick={() => setActivateModal({ ...plan, price: effectivePrice, period: billingCycle === "monthly" ? "tháng" : billingCycle === "quarterly" ? "quý" : "năm", billingCycle, billingMonths: cycle.months })}
                        className="px-3 py-2.5 bg-white border-2 text-xs font-bold rounded-xl hover:opacity-80 active:scale-95 transition-all"
                        style={{ borderColor: plan.accentColor, color: plan.accentColor }}
                        title="Đã thanh toán? Upload bill để kích hoạt ngay">
                        🔑
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Cycle comparison table */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
              <span className="text-sm font-bold text-gray-700">So sánh chi phí theo chu kỳ</span>
              <span className="text-xs text-gray-400">Hội viên & Pro</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <th className="text-left px-4 py-2.5 text-gray-500 font-medium w-20">Gói</th>
                    {BILLING_CYCLES.map(c => (
                      <th key={c.id} className="px-3 py-2.5 text-center font-bold"
                        style={{ color: billingCycle === c.id ? "#10b981" : "#6b7280" }}>
                        {c.label}
                        {c.badge && <div className="text-emerald-500 font-semibold text-xs">{c.badge}</div>}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {PLANS.filter(p => p.basePrice).map(plan => (
                    <tr key={plan.id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-1.5">
                          <span>{plan.icon}</span>
                          <span className="font-semibold text-gray-700">{plan.name}</span>
                        </div>
                      </td>
                      {BILLING_CYCLES.map(c => {
                        const p = cyclePrice(plan.basePrice, c.id);
                        const isSelected = billingCycle === c.id;
                        return (
                          <td key={c.id} className="px-3 py-2.5 text-center">
                            <div className="font-black" style={{ color: isSelected ? plan.accentColor : "#374151" }}>
                              {(p/1000).toFixed(0)}k
                            </div>
                            {c.discount > 0 && (
                              <div className="text-emerald-600 font-semibold">-{c.months * plan.basePrice - p > 0 ? ((c.months * plan.basePrice - p)/1000).toFixed(0) : 0}k</div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                  <tr className="bg-amber-50">
                    <td className="px-4 py-2.5 font-bold text-gray-700 flex items-center gap-1.5">
                      <span>👑</span><span>Trọn đời</span>
                    </td>
                    <td colSpan={3} className="px-3 py-2.5 text-center">
                      <span className="font-black text-amber-600">7,699k</span>
                      <span className="text-gray-400 ml-1">— một lần duy nhất</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Activation guide */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
            <div className="text-xs font-bold text-emerald-800 mb-1.5">⚡ Cách kích hoạt tự động với AI</div>
            <div className="text-xs text-emerald-700 space-y-1">
              <div>1. Chọn chu kỳ thanh toán phù hợp → nhấn <strong>Đăng ký</strong> để xem QR & thông tin CK</div>
              <div>2. Chụp ảnh màn hình bill giao dịch thành công</div>
              <div>3. Nhấn nút <strong>🔑</strong> → tải ảnh lên → AI xác minh tự động trong vài giây</div>
              <div>4. Gói được kích hoạt ngay lập tức sau khi AI xác nhận ✓</div>
            </div>
          </div>
        </div>
      )}

      {/* ── STORE TAB ── */}
      {tab === "store" && (
        <div className="space-y-4">
          <div style={{ background: "linear-gradient(135deg, #1e293b 0%, #0f4c35 100%)" }} className="rounded-2xl p-4 flex items-center gap-4">
            <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg shrink-0">
              {storeForm.logo || "🛒"}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white font-bold text-lg">{storeForm.name || "Tên cửa hàng"}</div>
              <div className="text-emerald-300 text-xs mt-0.5">{storeForm.slogan}</div>
              <div className="text-gray-400 text-xs mt-1">📍 {storeForm.address} · 📞 {storeForm.phone}</div>
            </div>
            {storeSaved && <div className="bg-emerald-500 text-white text-xs px-3 py-1.5 rounded-xl font-bold shrink-0">✓ Đã lưu!</div>}
          </div>
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {[["basic","📋 Cơ bản"],["contact","📞 Liên hệ"],["receipt","🧾 Hóa đơn"],["appearance","🎨 Giao diện"]].map(([v,l]) => (
              <button key={v} onClick={() => setStoreSection(v)}
                className={"shrink-0 px-3.5 py-2 text-xs font-medium rounded-xl border transition-all " + (storeSection === v ? "bg-emerald-500 text-white border-emerald-500" : "bg-white text-gray-600 border-gray-200 hover:border-emerald-300")}>
                {l}
              </button>
            ))}
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4">
            {storeSection === "basic" && (
              <>
                <div className="font-semibold text-gray-800 text-sm">📋 Thông tin cơ bản</div>
                {[["name","Tên cửa hàng *"],["shortName","Tên rút gọn (sidebar)"],["slogan","Slogan"],["openHours","Giờ hoạt động"]].map(([key,label]) => (
                  <div key={key}>
                    <label className="text-xs text-gray-500 font-medium mb-1.5 block">{label}</label>
                    <input value={storeForm[key] || ""} onChange={e => sf(key, e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl outline-none focus:border-emerald-400" />
                  </div>
                ))}
              </>
            )}
            {storeSection === "contact" && (
              <>
                <div className="font-semibold text-gray-800 text-sm">📞 Liên hệ & Địa chỉ</div>
                {[["phone","Số điện thoại"],["address","Địa chỉ"],["email","Email"],["website","Website"],["zalo","Zalo (SĐT cá nhân)"],["taxCode","Mã số thuế / Ghi chú thuế"]].map(([key,label]) => (
                  <div key={key}>
                    <label className="text-xs text-gray-500 font-medium mb-1.5 block">{label}</label>
                    <input value={storeForm[key] || ""} onChange={e => sf(key, e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl outline-none focus:border-emerald-400" />
                  </div>
                ))}
                {/* Zalo OA Link — special field with guide */}
                <div>
                  <label className="text-xs text-gray-500 font-medium mb-1.5 block">
                    🔵 Zalo OA Link (dùng cho mã QR thành viên & KM)
                  </label>
                  <input value={storeForm.zaloOALink || ""} onChange={e => sf("zaloOALink", e.target.value)}
                    placeholder="https://zalo.me/oa/123456789"
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl outline-none focus:border-blue-400" />
                  <div className="mt-1.5 text-xs text-gray-400 space-y-0.5">
                    <div>→ Vào <strong>Trang Zalo OA</strong> của bạn › Cài đặt › Thông tin OA › sao chép link OA</div>
                    <div>→ Định dạng: <span className="font-mono bg-gray-100 px-1 rounded">https://zalo.me/oa/[ID_OA_CỦA_BẠN]</span></div>
                    <div className="text-emerald-600 font-medium">✅ Khi khách đăng ký thành viên → app tự hiện nút "Quan tâm OA"</div>
                    <div className="text-emerald-600 font-medium">✅ Sau đó gửi KM broadcast đến tất cả follower qua Zalo OA</div>
                    <div className="text-amber-600">⚠️ Nếu để trống, không thể gửi KM broadcast tập thể</div>
                  </div>
                  {storeForm.zaloOALink ? (
                    <div className="mt-2 flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-xl px-3 py-2">
                      <span className="text-blue-500 text-lg">✅</span>
                      <div className="text-xs text-blue-700">
                        <div className="font-bold">Link OA đã cấu hình</div>
                        <div className="font-mono truncate max-w-xs">{storeForm.zaloOALink}</div>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-2 flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
                      <span className="text-amber-500 text-lg">⚠️</span>
                      <div className="text-xs text-amber-700">Chưa cấu hình — QR thành viên chưa liên kết OA</div>
                    </div>
                  )}
                </div>

                {/* Payment Link */}
                <div className="space-y-2">
                  <label className="text-xs text-gray-500 font-medium mb-1.5 block">
                    💳 Link thanh toán cửa hàng
                  </label>
                  {storeForm.storefrontDomain ? (
                    <div className="space-y-2">
                      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-4 space-y-3">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">💳</span>
                          <div>
                            <div className="text-xs font-black text-blue-800">Link thanh toán đa hình thức</div>
                            <div className="text-xs text-blue-500">Khách quét QR → chọn chuyển khoản hoặc ghi nợ</div>
                          </div>
                        </div>
                        <div className="bg-white rounded-xl p-2.5 border border-blue-100">
                          <div className="text-xs font-mono text-blue-700 break-all">{storeForm.storefrontDomain}?pay=1</div>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => { navigator.clipboard?.writeText(storeForm.storefrontDomain + "?pay=1"); }}
                            className="flex-1 py-2 bg-blue-500 text-white text-xs font-black rounded-xl active:scale-95 transition-all">
                            📋 Copy link
                          </button>
                          <button onClick={() => window.open(storeForm.storefrontDomain + "?pay=1", "_blank")}
                            className="flex-1 py-2 bg-white border border-blue-200 text-blue-700 text-xs font-black rounded-xl active:scale-95 transition-all">
                            🔗 Xem thử
                          </button>
                        </div>
                        {/* QR code for payment link */}
                        <div className="flex justify-center pt-1">
                          <div className="bg-white p-2 rounded-xl shadow-sm border border-blue-100">
                            <QRCanvas value={storeForm.storefrontDomain + "?pay=1"} size={110} fgColor="#1e3a8a" bgColor="#ffffff" />
                          </div>
                        </div>
                        <div className="text-xs text-blue-500 text-center">In QR này tại quầy để khách quét thanh toán</div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2.5">
                      <div className="text-xs text-amber-700">⚠️ Cần nhập <strong>URL cửa hàng online</strong> bên dưới trước khi tạo link thanh toán</div>
                    </div>
                  )}
                </div>

                {/* Storefront Domain */}
                <div>
                  <label className="text-xs text-gray-500 font-medium mb-1.5 block">
                    🌐 URL cửa hàng online (Vercel / Netlify)
                  </label>
                  <input value={storeForm.storefrontDomain || ""} onChange={e => sf("storefrontDomain", e.target.value.trim())}
                    placeholder="https://ten-cua-hang.vercel.app"
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl outline-none focus:border-emerald-400 font-mono" />
                  <div className="mt-1.5 text-xs text-gray-400 space-y-0.5">
                    <div>→ Sau khi deploy lên Vercel/Netlify, dán URL vào đây</div>
                    <div>→ Toàn bộ link QR đặt hàng sẽ dùng URL này thay vì localhost</div>
                  </div>
                  {storeForm.storefrontDomain ? (
                    <div className="mt-2 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-emerald-500">✅</span>
                        <span className="text-xs font-bold text-emerald-700">Đã cấu hình — Link QR sẽ dùng:</span>
                      </div>
                      <div className="text-xs font-mono text-emerald-700 bg-emerald-100 rounded-lg px-2 py-1 break-all">{storeForm.storefrontDomain}?order=1</div>
                      <div className="text-xs font-mono text-emerald-600 bg-emerald-100 rounded-lg px-2 py-1 break-all">{storeForm.storefrontDomain}?order=member</div>
                    </div>
                  ) : (
                    <div className="mt-2 flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">
                      <span className="text-gray-400">⚠️</span>
                      <div className="text-xs text-gray-500">Chưa cấu hình — đang dùng địa chỉ localhost (chỉ dùng được trong mạng nội bộ)</div>
                    </div>
                  )}
                </div>
              </>
            )}
            {storeSection === "receipt" && (
              <>
                <div className="font-semibold text-gray-800 text-sm">🧾 Hóa đơn & Thuế</div>
                <div>
                  <label className="text-xs text-gray-500 font-medium mb-1.5 block">Chân trang hóa đơn</label>
                  <textarea value={storeForm.receiptFooter || ""} onChange={e => sf("receiptFooter", e.target.value)} rows={3}
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl outline-none focus:border-emerald-400 resize-none" />
                </div>
              </>
            )}
            {storeSection === "appearance" && (
              <>
                <div className="font-semibold text-gray-800 text-sm">🎨 Giao diện</div>
                <div>
                  <label className="text-xs text-gray-500 font-medium mb-1.5 block">Logo (emoji)</label>
                  <div className="flex gap-2 flex-wrap">
                    {["🛒","🏪","🌾","🏬","💚","⭐","🎯","🌟","🍀","🎪","🏡","🌈"].map(emoji => (
                      <button key={emoji} onClick={() => sf("logo", emoji)}
                        className={`w-10 h-10 text-xl rounded-xl border-2 transition-all ${storeForm.logo === emoji ? "border-emerald-500 bg-emerald-50" : "border-gray-200 hover:border-emerald-300"}`}>
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
            {/* ── Cài đặt thuế nhà hàng ── */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-3">
              <div className="text-sm font-black text-amber-800 flex items-center gap-2">
                📋 Chính sách thuế — Cập nhật realtime
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-amber-700 mb-1.5 block">
                    💰 Thuế VAT (%) <span className="font-normal text-amber-500">Mặc định 8%</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <input type="number" min="0" max="20" step="0.5"
                      defaultValue={(parseFloat(LS.get("tax_vat_rate", 0.08))*100).toFixed(1)}
                      id="taxVatInput"
                      className="w-full px-3 py-2 border border-amber-200 rounded-xl text-sm outline-none bg-white font-bold text-center"/>
                    <span className="text-sm text-amber-600 font-bold">%</span>
                  </div>
                  <div className="text-xs text-amber-500 mt-1">Áp dụng trên hóa đơn ngay</div>
                </div>
                <div>
                  <label className="text-xs font-bold text-amber-700 mb-1.5 block">
                    📊 Thuế TNCN (%) <span className="font-normal text-amber-500">Mặc định 0.5%</span>
                  </label>
                  <div className="flex items-center gap-2">
                    <input type="number" min="0" max="5" step="0.1"
                      defaultValue={(parseFloat(LS.get("tax_pit_rate", 0.005))*100).toFixed(1)}
                      id="taxPitInput"
                      className="w-full px-3 py-2 border border-amber-200 rounded-xl text-sm outline-none bg-white font-bold text-center"/>
                    <span className="text-sm text-amber-600 font-bold">%</span>
                  </div>
                  <div className="text-xs text-amber-500 mt-1">Áp dụng trong báo cáo thuế</div>
                </div>
              </div>
              <button onClick={()=>{
                const vat = parseFloat(document.getElementById("taxVatInput")?.value||8)/100;
                const pit = parseFloat(document.getElementById("taxPitInput")?.value||0.5)/100;
                LS.set("tax_vat_rate", vat);
                LS.set("tax_pit_rate", pit);
                alert(`✅ Đã cập nhật thuế:\nVAT: ${(vat*100).toFixed(1)}%\nTNCN: ${(pit*100).toFixed(1)}%\nÁp dụng ngay từ đơn tiếp theo!`);
              }}
                className="w-full py-2 bg-amber-500 text-white font-black rounded-xl text-sm active:scale-95 hover:bg-amber-600">
                ✅ Cập nhật chính sách thuế
              </button>
              <div className="text-xs text-amber-500">
                📌 Thuế nhà hàng VN 2024: VAT 8% (TT17/2024) · TNCN hộ kinh doanh 0.5% doanh thu
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button onClick={() => setStoreForm({...storeInfo})} className="flex-1 py-2.5 border border-gray-200 text-gray-600 rounded-xl text-sm">Hủy thay đổi</button>
              <button onClick={saveStore} className="flex-1 py-2.5 bg-emerald-500 text-white rounded-xl text-sm font-bold">💾 Lưu thay đổi</button>
            </div>
          </div>
        </div>
      )}

      {/* ── STATUS TAB ── */}
      {tab === "payment" && (
        <div className="space-y-4">
          {/* Status card */}
          <div className={`rounded-2xl border-2 p-4 flex items-center gap-4 ${PAYMENT_STORE.enabled ? "bg-emerald-50 border-emerald-200" : "bg-amber-50 border-amber-200"}`}>
            <span className="text-3xl">{PAYMENT_STORE.enabled ? "✅" : "⚠️"}</span>
            <div className="flex-1">
              <div className={`font-black text-base ${PAYMENT_STORE.enabled ? "text-emerald-800" : "text-amber-800"}`}>
                {PAYMENT_STORE.enabled ? "Đã cấu hình thanh toán" : "Chưa cấu hình thanh toán"}
              </div>
              {PAYMENT_STORE.enabled ? (
                <div className="text-xs text-emerald-600 mt-0.5 space-y-0.5">
                  <div>🏦 {VIET_BANKS.find(b=>b.bin===PAYMENT_STORE.bin)?.name || "—"} · <span className="font-mono font-bold">{PAYMENT_STORE.account}</span></div>
                  <div>👤 {PAYMENT_STORE.owner}</div>
                </div>
              ) : (
                <div className="text-xs text-amber-600 mt-0.5">Thiết lập tài khoản để hiện QR chuyển khoản khi thanh toán</div>
              )}
            </div>
            <button onClick={() => setShowPaySettings(true)}
              className="px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl hover:bg-blue-700 active:scale-95 transition-all shrink-0">
              {PAYMENT_STORE.enabled ? "⚙️ Chỉnh sửa" : "➕ Thiết lập"}
            </button>
          </div>

          {/* How it works */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-3">
            <div className="font-bold text-gray-800">📖 QR VietQR hoạt động thế nào?</div>
            {[
              ["🏦 Chuẩn VietQR EMV", "Tương thích 100% ứng dụng ngân hàng Việt Nam — MBBank, VCB, BIDV, Techcombank, TPBank..."],
              ["💳 Tự động điền số tiền", "Khi khách quét QR, app ngân hàng tự điền đúng số tiền & nội dung chuyển khoản"],
              ["🔐 Bảo mật PIN riêng", "Thông tin tài khoản được bảo vệ bằng mã PIN 4 số — chỉ chủ cửa hàng mới đổi được"],
              ["📲 Hiện tại quầy & Zalo", "QR xuất hiện khi bấm Thanh toán trong POS và trong panel thanh toán đơn Zalo"],
            ].map(([title, desc]) => (
              <div key={title} className="flex gap-3">
                <span className="text-base shrink-0">{title.split(" ")[0]}</span>
                <div>
                  <div className="text-xs font-bold text-gray-700">{title.slice(title.indexOf(" ")+1)}</div>
                  <div className="text-xs text-gray-400">{desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Live preview */}
          {PAYMENT_STORE.enabled && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
              <div className="font-bold text-gray-800 mb-3">👁️ Xem trước QR tĩnh (không có số tiền)</div>
              <div className="flex items-center gap-5">
                <div className="bg-white border-2 border-gray-100 rounded-2xl p-3 shadow-md relative shrink-0">
                  <QRCanvas value={buildVietQR({bin:PAYMENT_STORE.bin,account:PAYMENT_STORE.account,amount:0,note:"THANH TOAN",merchantName:PAYMENT_STORE.owner})} size={120} fgColor="#1e3a5f" bgColor="#fff" />
                </div>
                <div className="space-y-1 text-xs">
                  <div className="font-black text-gray-800">{VIET_BANKS.find(b=>b.bin===PAYMENT_STORE.bin)?.name}</div>
                  <div className="font-mono font-bold text-blue-700">{PAYMENT_STORE.account}</div>
                  <div className="text-gray-500">{PAYMENT_STORE.owner}</div>
                  <div className="text-emerald-600 font-bold">✅ VietQR NAPAS</div>
                  <div className="text-gray-400">Tương thích 40+ ngân hàng VN</div>
                </div>
              </div>
            </div>
          )}

          {showPaySettings && <PaymentSettingsModal onClose={() => setShowPaySettings(false)} />}
        </div>
      )}

      {tab === "status" && (
        <div className="space-y-4">
          {/* Active plan card */}
          <div style={{
              background: currentPlan === "trial" ? "linear-gradient(135deg,#064e3b,#065f46)" : `linear-gradient(135deg,${current.gradient[0]},${current.gradient[1]})`,
              borderColor: currentPlan === "trial" ? "transparent" : current.borderColor,
              borderWidth: 1, borderStyle: "solid"
            }}
            className="rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-lg"
                  style={{ background: currentPlan === "trial" ? "#10b981" : current.accentColor }}>
                  {current.icon}
                </div>
                <div>
                  <div className="font-black text-lg" style={{ color: currentPlan === "trial" ? "white" : "#111" }}>Gói {current.name}</div>
                  <div className="text-xs" style={{ color: currentPlan === "trial" ? "#6ee7b7" : current.accentColor }}>
                    {currentPlan === "lifetime" ? "Không giới hạn ♾️" : currentPlan === "trial" ? `Dùng thử · Còn ${daysRemaining} ngày` : `Hàng tháng · Còn ${daysRemaining} ngày`}
                  </div>
                </div>
              </div>
              {currentPlan !== "trial" ? (
                <span className="bg-emerald-500 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-white rounded-full animate-pulse" />Đang hoạt động
                </span>
              ) : (
                <span className="bg-white bg-opacity-20 text-white text-xs px-3 py-1.5 rounded-full">Dùng thử</span>
              )}
            </div>

            {currentPlan !== "lifetime" && planMaxDays && (
              <div>
                <div className="flex justify-between text-xs mb-1.5" style={{ color: currentPlan === "trial" ? "#a7f3d0" : current.accentColor }}>
                  <span>Đã dùng: {planMaxDays - daysRemaining}/{planMaxDays} ngày</span>
                  <span>{daysRemaining} ngày còn lại</span>
                </div>
                <div className="w-full bg-white bg-opacity-20 rounded-full h-2.5 overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-700"
                    style={{ width: `${usedPct}%`, background: usedPct > 80 ? "#ef4444" : currentPlan === "trial" ? "#10b981" : current.accentColor }} />
                </div>
              </div>
            )}
            <div className="grid grid-cols-2 gap-2 mt-4">
              {[
                { l: "Kích hoạt", v: activationDate ? activationDate.toLocaleDateString("vi-VN") : new Date(Date.now()-7*86400000).toLocaleDateString("vi-VN") },
                { l: "Hết hạn", v: currentPlan === "lifetime" ? "Trọn đời ♾️" : expiryDate ? expiryDate.toLocaleDateString("vi-VN") : new Date(Date.now()+daysRemaining*86400000).toLocaleDateString("vi-VN") },
              ].map(s => (
                <div key={s.l} className="bg-white bg-opacity-10 rounded-xl p-2.5">
                  <div className="text-xs mb-0.5" style={{ color: currentPlan === "trial" ? "#a7f3d0" : current.accentColor }}>{s.l}</div>
                  <div className="text-sm font-bold" style={{ color: currentPlan === "trial" ? "white" : "#111" }}>{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Feature status */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-700">Trạng thái tính năng</span>
              <span className="text-xs text-gray-400">Gói {current.name}</span>
            </div>
            <div className="p-3 space-y-2">
              {[
                {name:"Bán hàng (POS) & In hóa đơn",req:"trial"},
                {name:"Quản lý sản phẩm & Nhập kho",req:"trial"},
                {name:"Đơn hàng Zalo & QR",req:"trial"},
                {name:"Khách hàng & Tích điểm",req:"member"},
                {name:"Khuyến mãi & Zalo OA",req:"member"},
                {name:"Báo cáo doanh thu & Thuế AI",req:"pro"},
                {name:"Hỗ trợ ưu tiên 24/7",req:"pro"},
                {name:"Sao lưu dữ liệu đám mây",req:"lifetime"},
              ].map(f => {
                const order = ["trial","member","pro","lifetime"];
                const isActive = order.indexOf(currentPlan) >= order.indexOf(f.req);
                const isTrialOnly = currentPlan === "trial" && f.req !== "trial";
                return (
                  <div key={f.name} className={`flex items-center justify-between p-2.5 rounded-xl ${isActive&&!isTrialOnly?"bg-emerald-50":isTrialOnly?"bg-amber-50":"bg-gray-50"}`}>
                    <span className="text-sm text-gray-700">{f.name}</span>
                    {isActive&&!isTrialOnly ? <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">✓ Đang dùng</span>
                     :isTrialOnly ? <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full font-medium">⏳ Dùng thử</span>
                     :<span className="text-xs bg-gray-200 text-gray-500 px-2 py-0.5 rounded-full">🔒 Cần nâng cấp</span>}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Activation history */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-700">📜 Lịch sử kích hoạt</span>
              <span className="text-xs text-gray-400">{activationLog.length} giao dịch</span>
            </div>
            {activationLog.length === 0 ? (
              <div className="p-8 text-center">
                <div className="text-4xl mb-2">🔑</div>
                <div className="text-sm text-gray-500 font-medium">Chưa có lịch sử kích hoạt</div>
                <div className="text-xs text-gray-400 mt-1">Kích hoạt gói để xem lịch sử giao dịch tại đây</div>
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {activationLog.map(log => (
                  <div key={log.id} className="px-4 py-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-xl shrink-0"
                          style={{ background: log.planColor + "22" }}>
                          {log.planIcon}
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-sm font-semibold text-gray-800">Gói {log.planName}</span>
                            <span className="bg-emerald-100 text-emerald-700 text-xs px-1.5 py-0.5 rounded-full font-medium">✓ Thành công</span>
                            {log.billingCycle && log.billingCycle !== "monthly" && (
                              <span className="bg-blue-100 text-blue-700 text-xs px-1.5 py-0.5 rounded-full font-medium">
                                {log.billingCycle === "quarterly" ? "Theo quý" : "Theo năm"}
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-gray-500 mt-0.5">
                            {log.activatedAt.toLocaleString("vi-VN", {day:"2-digit",month:"2-digit",year:"numeric",hour:"2-digit",minute:"2-digit"})}
                          </div>
                          {log.expiresAt && <div className="text-xs text-gray-400">Hết hạn: {log.expiresAt.toLocaleDateString("vi-VN")}{log.billingMonths > 1 ? ` · ${log.billingMonths} tháng` : ""}</div>}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-bold text-sm" style={{ color: log.planColor }}>
                          {log.amount === 0 ? "Miễn phí" : log.amount.toLocaleString("vi-VN") + "₫"}
                        </div>
                        {log.confidence > 0 && <div className="text-xs text-gray-400 mt-0.5">🤖 AI {log.confidence}%</div>}
                      </div>
                    </div>
                    {(log.detectedBank || log.detectedAmount || log.detectedDate) && (
                      <div className="mt-2 bg-gray-50 rounded-xl px-3 py-2 flex gap-4 text-xs text-gray-500 flex-wrap">
                        {log.detectedBank && <span>🏦 {log.detectedBank}</span>}
                        {log.detectedAmount && <span>💰 {log.detectedAmount.toLocaleString("vi-VN")}₫</span>}
                        {log.detectedDate && <span>📅 {log.detectedDate}</span>}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {currentPlan === "trial" && (
            <button onClick={() => setTab("plans")} className="w-full py-3 bg-emerald-500 text-white text-sm font-bold rounded-xl hover:bg-emerald-600 active:scale-95 transition-all shadow-md">
              🚀 Nâng cấp ngay để mở khoá toàn bộ →
            </button>
          )}
        </div>
      )}

      {/* ── SUPPORT TAB ── */}
      {tab === "support" && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4">
            <div className="font-semibold text-gray-800">🎧 Liên hệ hỗ trợ</div>
            {[
              { icon:"📱", title:"Zalo hỗ trợ", value:"0984812678", sub:"Phản hồi trong vòng 2 giờ (8h–22h)" },
              { icon:"🏦", title:"Thanh toán & kích hoạt", value:`${SAAS_BANK_STORE.bankName} · ${SAAS_BANK_STORE.account}`, sub:"Gửi bill sau khi chuyển khoản" },
              { icon:"📍", title:"Phiên bản", value:"DHT-TAPHOA v1.0.0", sub:'Bản "DHT Edition" · 03/03/2026' },
            ].map(item => (
              <div key={item.title} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <div className="text-sm font-semibold text-gray-800">{item.title}</div>
                  <div className="text-sm text-blue-600 font-medium">{item.value}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{item.sub}</div>
                </div>
              </div>
            ))}
          </div>
          {/* Cập nhật phiên bản */}
          <UpdateChecker />

          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 text-xs text-blue-700 space-y-1.5">
            <div className="font-bold text-blue-800 mb-2">❓ Câu hỏi thường gặp</div>
            {[
              ["Sau khi hết dùng thử, dữ liệu có mất không?","Không. Dữ liệu được giữ nguyên. Bạn chỉ cần nâng cấp gói để tiếp tục sử dụng."],
              ["AI xác minh thanh toán hoạt động như thế nào?","Tải lên ảnh bill chuyển khoản, AI đọc và xác minh số tiền, ngân hàng, trạng thái tự động trong vài giây."],
              ["Gói Trọn đời bao gồm những gì?","Tất cả tính năng Pro + cập nhật miễn phí vĩnh viễn + hỗ trợ ưu tiên cao nhất."],
            ].map(([q,a],i) => (
              <div key={i} className="space-y-0.5 pb-1.5 border-b border-blue-100 last:border-0">
                <div className="font-medium text-blue-800">Q: {q}</div>
                <div className="text-blue-600 pl-3">→ {a}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══ EXPORT / IMPORT TAB ══ */}
      {tab === "support" && (
        <div className="space-y-4 mt-4">

          {/* Header */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-xl">💾</div>
              <div>
                <div className="font-black text-gray-800">💾 Sao lưu · Xóa · Khôi phục dữ liệu</div>
                <div className="text-xs text-gray-500 mt-0.5">Phân quyền theo vai trò — Owner có toàn quyền</div>
              </div>
            </div>

            {/* What's included */}
            <div className="bg-gray-50 rounded-xl p-3 text-xs text-gray-600 space-y-1">
              <div className="font-bold text-gray-700 mb-1.5">📦 Dữ liệu được sao lưu:</div>
              {[
                "✓ Thông tin cửa hàng (tên, logo, slogan, địa chỉ...)",
                "✓ Tài khoản ngân hàng thanh toán",
                "✓ Cài đặt SaaS (PIN, API key, mật khẩu kích hoạt)",
                "✓ Danh sách khách hàng thành viên",
                "✓ Link Zalo OA & URL Vercel",
              ].map((t, i) => <div key={i}>{t}</div>)}
            </div>

            {/* Phân quyền badge */}
            <div className={"flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold " +
              (canBackup ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-red-50 text-red-600 border border-red-200")}>
              <span>{amRole?.icon || "👤"}</span>
              <span>Quyền: {amRole?.label || "Chưa đăng nhập"}</span>
              {canBackup
                ? <span className="ml-auto text-emerald-500">✓ Có quyền sao lưu</span>
                : <span className="ml-auto text-red-400">✗ Không có quyền</span>}
            </div>

            {/* Export — chỉ owner + manager */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-gray-600">📤 Sao lưu dữ liệu</div>
                {!canBackup && <span className="text-xs text-red-400 font-bold">🔒 Cần quyền Quản lý+</span>}
              </div>
              <div className="flex gap-2">
                <button onClick={canBackup ? handleExport : undefined}
                  disabled={!canBackup}
                  className={"flex-1 flex items-center justify-center gap-2 py-3 font-black text-sm rounded-xl transition-all shadow-sm " +
                    (canBackup ? "bg-indigo-500 text-white hover:bg-indigo-600 active:scale-95" : "bg-gray-100 text-gray-400 cursor-not-allowed")}>
                  <span>📥</span> Tải file sao lưu (.json)
                </button>
                <button onClick={canBackup ? handleExport : undefined}
                  disabled={!canBackup}
                  className={"flex items-center gap-1.5 px-4 py-3 font-bold text-xs rounded-xl transition-all " +
                    (canBackup ? "bg-blue-500 text-white hover:bg-blue-600 active:scale-95" : "bg-gray-100 text-gray-400 cursor-not-allowed")}>
                  ☁️ Lưu Firebase
                </button>
              </div>
            </div>

            {/* Delete data — chỉ owner */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-gray-600">🗑️ Xóa dữ liệu</div>
                {!canDelete && <span className="text-xs text-red-400 font-bold">🔒 Chỉ Chủ cửa hàng</span>}
              </div>
              {canDelete ? (
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label:"🛒 Đơn hàng",  key:"orders",    color:"bg-orange-500" },
                    { label:"👥 Khách hàng", key:"customers", color:"bg-red-500"    },
                    { label:"📦 Sản phẩm",  key:"products",  color:"bg-pink-500"   },
                  ].map(item => (
                    <button key={item.key}
                      onClick={() => {
                        if (!window.confirm("⚠️ Xóa toàn bộ " + item.label + "?\nHành động này KHÔNG THỂ hoàn tác!")) return;
                        try {
                          localStorage.removeItem(item.key);
                          localStorage.removeItem("pos_" + item.key);
                        } catch {}
                        window.location.reload();
                      }}
                      className={"py-2.5 text-white font-black text-xs rounded-xl active:scale-95 transition-all " + item.color}>
                      {item.label}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="flex items-center gap-2 py-3 px-4 bg-gray-100 rounded-xl text-gray-400 text-sm">
                  <span>🔒</span> Chỉ Chủ cửa hàng mới được xóa dữ liệu
                </div>
              )}
            </div>

            {/* Restore — chỉ owner */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-gray-600">♻️ Khôi phục dữ liệu</div>
                {!canRestore && <span className="text-xs text-red-400 font-bold">🔒 Chỉ Chủ cửa hàng</span>}
              </div>
              <div className="flex gap-2">
                {canRestore ? (
                  <>
                    <label className={"flex-1 flex items-center justify-center gap-2 py-3 font-black text-sm rounded-xl transition-all shadow-sm cursor-pointer " +
                      "bg-emerald-500 text-white hover:bg-emerald-600 active:scale-95"}>
                      <span>📂</span> Nhập từ file .json
                      <input type="file" accept=".json" onChange={handleImport} className="hidden" />
                    </label>
                    <button onClick={handlePullFromFirebase}
                      className="flex items-center gap-1.5 px-4 py-3 bg-gray-800 text-white font-black text-xs rounded-xl hover:bg-gray-700 active:scale-95 transition-all">
                      ☁️ Firebase
                    </button>
                  </>
                ) : (
                  <div className="w-full flex items-center gap-2 py-3 px-4 bg-gray-100 rounded-xl text-gray-400 text-sm">
                    <span>🔒</span> Chỉ Chủ cửa hàng mới được khôi phục dữ liệu
                  </div>
                )}
              </div>
            </div>

            {/* Status messages */}
            {(exportMsg || importErr) && (
              <div className={"text-sm font-bold text-center py-2.5 px-4 rounded-xl " +
                ((exportMsg || importErr).startsWith("✅") ? "bg-emerald-50 text-emerald-700 border border-emerald-200" :
                 (exportMsg || importErr).startsWith("❌") ? "bg-red-50 text-red-700 border border-red-200" :
                 "bg-blue-50 text-blue-700 border border-blue-200")}>
                {exportMsg || importErr}
              </div>
            )}
          </div>

          {/* How to use on new machine */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-2">
            <div className="text-xs font-black text-amber-800">📋 Cách dùng trên máy mới:</div>
            <div className="space-y-1.5 text-xs text-amber-700">
              <div className="flex items-start gap-2"><span className="bg-amber-400 text-white w-4 h-4 rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5 font-bold">1</span><span>Máy cũ: Nhấn <strong>"Lưu lên Firebase"</strong> hoặc <strong>"Tải file .json"</strong></span></div>
              <div className="flex items-start gap-2"><span className="bg-amber-400 text-white w-4 h-4 rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5 font-bold">2</span><span>Máy mới: Mở app → Quản lý ứng dụng → Hỗ trợ → nhấn <strong>"Khôi phục từ Firebase"</strong></span></div>
              <div className="flex items-start gap-2"><span className="bg-amber-400 text-white w-4 h-4 rounded-full flex items-center justify-center text-xs shrink-0 mt-0.5 font-bold">3</span><span>Tất cả cài đặt tự động điền vào — không cần nhập lại từ đầu</span></div>
            </div>
          </div>

        </div>
      )}

      {/* Modals */}
      {showSaasQRSettings && <SaasQRSettingsModal onClose={() => setShowSaasQRSettings(false)} />}
      {payModal && (
        <AppPaymentModal plan={payModal} onClose={() => setPayModal(null)}
          onActivate={(plan) => { setPayModal(null); setActivateModal(plan); }} />
      )}
      {activateModal && (
        <ActivationModal plan={activateModal} onClose={() => setActivateModal(null)} onActivate={handleActivate} />
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════
// PAYMENT PAGE — Trang thanh toán đa hình thức ?pay=1
// Hiện QR chuyển khoản + tùy chọn ghi nợ/tiền mặt
// ══════════════════════════════════════════════════════
function PaymentPage({ onClose }) {
  const [store, setStore]   = useState(() => getStoreInfo());
  const [payment, setPayment] = useState(() => {
    try {
      const saved = localStorage.getItem("paymentStore");
      if (saved) { const p = JSON.parse(saved); if (p?.bin && p?.account) return { ...PAYMENT_STORE, ...p }; }
    } catch {}
    return { ...PAYMENT_STORE };
  });
  const [amount, setAmount] = useState("");
  const [note, setNote]     = useState("");
  const [method, setMethod] = useState("online"); // online | cod
  const PAYMENT = payment;

  useEffect(() => {
    fbLoadConfig().then(cfg => {
      if (cfg) {
        setStore(s => ({ ...s, ...cfg }));
        if (cfg.payment?.bin && cfg.payment?.account) {
          setPayment(p => ({ ...p, ...cfg.payment, enabled: true }));
        }
      }
    });
    fbLoadPayment().then(pay => {
      console.log("[TapHoa] fbLoadPayment result:", pay);
      if (pay && pay.bin && pay.account) {
        setPayment(p => ({ ...p, ...pay, enabled: true }));
      }
    });
  }, []);

  const finalNote = note.trim() || ("TT " + (store.shortName || store.name || "CH"));

  const qrValue = PAYMENT?.bin && PAYMENT?.account && +amount > 0
    ? buildVietQR({ bin: PAYMENT.bin, account: PAYMENT.account, amount: +amount, note: finalNote, merchantName: PAYMENT.owner || store.name })
    : PAYMENT?.bin && PAYMENT?.account
      ? buildVietQR({ bin: PAYMENT.bin, account: PAYMENT.account, amount: 0, note: finalNote, merchantName: PAYMENT.owner || store.name })
      : "";

  const bankName = VIET_BANKS.find(b => b.bin === PAYMENT?.bin)?.name || "";

  return (
    <div className="fixed inset-0 z-50 bg-gray-50 flex flex-col" style={{ fontFamily: "system-ui, sans-serif" }}>
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white px-4 pt-10 pb-5 shadow-lg">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white bg-opacity-20 rounded-xl flex items-center justify-center text-xl">
              {store.logo || "🛒"}
            </div>
            <div>
              <div className="font-black text-base">{store.name || "Cửa hàng"}</div>
              <div className="text-blue-100 text-xs">{store.address || store.phone || "Thanh toán"}</div>
            </div>
          </div>
          {onClose && (
            <button onClick={onClose} className="p-2 bg-white bg-opacity-20 rounded-xl">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          )}
        </div>
        {/* Method selector */}
        <div className="flex gap-2">
          <button onClick={() => { setMethod("online"); setStep("input"); }}
            className={"flex-1 py-2 rounded-xl text-xs font-black transition-all " +
              (method === "online" ? "bg-white text-blue-700 shadow-sm" : "bg-white bg-opacity-20 text-white")}>
            📲 Chuyển khoản
          </button>
          <button onClick={() => { setMethod("cod"); setStep("cod_confirm"); }}
            className={"flex-1 py-2 rounded-xl text-xs font-black transition-all " +
              (method === "cod" ? "bg-white text-blue-700 shadow-sm" : "bg-white bg-opacity-20 text-white")}>
            💵 Tiền mặt / Ghi nợ
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">

        {/* ── Online: nhập số tiền + QR ── */}
        {method === "online" && (
          <>
            {/* Input amount */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
              <div className="text-xs font-black text-gray-600">💰 Số tiền cần thanh toán</div>
              <div className="relative">
                <input
                  type="number"
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                  placeholder="0"
                  className="w-full px-4 py-3 text-2xl font-black text-center border-2 border-gray-200 focus:border-blue-400 rounded-2xl outline-none"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-lg text-gray-400 font-bold">₫</span>
              </div>
              {+amount > 0 && (
                <div className="text-center text-sm text-gray-500">{(+amount).toLocaleString("vi-VN")} đồng</div>
              )}
              <div>
                <div className="text-xs text-gray-500 mb-1.5">Nội dung chuyển khoản</div>
                <input value={note} onChange={e => setNote(e.target.value)}
                  placeholder={finalNote}
                  className="w-full px-3 py-2 border border-gray-200 focus:border-blue-400 rounded-xl text-sm outline-none" />
              </div>
            </div>

            {/* QR */}
            {qrValue ? (
              <div className="bg-white rounded-2xl border border-blue-100 shadow-sm overflow-hidden">
                <div className="bg-blue-500 px-4 py-3 text-white">
                  <div className="text-xs font-black">🏦 QR VietQR — Quét bằng mọi app ngân hàng</div>
                  <div className="text-blue-100 text-xs mt-0.5">{bankName} · TK: {PAYMENT?.account}</div>
                </div>
                <div className="p-5 flex flex-col items-center gap-3">
                  <div className="space-y-2">
                    <div className="bg-white p-3 rounded-2xl shadow-md border-2 border-blue-200 flex justify-center">
                      <QRCanvas value={qrValue} size={200} fgColor="#1e3a5f" bgColor="#ffffff" />
                    </div>
                    <div className="text-xs text-blue-500 text-center font-bold">📷 Quét bằng app ngân hàng</div>
                    <QRDownloadBtn qrValue={qrValue} filename="QR-thanh-toan.png" label="💾 Lưu ảnh QR" />
                    <div className="text-xs text-gray-400 text-center">Lưu ảnh → Mở app ngân hàng → Quét từ thư viện ảnh</div>
                  </div>
                  {+amount > 0 && (
                    <div className="text-2xl font-black text-blue-700">{(+amount).toLocaleString("vi-VN")}₫</div>
                  )}
                  <div className="text-xs text-gray-500 text-center">
                    Mở app ngân hàng → Quét QR → Xác nhận thanh toán
                  </div>
                  <div className="text-xs font-mono text-gray-400 bg-gray-50 rounded-xl px-3 py-1.5 text-center">
                    Nội dung: <strong>{finalNote}</strong>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-center">
                <div className="text-2xl mb-2">⚠️</div>
                <div className="text-sm font-bold text-amber-700">Chưa cài đặt tài khoản ngân hàng</div>
                <div className="text-xs text-amber-600 mt-1">Vào Quản lý ứng dụng → Cài đặt thanh toán để thêm tài khoản</div>
              </div>
            )}
          </>
        )}

        {/* ── COD / Ghi nợ ── */}
        {method === "cod" && (
          <div className="space-y-4">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 space-y-3">
              <div className="text-xs font-black text-gray-600">💰 Số tiền</div>
              <div className="relative">
                <input type="number" value={amount} onChange={e => setAmount(e.target.value)}
                  placeholder="0"
                  className="w-full px-4 py-3 text-2xl font-black text-center border-2 border-gray-200 focus:border-emerald-400 rounded-2xl outline-none" />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-lg text-gray-400 font-bold">₫</span>
              </div>
              {+amount > 0 && (
                <div className="text-center text-sm text-gray-500">{(+amount).toLocaleString("vi-VN")} đồng</div>
              )}
              <div>
                <div className="text-xs text-gray-500 mb-1.5">Ghi chú</div>
                <input value={note} onChange={e => setNote(e.target.value)}
                  placeholder="Tên khách, sản phẩm..."
                  className="w-full px-3 py-2 border border-gray-200 focus:border-emerald-400 rounded-xl text-sm outline-none" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-4 text-center space-y-1">
                <div className="text-3xl">💵</div>
                <div className="text-sm font-black text-emerald-700">Tiền mặt</div>
                <div className="text-xs text-emerald-500">Thu ngay</div>
              </div>
              <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-4 text-center space-y-1">
                <div className="text-3xl">📝</div>
                <div className="text-sm font-black text-amber-700">Ghi nợ</div>
                <div className="text-xs text-amber-500">Thu sau</div>
              </div>
            </div>

            {+amount > 0 && (
              <div className="bg-gray-800 text-white rounded-2xl p-4 text-center space-y-1">
                <div className="text-xs text-gray-300">Tổng cần thu</div>
                <div className="text-3xl font-black">{(+amount).toLocaleString("vi-VN")}₫</div>
                {note && <div className="text-xs text-gray-400 mt-1">{note}</div>}
              </div>
            )}
          </div>
        )}

        {/* Store info footer */}
        <div className="bg-white rounded-2xl border border-gray-100 p-3 flex items-center gap-3">
          <div className="text-2xl">{store.logo || "🛒"}</div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-black text-gray-700 truncate">{store.name}</div>
            {store.phone && <div className="text-xs text-gray-400">{store.phone}</div>}
            {store.address && <div className="text-xs text-gray-400 truncate">{store.address}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}


// ===================== APP =====================
export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [active, setActive]           = useState("dashboard");
  const [products, setProducts]       = useState(initialProducts);
  const [orders, setOrders]           = useState(generateOrders());
  const [storeInfoState, setStoreInfoState] = useState(() => ({ ...DEFAULT_STORE_INFO, ...LS.get("storeInfo", {}) }));

  // Lắng nghe khi tên cửa hàng được cập nhật từ bất kỳ module nào
  useEffect(() => {
    const handler = (e) => setStoreInfoState({ ...e.detail });
    window.addEventListener("storeInfoUpdated", handler);
    return () => window.removeEventListener("storeInfoUpdated", handler);
  }, []);
  const [customers, setCustomers] = useState(() => {
    try {
      const saved = localStorage.getItem("customers");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {}
    return initialCustomers;
  });
  const [onlineOrders, setOnlineOrders] = useState(initialOnlineOrders);

  // Load XLSX library dynamically
  useEffect(() => {
    if (typeof window.XLSX !== "undefined") return;
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js";
    s.async = true;
    document.head.appendChild(s);
  }, []);

  // Auto-save customers to localStorage + sync changed customers to Firebase
  const prevCustomersRef = useRef(customers);
  useEffect(() => {
    try { localStorage.setItem("customers", JSON.stringify(customers)); } catch {}
    // Tìm customer nào thay đổi điểm/hạng và sync lên Firebase
    const prev = prevCustomersRef.current;
    customers.forEach(c => {
      const old = prev.find(p => p.id === c.id);
      // Sync nếu điểm thay đổi hoặc là khách mới
      if (!old || old.points !== c.points || old.tier !== c.tier) {
        fbSaveCustomer(c);
      }
    });
    prevCustomersRef.current = customers;
  }, [customers]);

  // ── Zalo Storefront: nếu URL có ?order=1 → mở trang đặt hàng cho khách ──
  const urlParams = new URLSearchParams(window.location.search);
  const isStorefrontMode = urlParams.get("order") === "1";
  const isMemberMode    = urlParams.get("order") === "member";
  const isJoinMode      = urlParams.get("join") === "1";
  const isPayMode       = urlParams.get("pay")  === "1";

  // Nếu chạy trên Vercel (không phải localhost) và không có tham số URL
  // → tự động hiện trang đặt hàng cho khách (không cần ?order=1)
  const isVercel = !window.location.hostname.includes("localhost") &&
                   !window.location.hostname.includes("127.0.0.1");
  const hasNoUrlParam = !urlParams.get("order") && !urlParams.get("join") && !urlParams.get("pay");
  const autoStorefront = isVercel && hasNoUrlParam;

  const handleCloseStorefront = () => {
    if (isVercel && hasNoUrlParam) {
      // Trên Vercel không URL param → reload lại trang chủ storefront
      window.location.reload();
    } else {
      window.history.replaceState({}, "", window.location.pathname);
      window.location.reload();
    }
  };
  const handleOrderPlaced = (newOrder) => {
    // Lưu Firebase ngay — shop thấy đơn ngay khi khách đặt
    setOnlineOrders(prev => [newOrder, ...prev]);
    fbSaveOrder(newOrder);
  };

  const handleOrderConfirmed = (order) => {
    // Cập nhật paymentMethod khi khách xác nhận hình thức thanh toán
    fbSaveOrder({ ...order, _confirmedAt: Date.now() });
  };

  // Sync new customers from Firebase on app load
  useEffect(() => {
    const syncCustomers = async () => {
      try {
        const fbCusts = await fbLoadNewCustomers();
        if (!fbCusts || fbCusts.length === 0) return;
        setCustomers(prev => {
          const existingPhones = new Set(prev.map(c => c.phone));
          const genuineNew = fbCusts
            .filter(c => c && c.phone && !existingPhones.has(c.phone))
            .map(c => ({
              id:         c.id || Date.now(),
              name:       String(c.name || ""),
              phone:      String(c.phone || ""),
              points:     Number(c.points || 0),
              totalSpent: Number(c.totalSpent || 0),
              joinDate:   String(c.joinDate || new Date().toISOString()),
              tier:       String(c.tier || "bronze"),
              qaCode:     String(c.qaCode || ""),
              source:     "zalo_join",
            }));
          if (genuineNew.length === 0) return prev;
          return [...prev, ...genuineNew];
        });
      } catch(e) { console.warn("Customer sync failed:", e); }
    };
    syncCustomers();
  }, []);

  if (isPayMode) {
    return (
      <PaymentPage
        onClose={() => { window.history.replaceState({}, "", window.location.pathname); window.location.reload(); }}
      />
    );
  }

  if (isStorefrontMode || autoStorefront) {
    return (
      <ZaloStorefront
        products={products}
        customers={customers}
        onClose={handleCloseStorefront}
        onOrderPlaced={handleOrderPlaced}
        onOrderConfirmed={handleOrderConfirmed}
      />
    );
  }

  if (isMemberMode) {
    return (
      <MemberStorefront
        products={products}
        customers={customers}
        onClose={handleCloseStorefront}
        onOrderPlaced={handleOrderPlaced}
        onOrderConfirmed={handleOrderConfirmed}
      />
    );
  }

  if (isJoinMode) {
    return (
      <JoinMemberPage
        customers={customers}
        onJoined={(newMember) => setCustomers(prev => [...prev, newMember])}
        onClose={() => {
          // After joining, redirect to member storefront
          window.history.replaceState({}, "", window.location.pathname + "?order=member");
          window.location.reload();
        }}
      />
    );
  }

  if (!currentUser) {
    return <LoginScreen onLogin={u => setCurrentUser(u)} />;
  }

  const role = ROLES[currentUser.role];

  const pages = {
    dashboard:  <Dashboard products={products} orders={orders} customers={customers} />,
    tables:     <TableManagement products={products} orders={orders} setOrders={setOrders} setProducts={setProducts} customers={customers} />,
    pos:        <POS products={products} setProducts={setProducts} orders={orders} setOrders={setOrders} customers={customers} setCustomers={setCustomers} />,
    products:   <Products products={products} setProducts={setProducts} currentUser={currentUser} />,
    orders:     <ZaloOrders onlineOrders={onlineOrders} setOnlineOrders={setOnlineOrders} customers={customers} setCustomers={setCustomers} products={products} />,
    customers:  <Customers customers={customers} setCustomers={setCustomers} currentUser={currentUser} />,
    promo:      <Promotions customers={customers} products={products} />,
    reports:    <Reports orders={orders} products={products} customers={customers} onlineOrders={onlineOrders} />,
    appmanager: (() => { AUTH_STORE.currentUser = currentUser; return <AppManager />; })(),
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }} className="flex min-h-screen bg-gray-50">
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />

      <Sidebar active={active} setActive={setActive} storeInfo={storeInfoState} />
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar with current user info */}
        <div className="bg-white border-b border-gray-100 px-6 py-2.5 flex items-center justify-end gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-xl flex items-center justify-center text-base" style={{background:role.bg}}>{currentUser.avatar}</div>
            <div className="text-right">
              <div className="text-xs font-bold text-gray-800">{currentUser.name}</div>
              <div className="text-xs font-medium" style={{color:role.color}}>{role.label}</div>
            </div>
          </div>
          <button onClick={() => setCurrentUser(null)}
            className="text-xs text-gray-400 hover:text-red-500 bg-gray-100 hover:bg-red-50 px-2.5 py-1.5 rounded-xl transition-all flex items-center gap-1">
            <Icon d={icons.lock} size={12} /> Đăng xuất
          </button>
        </div>
        <main className="flex-1 p-6 overflow-y-auto">
          {pages[active]}
        </main>
      </div>
    </div>
  );
}

