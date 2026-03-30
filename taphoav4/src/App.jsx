import { useState, useRef, useEffect, useCallback } from "react";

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

const fmt = (n) => (n ?? 0).toLocaleString("vi-VN") + "\u20ab";

// ===================== QR CANVAS =====================
// ── Real QR Code generator (Reed-Solomon / ISO 18004 subset) ──
// Encodes alphanumeric + byte mode, draws via Canvas 2D API — no external deps
function QRCanvas({ value, size = 160, fgColor = "#111", bgColor = "#fff" }) {
  const ref = useRef(null);
  useEffect(() => {
    if (!ref.current) return;
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");

    // ── Minimal QR encoder: Version 3 (29×29), ECC L, byte mode ──
    const encodeQR = (text) => {
      const N = 29; // version 3
      const bytes = Array.from(new TextEncoder().encode(text));
      // Build bit stream: mode(0100) + length(8bit) + data bytes + terminator
      const bits = [];
      const pushBits = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
      pushBits(0b0100, 4);          // byte mode indicator
      pushBits(bytes.length, 8);    // character count
      bytes.forEach(b => pushBits(b, 8));
      pushBits(0, 4);               // terminator
      while (bits.length % 8) bits.push(0);
      // Pad to 44 data codewords (version 3-L capacity)
      const padBytes = [0xEC, 0x11];
      let pi = 0;
      while (bits.length < 44 * 8) { pushBits(padBytes[pi++ % 2], 8); }

      // ── Reed-Solomon ECC (version 3-L: 44 data + 26 ECC = 70 codewords) ──
      const GF256 = (() => {
        const exp = new Uint8Array(512), log = new Uint8Array(256);
        let x = 1;
        for (let i = 0; i < 255; i++) { exp[i] = x; log[x] = i; x = (x << 1) ^ (x & 0x80 ? 0x11d : 0); }
        for (let i = 255; i < 512; i++) exp[i] = exp[i - 255];
        const mul = (a, b) => a && b ? exp[log[a] + log[b]] : 0;
        return { exp, log, mul };
      })();
      const genPoly = (n) => {
        let p = [1];
        for (let i = 0; i < n; i++) {
          const q = [1, GF256.exp[i]];
          const r = new Array(p.length + q.length - 1).fill(0);
          for (let a = 0; a < p.length; a++) for (let b = 0; b < q.length; b++)
            r[a + b] ^= GF256.mul(p[a], q[b]);
          p = r;
        }
        return p;
      };
      const eccLen = 26;
      const gen = genPoly(eccLen);
      const dataCodewords = [];
      for (let i = 0; i < bits.length; i += 8) dataCodewords.push(parseInt(bits.slice(i, i + 8).join(""), 2));
      let rem = [...dataCodewords];
      for (let i = 0; i < dataCodewords.length; i++) {
        const c = rem.shift();
        if (c) gen.slice(0, -1).forEach((g, j) => { rem[j] = (rem[j] || 0) ^ GF256.mul(c, g); });
        else rem.push(0);
      }
      const eccBytes = rem.slice(0, eccLen);
      const allBytes = [...dataCodewords, ...eccBytes];

      // ── Place bits on 29×29 matrix ──
      const mat = Array.from({ length: N }, () => new Array(N).fill(-1)); // -1=empty
      const isFunc = Array.from({ length: N }, () => new Array(N).fill(false));
      const setFunc = (r, c, v) => { if (r >= 0 && r < N && c >= 0 && c < N) { mat[r][c] = v; isFunc[r][c] = true; } };

      // Finder patterns + separators
      const addFinder = (tr, tc) => {
        for (let r = -1; r <= 7; r++) for (let c = -1; c <= 7; c++) {
          const v = r === -1 || r === 7 || c === -1 || c === 7 ? 0 : (r >= 1 && r <= 5 && c >= 1 && c <= 5) ? (r === 1 || r === 5 || c === 1 || c === 5 ? 0 : 1) : 1;
          setFunc(tr + r, tc + c, v);
        }
      };
      addFinder(0, 0); addFinder(0, N - 7); addFinder(N - 7, 0);

      // Timing patterns
      for (let i = 8; i < N - 8; i++) { setFunc(6, i, i % 2 === 0 ? 1 : 0); setFunc(i, 6, i % 2 === 0 ? 1 : 0); }

      // Dark module
      setFunc(N - 8, 8, 1);

      // Format info (mask 0, ECC level L = 01)
      const fmtBits = [0,1,1,1,0,1,1,1,0,0,1,1,0,1,0]; // pre-computed for L+mask0
      const fmtPos1 = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
      const fmtPos2 = [[N-1,8],[N-2,8],[N-3,8],[N-4,8],[N-5,8],[N-6,8],[N-7,8],[8,N-8],[8,N-7],[8,N-6],[8,N-5],[8,N-4],[8,N-3],[8,N-2],[8,N-1]];
      fmtPos1.forEach(([r,c],i) => setFunc(r,c,fmtBits[i]));
      fmtPos2.forEach(([r,c],i) => setFunc(r,c,fmtBits[i]));

      // Data placement (zigzag right-to-left, bottom-to-top columns, skip col 6)
      const allBits = [];
      allBytes.forEach(b => { for (let i = 7; i >= 0; i--) allBits.push((b >> i) & 1); });
      let bi = 0;
      let upward = true;
      for (let col = N - 1; col >= 1; col -= 2) {
        if (col === 6) col--;
        for (let rr = 0; rr < N; rr++) {
          const r = upward ? N - 1 - rr : rr;
          for (let dc = 0; dc <= 1; dc++) {
            const c = col - dc;
            if (!isFunc[r][c]) {
              const bit = bi < allBits.length ? allBits[bi++] : 0;
              mat[r][c] = bit ^ ((r + c) % 2 === 0 ? 1 : 0); // mask 0: (i+j)%2==0
            }
          }
        }
        upward = !upward;
      }
      return mat;
    };

    try {
      const mat = encodeQR(value);
      const N = mat.length;
      const quiet = 2, total = N + quiet * 2, cellPx = size / total;
      ctx.fillStyle = bgColor; ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = fgColor;
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          if (mat[r][c] === 1) {
            ctx.fillRect((c + quiet) * cellPx, (r + quiet) * cellPx, cellPx, cellPx);
          }
        }
      }
    } catch {
      // Fallback: show placeholder if encoding fails (text too long)
      ctx.fillStyle = bgColor; ctx.fillRect(0, 0, size, size);
      ctx.fillStyle = fgColor; ctx.font = `${size * 0.1}px sans-serif`;
      ctx.textAlign = "center"; ctx.fillText("QR Error", size / 2, size / 2);
    }
  }, [value, size, fgColor, bgColor]);
  return <canvas ref={ref} width={size} height={size} style={{ borderRadius: 4, imageRendering: "pixelated" }} />;
}

// ===================== GLOBAL STORE INFO =====================
const DEFAULT_STORE_INFO = {
  name: "T\u1ea1p H\u00f3a B\u00e0 N\u0103m", shortName: "TH B\u00e0 N\u0103m",
  address: "12 H\u1ebb m 3, Ph\u01b0\u1eddng B\u00ecnh Th\u1ea1nh, TP.HCM",
  phone: "0984812678", taxCode: "MST: H\u1ed9 KD \u2014 TT40/2021",
  email: "", website: "", zalo: "0984812678", openHours: "06:00 \u2013 22:00",
  logo: "\ud83d\uded2", slogan: "T\u01b0\u01a1i ngon \u2014 Gi\u00e1 t\u1ed1t \u2014 Giao t\u1eadn nh\u00e0",
  receiptFooter: "C\u1ea3m \u01a1n qu\u00fd kh\u00e1ch! H\u1eb9n g\u1eb7p l\u1ea1i \u2764\ufe0f",
};
let _storeInfo = { ...DEFAULT_STORE_INFO };
const getStoreInfo = () => _storeInfo;
const setStoreInfoGlobal = (info) => { _storeInfo = { ...info }; };

// ===================== RECEIPT CONSTANTS =====================
const RECEIPT_VAT_RATE = 0.01;
const RECEIPT_PIT_RATE = 0.005;

// ===================== INITIAL DATA =====================
const initialProducts = [
  { id: 1, name: "N\u01b0\u1edbc su\u1ed1i Lavie 500ml", price: 8000, cost: 5500, category: "N\u01b0\u1edbc u\u1ed1ng", stock: 144, unit: "chai", barcode: "8934673000012" },
  { id: 2, name: "M\u00ec t\u00f4m H\u1ea3o H\u1ea3o", price: 5500, cost: 4000, category: "\u0102n li\u1ec1n", stock: 200, unit: "g\u00f3i", barcode: "8934822000015" },
  { id: 3, name: "B\u00e1nh quy Cosy s\u1eefa", price: 28000, cost: 20000, category: "B\u00e1nh k\u1eb9o", stock: 60, unit: "h\u1ed9p", barcode: "8934563000021" },
  { id: 4, name: "D\u1ea7u \u0103n T\u01b0\u1eddng An 1L", price: 42000, cost: 33000, category: "Th\u1ef1c ph\u1ea9m", stock: 35, unit: "chai", barcode: "8934798000038" },
  { id: 5, name: "S\u1eefa \u0111\u1eb7c \u00d4ng Th\u1ecd", price: 18000, cost: 13000, category: "S\u1eefa", stock: 80, unit: "h\u1ed9p", barcode: "8934673000041" },
  { id: 6, name: "N\u01b0\u1edbc m\u1eafm Nam Ng\u01b0", price: 25000, cost: 18000, category: "Gia v\u1ecb", stock: 48, unit: "chai", barcode: "8934798000055" },
  { id: 7, name: "Tr\u1ee9ng g\u00e0 (v\u1ef7 10)", price: 35000, cost: 28000, category: "Th\u1ef1c ph\u1ea9m", stock: 20, unit: "v\u1ef7", barcode: "8934563000072" },
  { id: 8, name: "Xi m\u00e0ng Lafarge 50kg", price: 95000, cost: 78000, category: "V\u1eadt li\u1ec7u", stock: 15, unit: "b\u1eef", barcode: "8934822000089" },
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
  { id: "dashboard", label: "T\u1ed5ng quan", icon: "dashboard" },
  { id: "pos", label: "B\u00e1n h\u00e0ng", icon: "pos" },
  { id: "products", label: "S\u1ea3n ph\u1ea9m", icon: "product" },
  { id: "orders", label: "\u0110\u01a1n Zalo", icon: "zalo" },
  { id: "customers", label: "Kh\u00e1ch h\u00e0ng", icon: "customer" },
  { id: "promo", label: "Khuy\u1ebfn m\u00e3i", icon: "promo" },
  { id: "reports", label: "B\u00e1o c\u00e1o", icon: "report" },
  { id: "appmanager", label: "Qu\u1ea3n l\u00fd \u1ee9ng d\u1ee5ng", icon: "settings" },
];

function Sidebar({ active, setActive }) {
  const info = getStoreInfo();
  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }} className="w-56 min-h-screen bg-gray-950 flex flex-col py-6 px-3 shrink-0">
      <div className="px-3 mb-8">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center text-lg">
            {info.logo || "\ud83d\uded2"}
          </div>
          <div>
            <div className="text-white font-bold text-sm leading-tight">{info.shortName || info.name}</div>
            <div className="text-gray-500 text-xs">TạpHóa Pro</div>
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
        <div className="text-xs text-gray-600">TạpHóa Pro v1.0.0</div>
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
  const subtotal = order.items.reduce((s, i) => s + i.price * i.qty, 0);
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
            {order.items.map((item, i) => (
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

    // Update customer points
    if (selectedCustomer && setCustomers) {
      setCustomers(prev => prev.map(c => {
        if (c.id !== selectedCustomer.id) return c;
        const newPts = Math.max(0, c.points - pointsActuallyUsed + pointsEarned);
        return { ...c, points: newPts, totalSpent: c.totalSpent + total };
      }));
    }

    setLastOrder(order);
    if (printReceipt) setShowReceipt(true);
    resetAll();
  };

  const custFiltered = (customers || []).filter(c =>
    c.name.toLowerCase().includes(customerSearch.toLowerCase()) || c.phone.includes(customerSearch)
  ).slice(0, 6);

  return (
    <div className="flex gap-4 h-[calc(100vh-80px)]" style={{ minHeight: 600 }}>
      {/* ── LEFT: Product grid ── */}
      <div className="flex-1 flex flex-col gap-3 overflow-hidden">
        <div className="flex items-center justify-between">
          <h1 className="text-gray-900 text-xl font-bold">Bán hàng (POS)</h1>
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
              {showCustomerPicker && customerSearch && (
                <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-xl shadow-xl z-30 mt-1 overflow-hidden">
                  {custFiltered.length === 0 ? (
                    <div className="px-3 py-2 text-xs text-gray-400">Không tìm thấy khách hàng</div>
                  ) : (
                    custFiltered.map(c => {
                      const tier = computeTier(c.points);
                      const tm = LOYALTY.tiers[tier];
                      return (
                        <button key={c.id} onClick={() => { setSelectedCustomer(c); setCustomerSearch(""); setShowCustomerPicker(false); }}
                          className="w-full px-3 py-2.5 flex items-center gap-2 hover:bg-emerald-50 text-left border-b border-gray-50 last:border-0">
                          <span className="text-lg">{tm.icon}</span>
                          <div className="flex-1">
                            <div className="text-xs font-bold text-gray-800">{c.name}</div>
                            <div className="text-xs text-gray-400">{c.phone} · <span style={{ color: tm.color }}>{tm.label}</span></div>
                          </div>
                          <div className="text-xs font-bold text-emerald-600">{c.points.toLocaleString()}đ</div>
                        </button>
                      );
                    })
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

          {/* Checkout buttons */}
          <div className="px-3 pb-3 flex gap-2">
            <button onClick={() => checkout(false)} disabled={cart.length === 0}
              className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl text-sm font-bold hover:bg-gray-200 disabled:opacity-40 active:scale-95 transition-all">
              ✓ Thanh toán
            </button>
            <button onClick={() => checkout(true)} disabled={cart.length === 0}
              className="flex-1 py-3 bg-emerald-500 text-white rounded-xl text-sm font-bold hover:bg-emerald-600 disabled:opacity-40 active:scale-95 transition-all shadow-md">
              🖨️ In bill
            </button>
          </div>
        </div>
      </div>

      {showReceipt && lastOrder && <ReceiptModal order={lastOrder} onClose={() => setShowReceipt(false)} />}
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
      if (next === selUser.pin) {
        AUTH_STORE.currentUser = selUser;
        onLogin(selUser);
      } else {
        setErr("PIN không đúng, thử lại");
        setTimeout(() => { setPin(""); setErr(""); }, 1200);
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
          <div className="text-2xl font-black text-gray-900">TạpHóa Pro</div>
          <div className="text-sm text-gray-400">Chọn tài khoản để đăng nhập</div>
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


// ===================== PRODUCTS =====================
function Products({ products, setProducts, currentUser }) {
  const perms = currentUser ? ROLES[currentUser.role]?.products : ROLES.staff.products;
  const role  = currentUser ? ROLES[currentUser.role] : ROLES.staff;
  const [search, setSearch]         = useState("");
  const [editModal, setEditModal]   = useState(null);
  const [addModal, setAddModal]     = useState(false);
  const [restockModal, setRestockModal] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [form, setForm] = useState({ name:"", price:"", cost:"", stock:"", category:"", unit:"cái", barcode:"" });

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  const saveProduct = () => {
    if (!form.name || !form.price) return;
    if (editModal) {
      setProducts(prev => prev.map(p => p.id === editModal.id ? { ...p, ...form, price:+form.price, cost:+form.cost, stock:+form.stock } : p));
      setEditModal(null);
    } else {
      setProducts(prev => [...prev, { ...form, id:Date.now(), price:+form.price, cost:+form.cost, stock:+form.stock }]);
      setAddModal(false);
    }
    setForm({ name:"", price:"", cost:"", stock:"", category:"", unit:"cái", barcode:"" });
  };

  const openEdit = (p) => {
    if (!perms.edit) return;
    setForm({ ...p, price:String(p.price), cost:String(p.cost), stock:String(p.stock) });
    setEditModal(p);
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
        {perms.add ? (
          <button onClick={() => { setForm({name:"",price:"",cost:"",stock:"",category:"",unit:"cái",barcode:""}); setAddModal(true); }}
            className="flex items-center gap-2 bg-emerald-500 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-emerald-600 active:scale-95 transition-all">
            <Icon d={icons.plus} size={16} />Thêm sản phẩm
          </button>
        ) : (
          <div className="flex items-center gap-1.5 text-xs text-gray-400 bg-gray-100 px-3 py-2 rounded-xl">
            <Icon d={icons.lock} size={13} /> Không có quyền thêm sản phẩm
          </div>
        )}
      </div>

      {/* Search */}
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2"><Icon d={icons.search} size={14} /></div>
        <input value={search} onChange={e => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm outline-none focus:border-emerald-400"
          placeholder="Tìm sản phẩm..." />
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
                    {perms.restock && (
                      <button onClick={() => setRestockModal(p)}
                        className="p-1.5 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors" title="Nhập kho">
                        <Icon d={icons.upload} size={14} />
                      </button>
                    )}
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
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-96 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="font-bold text-gray-800">{editModal ? "Chỉnh sửa sản phẩm" : "Thêm sản phẩm mới"}</div>
              <button onClick={() => { setEditModal(null); setAddModal(false); }} className="text-gray-400 hover:text-gray-600"><Icon d={icons.x} size={18} /></button>
            </div>
            <div className="space-y-3">
              {[["name","Tên sản phẩm","text"],["price","Giá bán (₫)","number"],
                ...(perms.viewCost ? [["cost","Giá vốn (₫)","number"]] : []),
                ["stock","Tồn kho","number"],["category","Danh mục","text"],["unit","Đơn vị","text"],["barcode","Mã vạch","text"]
              ].map(([key,label,type])=>(
                <div key={key}>
                  <label className="text-xs font-medium text-gray-600 mb-1 block">{label}</label>
                  <input type={type} value={form[key]||""} onChange={e=>setForm(f=>({...f,[key]:e.target.value}))}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:border-emerald-400" />
                </div>
              ))}
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={() => { setEditModal(null); setAddModal(false); }} className="flex-1 py-2.5 border border-gray-200 text-gray-600 rounded-xl text-sm font-medium">Hủy</button>
              <button onClick={saveProduct} className="flex-1 py-2.5 bg-emerald-500 text-white rounded-xl text-sm font-bold active:scale-95">Lưu</button>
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
  const [editTier, setEditTier] = useState(null); // tier id being edited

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
    setCustomers(prev => [...prev, {
      id: newId, name: addForm.name, phone: addForm.phone,
      points: 0, totalSpent: 0, joinDate: new Date().toISOString(), tier: "bronze",
      qaCode: genQACode(newId),
    }]);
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
            {[["list","👥 DS"],["rules","⚙️ Tích điểm"],["tiers","🏅 Hạng thành viên"],["stats","📊 Thống kê"]].map(([v,l]) => (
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
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden">
              {/* Hero */}
              <div style={{ background: `linear-gradient(135deg, ${tm.color}33, ${tm.color}11)`, borderBottom: `3px solid ${tm.color}` }}
                className="px-5 pt-6 pb-4">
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

                {/* Progress to next */}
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
                  <div className="mt-3 text-center text-xs font-bold" style={{ color: tm.color }}>
                    🏆 Hạng cao nhất — không giới hạn ưu đãi!
                  </div>
                )}
              </div>

              <div className="p-5 space-y-4">
                {/* Points & Redeem */}
                <div className="grid grid-cols-2 gap-3">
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

                {/* Current benefits */}
                <div className="rounded-xl overflow-hidden border border-gray-100">
                  <div className="px-3 py-2 text-xs font-bold text-white" style={{ background: tm.color }}>
                    {tm.icon} Ưu đãi hạng {tm.label}
                  </div>
                  <div className="divide-y divide-gray-50">
                    {[
                      { icon: "💲", label: "Giảm giá mỗi đơn", value: tm.discountPct > 0 ? `-${tm.discountPct}%` : "Không có", active: tm.discountPct > 0 },
                      { icon: "⭐", label: "Điểm thưởng thêm", value: tm.bonusPointPct > 0 ? `+${tm.bonusPointPct}%` : "Không có", active: tm.bonusPointPct > 0 },
                      { icon: "🎂", label: "Điểm sinh nhật", value: tm.birthdayBonus > 0 ? `+${tm.birthdayBonus} điểm` : "Không có", active: tm.birthdayBonus > 0 },
                      { icon: "🚚", label: "Miễn phí ship", value: tm.freeShipping ? "Có" : "Không có", active: tm.freeShipping },
                      { icon: "🎁", label: "Quà tặng VIP", value: tm.specialGift ? "Có" : "Không có", active: tm.specialGift },
                    ].map(b => (
                      <div key={b.label} className="flex items-center justify-between px-3 py-2">
                        <div className="flex items-center gap-2 text-xs text-gray-600">
                          <span>{b.icon}</span><span>{b.label}</span>
                        </div>
                        <span className="text-xs font-bold" style={{ color: b.active ? tm.color : "#9ca3af" }}>
                          {b.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* QA Code card */}
                <div className="rounded-xl overflow-hidden border-2" style={{ borderColor: tm.color + "44" }}>
                  <div className="px-3 py-2 flex items-center justify-between" style={{ background: tm.bg }}>
                    <span className="text-xs font-bold" style={{ color: tm.color }}>📱 Mã QA — Thẻ thành viên số</span>
                    <span className="text-xs text-gray-400">Quét để nhận ưu đãi</span>
                  </div>
                  <div className="p-3 flex items-center gap-3 bg-white">
                    <div className="shrink-0 bg-white rounded-xl p-1.5 shadow-md border border-gray-100">
                      <QRCanvas value={c.qaCode || genQACode(c.id)} size={72} fgColor={tm.color} />
                    </div>
                    <div className="flex-1">
                      <div className="font-black text-2xl tracking-widest" style={{ color: tm.color }}>{c.qaCode || genQACode(c.id)}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{c.name} · {tm.icon} {tm.label}</div>
                      <div className="text-xs text-gray-400 mt-1">Xuất trình mã này tại quầy hoặc khi đặt Zalo để áp dụng ưu đãi thành viên tự động</div>
                    </div>
                  </div>
                </div>

                {/* Adjust points */}
                {perms.editPoints ? (
                <div className="bg-gray-50 rounded-xl p-3">
                  <div className="text-xs font-bold text-gray-700 mb-2">✏️ Điều chỉnh điểm thủ công</div>
                  <div className="flex gap-2">
                    <button onClick={() => { adjustPoints(c.id, -10); setDetailModal(prev => ({ ...prev, points: Math.max(0, prev.points - 10) })); }}
                      className="flex-1 py-2 bg-red-100 text-red-600 text-xs font-bold rounded-xl hover:bg-red-200 transition-colors">-10 điểm</button>
                    <button onClick={() => { adjustPoints(c.id, -50); setDetailModal(prev => ({ ...prev, points: Math.max(0, prev.points - 50) })); }}
                      className="flex-1 py-2 bg-red-100 text-red-600 text-xs font-bold rounded-xl hover:bg-red-200 transition-colors">-50 điểm</button>
                    <button onClick={() => { adjustPoints(c.id, 50); setDetailModal(prev => ({ ...prev, points: prev.points + 50 })); }}
                      className="flex-1 py-2 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-xl hover:bg-emerald-200 transition-colors">+50 điểm</button>
                    <button onClick={() => { adjustPoints(c.id, 100); setDetailModal(prev => ({ ...prev, points: prev.points + 100 })); }}
                      className="flex-1 py-2 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-xl hover:bg-emerald-200 transition-colors">+100 điểm</button>
                  </div>
                </div>
              ) : (
                <div className="bg-gray-50 rounded-xl p-3 flex items-center gap-2 text-xs text-gray-400">
                  <Icon d={icons.lock} size={14} />
                  <span>Quyền <strong>{role.label}</strong> không được điều chỉnh điểm thủ công</span>
                </div>
              )}
                <div className="flex gap-2 mt-2">
                  {perms.delete && (
                    <button onClick={() => { setCustomers(prev => prev.filter(x => x.id !== c.id)); setDetailModal(null); }}
                      className="flex-1 py-2.5 bg-red-100 text-red-600 text-sm rounded-xl font-bold hover:bg-red-200 transition-colors active:scale-95">
                      🗑️ Xóa KH
                    </button>
                  )}
                  <button onClick={() => setDetailModal(null)}
                    className="flex-1 py-2.5 bg-gray-100 text-gray-700 text-sm rounded-xl font-medium hover:bg-gray-200 transition-colors">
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
function ZaloOrders({ onlineOrders, setOnlineOrders, customers, setCustomers }) {
  const statusLabel = { new: "🆕 Mới", confirmed: "✅ Xác nhận", preparing: "📦 Chuẩn bị", delivered: "🚚 Đã giao", cancelled: "❌ Hủy" };
  const statusColor = { new: "blue", confirmed: "green", preparing: "amber", delivered: "gray", cancelled: "red" };
  const [payPanel, setPayPanel] = useState(null);   // order id being paid

  const updateStatus = (id, status) => setOnlineOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));

  // ── Loyalty helpers (same as POS) ──
  const LOYALTY = DEFAULT_LOYALTY;
  const TIER_ORDER_Z = ["bronze","silver","gold","platinum"];
  const computeTier = (pts) => {
    for (let i = TIER_ORDER_Z.length-1; i >= 0; i--) if (pts >= LOYALTY.tiers[TIER_ORDER_Z[i]].minPoints) return TIER_ORDER_Z[i];
    return "bronze";
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h1 className="text-gray-900 text-xl font-bold">Đơn hàng Zalo ({onlineOrders.length})</h1>
        <div className="text-xs text-gray-500 bg-blue-50 border border-blue-100 rounded-xl px-3 py-1.5">
          💡 Nhấn <strong>Thanh toán</strong> để áp ưu đãi thành viên, điểm và khuyến mãi trước khi giao
        </div>
      </div>

      <div className="space-y-3">
        {onlineOrders.map(order => (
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
    </div>
  );
}

// ── Sub-component: single Zalo order card with integrated payment panel ──
function ZaloOrderCard({ order, statusLabel, statusColor, updateStatus, customers, setCustomers, computeTier, LOYALTY, payPanel, setPayPanel, setOnlineOrders }) {
  const isOpen = payPanel === order.id;

  // Payment panel state (only relevant when open)
  const [qaInput, setQaInput]       = useState("");
  const [linkedCust, setLinkedCust] = useState(null);
  const [qaError, setQaError]       = useState("");
  const [discountMode, setDiscountMode] = useState("none");
  const [discountPct, setDiscountPct]   = useState(0);
  const [discountFixed, setDiscountFixed] = useState("");
  const [promoCode, setPromoCode]   = useState("");
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState("");
  const [pointsToUse, setPointsToUse]   = useState(0);
  const [confirmed, setConfirmed]   = useState(false);

  const subtotal = order.items.reduce((s, i) => s + i.price * i.qty, 0);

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
    // Update order
    setOnlineOrders(prev => prev.map(o => o.id === order.id ? {
      ...o, status: "delivered",
      finalTotal, totalDiscount,
      discounts: { tier: tierDiscount, manual: manualDiscount, promo: promoDiscount, points: pointsDiscount },
      linkedCustomer: linkedCust ? { ...linkedCust } : null,
      pointsEarned: linkedCust ? pointsEarned : 0,
      pointsUsed: pointsActuallyUsed,
      promoApplied: appliedPromo?.code || null,
    } : o));
    // Update customer points
    if (linkedCust && setCustomers) {
      setCustomers(prev => prev.map(c => {
        if (c.id !== linkedCust.id) return c;
        const newPts = Math.max(0, c.points - pointsActuallyUsed + pointsEarned);
        return { ...c, points: newPts, totalSpent: c.totalSpent + finalTotal };
      }));
    }
    setConfirmed(true);
    setTimeout(() => { setPayPanel(null); setConfirmed(false); }, 2500);
  };

  const alreadyPaid = order.status === "delivered" || order.status === "cancelled";

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      {/* Order header */}
      <div className="p-4 pb-3">
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="font-bold text-gray-800">#{order.id} · {order.customer}</div>
            <div className="text-xs text-gray-400">{order.phone} · {new Date(order.created).toLocaleString("vi-VN")}</div>
            {order.note && <div className="text-xs text-amber-600 mt-0.5">📝 {order.note}</div>}
          </div>
          <div className="flex flex-col items-end gap-1">
            <Badge label={statusLabel[order.status]} color={statusColor[order.status]} />
            {order.linkedCustomer && (
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                {LOYALTY.tiers[computeTier(order.linkedCustomer.points)]?.icon} {order.linkedCustomer.name}
              </span>
            )}
          </div>
        </div>

        {/* Items */}
        <div className="space-y-1 mb-3">
          {order.items.map((item, i) => (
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
            {order.status === "new" && <button onClick={() => updateStatus(order.id, "confirmed")} className="px-3 py-1.5 bg-emerald-500 text-white text-xs font-bold rounded-lg active:scale-95">Xác nhận</button>}
            {order.status === "confirmed" && <button onClick={() => updateStatus(order.id, "preparing")} className="px-3 py-1.5 bg-blue-500 text-white text-xs font-bold rounded-lg active:scale-95">Chuẩn bị</button>}
            {order.status === "preparing" && (
              <button onClick={() => setPayPanel(isOpen ? null : order.id)}
                className="px-3 py-1.5 text-xs font-bold rounded-lg active:scale-95 border-2 transition-all"
                style={{ borderColor: "#10b981", background: isOpen ? "#10b981" : "white", color: isOpen ? "white" : "#10b981" }}>
                💳 Thanh toán
              </button>
            )}
            {order.status === "preparing" && <button onClick={() => updateStatus(order.id, "delivered")} className="px-3 py-1.5 bg-purple-500 text-white text-xs font-bold rounded-lg active:scale-95">Giao nhanh</button>}
            {!alreadyPaid && (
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
                    <QRCanvas value={linkedCust.qaCode || genQACode(linkedCust.id)} size={44} fgColor={LOYALTY.tiers[custTier]?.color || "#10b981"} />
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

              {/* Confirm button */}
              <button onClick={confirmPayment}
                className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-base rounded-2xl shadow-lg active:scale-95 transition-all">
                ✅ Xác nhận thanh toán · {fmt(finalTotal)}
              </button>
              <button onClick={() => setPayPanel(null)}
                className="w-full py-2 bg-gray-100 text-gray-600 text-sm rounded-xl hover:bg-gray-200 transition-colors">
                Đóng
              </button>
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

  // Live clock for flash-sale countdowns
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  // Keep PROMOS_STORE in sync whenever promos state changes
  useEffect(() => { PROMOS_STORE.list = promos; }, [promos]);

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
            {[["promos","🏷️ Mã KM"],["send","📣 Gửi KM"],["log","📋 Lịch sử"]].map(([v,l]) => (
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

                  <div className="px-3 py-2 border-t border-gray-100 flex gap-1.5">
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
              );
            })}
          </div>

          {/* QR Zalo */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-5">
            <div className="bg-white rounded-xl p-2 shadow-md border border-gray-100 shrink-0">
              <QRCanvas value="https://zalo.me/0984812678" size={96} fgColor="#0068ff" />
            </div>
            <div>
              <div className="font-bold text-gray-800 mb-1">QR Zalo OA</div>
              <div className="text-xs text-gray-500 leading-relaxed">Khách quét mã này để theo dõi Zalo OA và nhận thông báo khuyến mãi tự động. Đặt QR tại quầy thu ngân hoặc in lên bao bì.</div>
            </div>
          </div>
        </div>
      )}

      {/* ══ TAB: GỬI KHUYẾN MÃI ══ */}
      {tab === "send" && (
        <div className="space-y-4">
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 text-xs text-blue-700">
            💡 Chọn chương trình khuyến mãi và nhóm khách hàng mục tiêu để gửi thông báo cá nhân hóa qua Zalo / SMS.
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
  const [selectedTiers, setSelectedTiers] = useState(promo.tierRequired ? [promo.tierRequired] : []);
  const [minSpend, setMinSpend] = useState(0);
  const [channel, setChannel] = useState("zalo");
  const [message, setMessage] = useState(
    `🎉 Ưu đãi đặc biệt dành riêng cho bạn!\nDùng mã: ${promo.code}\n${promo.name}\n${promo.desc || ""}\nÁp dụng tại TạpHóa Pro ngay hôm nay!`
  );
  const [sent, setSent] = useState(false);

  const toggleTier = (t) => setSelectedTiers(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]);

  const recipients = customers.filter(c => {
    const tier = computeTier(c.points);
    if (selectedTiers.length > 0 && !selectedTiers.includes(tier)) return false;
    if (minSpend > 0 && c.totalSpent < minSpend) return false;
    return true;
  });

  const handleSend = () => {
    setSent(true);
    setTimeout(() => {
      onSend({ promoId: promo.id, promoName: promo.name, promoCode: promo.code, targetTiers: selectedTiers, minSpend, channel, message });
      setSent(false);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
        {/* Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100 flex items-center justify-between">
          <div>
            <div className="font-bold text-gray-800 flex items-center gap-2">
              <Icon d={icons.send} size={16} /> Gửi chiến dịch · <span className="font-mono text-emerald-700">{promo.code}</span>
            </div>
            <div className="text-xs text-gray-500 mt-0.5">{promo.name}</div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><Icon d={icons.x} size={18} /></button>
        </div>

        <div className="p-5 space-y-5 max-h-[75vh] overflow-y-auto">
          {sent ? (
            <div className="text-center py-12 space-y-3">
              <div className="text-6xl animate-bounce">🚀</div>
              <div className="font-black text-xl text-emerald-600">Đang gửi...</div>
              <div className="text-sm text-gray-500">{recipients.length} tin nhắn được chuẩn bị gửi đi</div>
            </div>
          ) : (
            <>
              {/* Step 1: Target */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-black">1</div>
                  <span className="font-bold text-gray-800 text-sm">Chọn nhóm khách hàng mục tiêu</span>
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

              {/* Step 2: Channel */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-black">2</div>
                  <span className="font-bold text-gray-800 text-sm">Kênh gửi</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id:"zalo", icon:"💬", label:"Zalo OA",  desc:"Tin nhắn Zalo" },
                    { id:"sms",  icon:"📱", label:"SMS",      desc:"Tin nhắn SMS"  },
                    { id:"app",  icon:"🔔", label:"Thông báo",desc:"In-app push"   },
                  ].map(ch => (
                    <button key={ch.id} onClick={() => setChannel(ch.id)}
                      className={`rounded-xl border-2 p-3 text-center transition-all active:scale-95 ${channel === ch.id ? "border-blue-500 bg-blue-50" : "border-gray-200 bg-white"}`}>
                      <div className="text-2xl mb-1">{ch.icon}</div>
                      <div className="text-xs font-bold text-gray-700">{ch.label}</div>
                      <div className="text-xs text-gray-400">{ch.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Message */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs font-black">3</div>
                  <span className="font-bold text-gray-800 text-sm">Nội dung tin nhắn</span>
                </div>
                <textarea value={message} onChange={e => setMessage(e.target.value)} rows={5}
                  className="w-full px-3 py-2.5 border-2 border-gray-200 rounded-xl text-sm outline-none focus:border-blue-400 resize-none font-sans"
                  placeholder="Nhập nội dung tin nhắn..." />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>{message.length} ký tự</span>
                  <button onClick={() => setMessage(`🎉 Ưu đãi đặc biệt dành riêng cho bạn!\nDùng mã: ${promo.code}\n${promo.name}\nÁp dụng tại TạpHóa Pro ngay hôm nay!`)}
                    className="text-blue-500 hover:text-blue-700">Đặt lại mặc định</button>
                </div>
              </div>

              {/* Send button */}
              <button onClick={handleSend} disabled={recipients.length === 0}
                className="w-full py-3.5 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 disabled:opacity-40 text-white font-black text-base rounded-2xl shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2">
                <Icon d={icons.send} size={18} />
                Gửi đến {recipients.length} khách hàng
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
  const now = new Date();

  // ── All orders from both POS + Zalo (delivered) ──
  const allOrders = [
    ...orders,
    ...(onlineOrders || []).filter(o => o.status === "delivered").map(o => ({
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

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h1 className="text-gray-900 text-xl font-bold">Báo cáo & Phân tích</h1>
          <p className="text-gray-400 text-sm">{allOrders.length.toLocaleString()} đơn hàng · {(customers||[]).length} khách hàng</p>
        </div>
        <div className="flex gap-0.5 bg-gray-100 p-1 rounded-xl">
          {[["revenue","📈 Doanh thu"],["products","📦 Sản phẩm"],["customers","👥 Lịch sử KH"],["promos","🏷️ Tổng hợp KM"]].map(([v,l])=>(
            <button key={v} onClick={()=>setTab(v)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${tab===v?"bg-white text-gray-800 shadow-sm":"text-gray-500 hover:text-gray-700"}`}>
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* ══ TAB: DOANH THU ══ */}
      {tab === "revenue" && (
        <div className="space-y-4">
          {/* Period selector */}
          <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit">
            {[["today","Hôm nay"],["week","7 ngày"],["month","Tháng này"],["all","Tất cả"]].map(([v,l])=>(
              <button key={v} onClick={()=>setRevPeriod(v)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${revPeriod===v?"bg-white text-gray-800 shadow-sm":"text-gray-500 hover:text-gray-700"}`}>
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
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${aggMode===v?"bg-emerald-500 text-white shadow-sm":"text-gray-500 hover:text-gray-700"}`}>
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
                  className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-all ${sortProd===v?"bg-white text-gray-800 shadow-sm":"text-gray-400"}`}>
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
                    <div className={`text-xs font-bold ${isActive?"text-emerald-600":"text-gray-400"}`}>{p.label}</div>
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
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black text-white ${i===0?"bg-yellow-400":i===1?"bg-gray-400":i===2?"bg-amber-600":"bg-gray-200 !text-gray-500"}`}>
                              {i+1}
                            </div>
                          </td>
                          <td className="px-3 py-2.5 font-semibold text-gray-800 max-w-[160px] truncate">{p.name}</td>
                          <td className="px-3 py-2.5 text-xs text-gray-500">{p.category||"—"}</td>
                          <td className="px-3 py-2.5 font-bold text-blue-600">{p.qty.toLocaleString()}</td>
                          <td className="px-3 py-2.5 font-bold text-emerald-600">{fmt(p.revenue)}</td>
                          <td className="px-3 py-2.5 text-gray-500">{fmt(Math.round(p.cost))}</td>
                          <td className="px-3 py-2.5">
                            <span className={`font-bold text-xs ${margin>=30?"text-emerald-600":margin>=15?"text-amber-600":"text-red-500"}`}>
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
                    <span className={`text-gray-400 transition-transform ${isOpen?"rotate-180":""} ml-1`}>▼</span>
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
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${p.type==="percent"?"bg-purple-100 text-purple-700":p.type==="fixed"?"bg-blue-100 text-blue-700":"bg-emerald-100 text-emerald-700"}`}>
                          {p.type==="percent"?`-${p.value}%`:p.type==="fixed"?`-${fmt(p.value)}`:"Miễn ship"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <div className="w-16 bg-gray-100 rounded-full h-1.5 overflow-hidden">
                            <div className="h-full bg-emerald-400 rounded-full"
                              style={{width:`${Math.min(100, (p.usedCount / Math.max(...promoHistory.map(x=>x.usedCount),1))*100)}%`}} />
                          </div>
                          <span className="font-bold text-blue-600">{p.usedCount}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 font-bold text-red-500">{p.savedTotal > 0 ? fmt(p.savedTotal) : "—"}</td>
                      <td className="px-4 py-3 text-xs text-gray-400">
                        {p.lastUsed ? new Date(p.lastUsed).toLocaleDateString("vi-VN") : "Chưa dùng"}
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${p.active?"bg-emerald-100 text-emerald-700":"bg-gray-100 text-gray-500"}`}>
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
    </div>
  );
}


// ===================== APP MANAGER =====================
const BANK_INFO = { bank: "MBBank", account: "0984812678", owner: "TRIEU VAN THE", logo: "MB" };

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
    basePrice: 199000, price: 199000, period: "tháng", icon: "🚀",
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
    id: "lifetime", name: "Trọn đời", badge: "LIFETIME", badgeColor: "#f59e0b", price: 6999000, period: "một lần", icon: "👑",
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

// ── PaymentQRModal ──
function PaymentQRModal({ plan, onClose, onActivate }) {
  const amount = plan.price;
  const transferNote = `THPRO ${plan.id.toUpperCase()} ${BANK_INFO.account}`;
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
                <span className="text-white font-black text-xs">{BANK_INFO.logo}</span>
              </div>
              <div>
                <div className="text-sm font-bold text-gray-800">{BANK_INFO.bank}</div>
                <div className="text-xs text-gray-500">Quét QR để thanh toán tự động</div>
              </div>
            </div>
            <div className="flex justify-center mb-3">
              <div className="bg-white rounded-2xl p-3 shadow-md border border-gray-100 relative">
                <QRCanvas value={`2|99|${BANK_INFO.account}|${BANK_INFO.owner}|${transferNote}|0|0|${amount}`} size={160} fgColor="#1e3a5f" bgColor="#ffffff" />
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center shadow-md border-2 border-white">
                    <span className="text-white font-black text-xs">{BANK_INFO.logo}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center text-xs text-gray-400">Mở app MBBank → Quét QR → Xác nhận</div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 space-y-2">
            <div className="text-xs font-bold text-blue-800">🏦 Thông tin chuyển khoản thủ công</div>
            {[
              { label: "Ngân hàng", value: "MBBank (MB)" },
              { label: "Số tài khoản", value: BANK_INFO.account, field: "stk" },
              { label: "Chủ tài khoản", value: "TRIỆU VĂN THẾ", field: "name" },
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
  const [step, setStep] = useState("upload"); // upload | verifying | success | failed
  const [imgFile, setImgFile] = useState(null);
  const [imgPreview, setImgPreview] = useState(null);
  const [imgBase64, setImgBase64] = useState(null);
  const [verifyResult, setVerifyResult] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [activeCheckStep, setActiveCheckStep] = useState(-1);
  const [displayConfidence, setDisplayConfidence] = useState(0);
  const [autoCloseCount, setAutoCloseCount] = useState(3);
  const fileInputRef = useRef(null);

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
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 800,
          system: `Bạn là hệ thống xác minh thanh toán tự động cho phần mềm TạpHóa Pro.
Phân tích ảnh bill/screenshot giao dịch ngân hàng và kiểm tra tính hợp lệ.
Chỉ trả về JSON thuần túy, không có markdown, không có giải thích nào ngoài JSON.`,
          messages: [{
            role: "user",
            content: [
              { type: "image", source: { type: "base64", media_type: imgFile.type, data: imgBase64 } },
              {
                type: "text",
                text: `Phân tích chi tiết ảnh bill chuyển khoản này và xác minh các tiêu chí:
1. Số tiền phải khớp: ${plan.price.toLocaleString("vi-VN")}₫ (gói ${plan.name})
2. Ngân hàng nhận: MBBank (hoặc MB)
3. Số tài khoản nhận: ${BANK_INFO.account}
4. Trạng thái giao dịch: Thành công / Thành công / Success

Nếu ảnh không rõ, không phải bill ngân hàng, hoặc thông tin không khớp, hãy nói rõ lý do.

Trả về JSON với cấu trúc chính xác sau (không thêm text nào khác):
{
  "isValid": true,
  "confidence": 92,
  "detectedAmount": 99000,
  "detectedBank": "MBBank",
  "detectedAccount": "0984812678",
  "detectedDate": "04/03/2026 09:15",
  "detectedNote": "THPRO MEMBER 0984812678",
  "status": "SUCCESS",
  "reason": "Giao dịch hợp lệ, đúng số tiền và tài khoản nhận"
}`
              }
            ]
          }]
        })
      });

      const data = await resp.json();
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

            {/* ═══ UPLOAD ═══ */}
            {step === "upload" && (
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
                      { icon: "🏦", label: "Ngân hàng nhận", value: `MBBank · ${BANK_INFO.account}` },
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
                      "Nếu vẫn lỗi: gửi bill về Zalo " + BANK_INFO.account + " để kích hoạt thủ công (trong 2 giờ)",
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
function AppManager() {
  const [currentPlan, setCurrentPlan] = useState("trial");
  const [trialDaysLeft, setTrialDaysLeft] = useState(22);
  const [activationDate, setActivationDate] = useState(null);
  const [expiryDate, setExpiryDate] = useState(null);
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [payModal, setPayModal] = useState(null);
  const [activateModal, setActivateModal] = useState(null);
  const [activationLog, setActivationLog] = useState([]);
  const [toast, setToast] = useState(null);
  const [confetti, setConfetti] = useState(false);
  const [tab, setTab] = useState("plans");

  // Store info
  const [storeInfo, setStoreInfo] = useState({ ...DEFAULT_STORE_INFO });
  const [storeForm, setStoreForm] = useState({ ...DEFAULT_STORE_INFO });
  const [storeSaved, setStoreSaved] = useState(false);
  const [storeSection, setStoreSection] = useState("basic");
  const sf = (key, val) => setStoreForm(f => ({ ...f, [key]: val }));
  const saveStore = () => {
    setStoreInfo({ ...storeForm });
    setStoreInfoGlobal({ ...storeForm });
    setStoreSaved(true);
    setTimeout(() => setStoreSaved(false), 2500);
  };

  const current = PLANS.find(p => p.id === currentPlan);
  const lifetimeSavings = 199000 * 36 - 6999000;
  const daysRemaining = expiryDate ? Math.max(0, Math.ceil((expiryDate - new Date()) / 86400000)) : (trialDaysLeft || 0);
  const planMaxDays = currentPlan === "lifetime" ? null : currentPlan === "trial" ? 29 : (trialDaysLeft || 30);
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
          <p className="text-gray-500 text-sm">TạpHóa Pro · Phiên bản 1.0.0 "Bông Lúa"</p>
        </div>
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
          {[["plans","💳 Gói"],["store","🏪 Cửa hàng"],["status","📊 Trạng thái"],["support","🎧 Hỗ trợ"]].map(([v,l]) => (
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
              {currentPlan === "lifetime" ? "⭐ Trọn đời · Không giới hạn thời gian"
                : `⏳ Còn ${daysRemaining} ngày · Hết hạn ${expiryDate ? expiryDate.toLocaleDateString("vi-VN") : new Date(Date.now()+(trialDaysLeft||22)*86400000).toLocaleDateString("vi-VN")}`}
            </div>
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

          {/* ── Billing cycle selector ── */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            <div className="px-4 py-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
              <span className="text-sm font-bold text-gray-800">Chu kỳ thanh toán</span>
              <span className="text-xs text-emerald-600 font-semibold">Thanh toán dài hơn = Giảm giá nhiều hơn</span>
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
                      <span className="font-black text-amber-600">6,999k</span>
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
                {[["phone","Số điện thoại"],["address","Địa chỉ"],["email","Email"],["website","Website"],["zalo","Zalo"],["taxCode","Mã số thuế / Ghi chú thuế"]].map(([key,label]) => (
                  <div key={key}>
                    <label className="text-xs text-gray-500 font-medium mb-1.5 block">{label}</label>
                    <input value={storeForm[key] || ""} onChange={e => sf(key, e.target.value)}
                      className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-xl outline-none focus:border-emerald-400" />
                  </div>
                ))}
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
            <div className="flex gap-2 pt-2">
              <button onClick={() => setStoreForm({...storeInfo})} className="flex-1 py-2.5 border border-gray-200 text-gray-600 rounded-xl text-sm">Hủy thay đổi</button>
              <button onClick={saveStore} className="flex-1 py-2.5 bg-emerald-500 text-white rounded-xl text-sm font-bold">💾 Lưu thay đổi</button>
            </div>
          </div>
        </div>
      )}

      {/* ── STATUS TAB ── */}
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
              { icon:"🏦", title:"Thanh toán & kích hoạt", value:"MBBank · 0984812678", sub:"Gửi bill sau khi chuyển khoản" },
              { icon:"📍", title:"Phiên bản", value:"TạpHóa Pro v1.0.0", sub:'Bản "Bông Lúa" · 03/03/2026' },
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

      {/* Modals */}
      {payModal && (
        <PaymentQRModal plan={payModal} onClose={() => setPayModal(null)}
          onActivate={(plan) => { setPayModal(null); setActivateModal(plan); }} />
      )}
      {activateModal && (
        <ActivationModal plan={activateModal} onClose={() => setActivateModal(null)} onActivate={handleActivate} />
      )}
    </div>
  );
}

// ===================== APP =====================
export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [active, setActive]           = useState("dashboard");
  const [products, setProducts]       = useState(initialProducts);
  const [orders, setOrders]           = useState(generateOrders());
  const [customers, setCustomers]     = useState(initialCustomers);
  const [onlineOrders, setOnlineOrders] = useState(initialOnlineOrders);

  if (!currentUser) {
    return <LoginScreen onLogin={u => setCurrentUser(u)} />;
  }

  const role = ROLES[currentUser.role];

  const pages = {
    dashboard:  <Dashboard products={products} orders={orders} customers={customers} />,
    pos:        <POS products={products} setProducts={setProducts} orders={orders} setOrders={setOrders} customers={customers} setCustomers={setCustomers} />,
    products:   <Products products={products} setProducts={setProducts} currentUser={currentUser} />,
    orders:     <ZaloOrders onlineOrders={onlineOrders} setOnlineOrders={setOnlineOrders} customers={customers} setCustomers={setCustomers} />,
    customers:  <Customers customers={customers} setCustomers={setCustomers} currentUser={currentUser} />,
    promo:      <Promotions customers={customers} products={products} />,
    reports:    <Reports orders={orders} products={products} customers={customers} onlineOrders={onlineOrders} />,
    appmanager: <AppManager />,
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }} className="flex min-h-screen bg-gray-50">
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet" />
      <Sidebar active={active} setActive={setActive} />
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
