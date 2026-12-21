const s = String.fromCharCode(47);
const d = String.fromCharCode(46);
const phone = "6282172372400";

const wa = (msg) =>
  "https:" + s + s + "wa" + d + "me" + s + phone + "?text=" + encodeURIComponent(msg);

const mapUrl =
  "https:" + s + s + "www" + d + "google" + d + "com" + s + "maps" + s + "search" + s +
  "?api=1&query=" + encodeURIComponent("Es Coklat Mas Lino Nangka Pekanbaru");

const moodList = [
  ["Choco", "#d97706", "#fde68a", "#120b08", "#7c2d12"],
  ["Caramel", "#f59e0b", "#fef08a", "#140d07", "#f59e0b"],
  ["Creamy", "#eab308", "#fef9c3", "#15110c", "#eab308"],
  ["Mocha", "#fb923c", "#fed7aa", "#110b09", "#c2410c"]
];

const mainActions = [
  [
    "Titip Pesan Take-Away Lebih Awal",
    "Kirim pesanan sebelum jalan, tinggal ambil di lokasi",
    "Halo Kak/Admin Es Coklat Mas Lino (Nangka), saya mau titip pesan take-away biar tidak antre lama.",
    true
  ],
  [
    "Minta Daftar Menu & Harga Terbaru",
    "Cek pilihan es coklat, mie kuah creamy, dan bundling",
    "Halo Kak/Admin Es Coklat Mas Lino (Nangka), boleh kirim daftar menu dan harga terbarunya?",
    false
  ],
  [
    "Cek Kondisi Antrean Saat Ini",
    "Tanya estimasi waktu siap sebelum mampir ke Nangka",
    "Halo Kak/Admin Es Coklat Mas Lino (Nangka), sekarang antreannya sedang ramai atau aman?",
    false
  ]
];

const menuTabs = {
  "Es Coklat": [
    ["Es Coklat Signature", "Menu andalan kental & segar favorit pengunjung", "Pesan"],
    ["Es Coklat + Roti", "Paduan klasik untuk teman santai sore & malam", "Pesan"],
    ["Cek Pilihan Ukuran / Topping", "Tanya varian porsi dan tambahan yang tersedia", "Tanya"]
  ],
  "Mie Kuah": [
    ["Mie Kuah Creamy", "Gurih, lembut, dan banyak disukai di ulasan Maps", "Pesan"],
    ["Atur Level Pedas", "Sesuaikan tingkat pedas saat titip pesan WA", "Pesan"],
    ["Cek Topping Tambahan", "Tanyakan ketersediaan topping hari ini", "Tanya"]
  ],
  Bundling: [
    ["Paket Es Coklat + Mie Kuah", "Kombo favorit sekali pesan untuk makan & minum", "Tanya"],
    ["Pesanan Rombongan / Kantor", "Titip banyak porsi lebih awal agar disiapkan", "Pesan"],
    ["Promo Hari Ini", "Tanyakan paket hemat yang sedang berlaku", "Cek"]
  ],
  Info: [
    ["Lokasi Cabang Nangka", "Buka titik navigasi Google Maps langsung", "Maps"],
    ["Jam Buka & Tutup", "Pastikan jam operasional sebelum berangkat", "Tanya"],
    ["Ulasan Pengunjung", "Lihat 168 ulasan pembeli di Google Maps", "Maps"]
  ]
};
const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};

const fx = document.getElementById("fx");
[
  "width:270px;height:270px;background:#b45309;top:-60px;left:-60px",
  "width:250px;height:250px;background:#78350f;bottom:40px;right:-60px;animation-delay:-5s"
].forEach((css) => {
  const orb = el("div", "orb");
  orb.style.cssText = css;
  fx.appendChild(orb);
});

for (let i = 0; i < 16; i += 1) {
  const sp = el("span", "sp");
  sp.style.left = (i * 6.4) + "%";
  sp.style.animationDuration = (8 + (i % 6) * 2) + "s";
  sp.style.animationDelay = (-i * 0.9) + "s";
  fx.appendChild(sp);
}

const app = document.getElementById("app");
const addPop = (node, idx) => {
  node.classList.add("pop");
  node.style.animationDelay = (idx * 0.06) + "s";
  app.appendChild(node);
};

const hero = el("section", "hero");
const cup = el("div", "cup");
cup.appendChild(el("b", "", "ML"));

const live = el("div", "live");
live.append(el("span", "dot"), "Jalur Titip Pesan Take-Away Aktif");

const stats = el("div", "stats");
[["4,3", "Rating Maps"], ["168", "Ulasan Pembeli"], ["1 Klik", "Pesan Awal"]].forEach(([n, c]) => {
  const st = el("div", "stat");
  st.append(el("strong", "", n), el("span", "", c));
  stats.appendChild(st);
});

const qbar = el("div", "qbar");
[
  ["WA", "Pesan", wa("Halo Kak/Admin Es Coklat Mas Lino (Nangka), mau titip pesan take-away.")],
  ["MAPS", "Lokasi", mapUrl],
  ["CALL", "Telepon", "tel:+" + phone]
].forEach(([code, lbl, href]) => {
  const a = el("a", "qb press");
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.append(el("i", "", code), lbl);
  qbar.appendChild(a);
});

const cp = el("button", "qb press");
const cpTxt = el("span", "", "Salin");
cp.append(el("i", "", "LINK"), cpTxt);
cp.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    cpTxt.textContent = "Tersalin";
  } catch {
    cpTxt.textContent = "Siap";
  }
  setTimeout(() => { cpTxt.textContent = "Salin"; }, 1500);
});
qbar.appendChild(cp);

hero.append(
  cup,
  live,
  el("h1", "", "Es Coklat Mas Lino (Nangka)"),
  el("p", "sub", "Favorit warga Pekanbaru untuk es coklat kental dan mie kuah creamy. Cek daftar menu & titip pesan lebih awal via WhatsApp biar tidak antre lama."),
  stats,
  qbar
);
addPop(hero, 1);

const tick = el("div", "tick");
const run = "Rating 4,3 dari 168 ulasan Google Maps  •  Favorit: Es Coklat & Mie Kuah Creamy  •  Pesan take-away lebih awal via WA biar hemat waktu  •  ";
tick.appendChild(el("div", "", run + run));
addPop(tick, 2);

addPop(el("div", "lbl", "Pilih Nuansa Rasa"), 3);
const moods = el("div", "moods");
moodList.forEach(([name, ac, ac2, bg, sw], i) => {
  const b = el("button", i === 0 ? "mood press on" : "mood press");
  const dot = el("span");
  dot.style.background = sw;
  b.append(dot, name);
  b.addEventListener("click", () => {
    moods.querySelectorAll(".mood").forEach((m) => m.classList.remove("on"));
    b.classList.add("on");
    const r = document.documentElement.style;
    r.setProperty("--ac", ac);
    r.setProperty("--ac2", ac2);
    r.setProperty("--bg", bg);
  });
  moods.appendChild(b);
});
addPop(moods, 4);

addPop(el("div", "lbl", "Jalur Cepat Anti Antre"), 5);
mainActions.forEach(([t, sub, msg, pri], idx) => {
  const a = el("a", pri ? "btn pri press" : "btn press");
  a.href = wa(msg);
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  const box = el("div");
  box.append(el("strong", "", t), el("small", "", sub));
  a.append(box, el("span", "", "→"));
  addPop(a, 6 + idx);
});

addPop(el("div", "lbl", "Daftar Menu & Info"), 9);
const tabs = el("div", "tabs");
const panel = el("div", "panel");
const renderTab = (k) => {
  panel.innerHTML = "";
  menuTabs[k].forEach(([h, p, cta]) => {
    const c = el("div", "card press");
    const info = el("div");
    info.append(el("h4", "", h), el("p", "", p));
    const link = el("a", "mini press", cta);
    link.href = cta === "Maps" ? mapUrl : wa("Halo Kak/Admin Es Coklat Mas Lino (Nangka), mau tanya/pesan: " + h + ".");
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    c.append(info, link);
    panel.appendChild(c);
  });
};

Object.keys(menuTabs).forEach((k, i) => {
  const b = el("button", i === 0 ? "tb press on" : "tb press", k);
  b.addEventListener("click", () => {
    tabs.querySelectorAll(".tb").forEach((x) => x.classList.remove("on"));
    b.classList.add("on");
    renderTab(k);
  });
  tabs.appendChild(b);
});
renderTab("Es Coklat");
addPop(tabs, 10);
addPop(panel, 11);

addPop(el("div", "lbl", "Rakit Pesan Take-Away"), 12);
const builder = el("div", "panel-box");
let pickMenu = "Es Coklat";
let pickAmbil = "15 Menit Lagi";
const rowMenu = el("div", "pills");
const rowAmbil = el("div", "pills");
const sum = el("div", "summary");
const sendBuild = el("a", "btn pri press");
sendBuild.target = "_blank";
sendBuild.rel = "noopener noreferrer";
const sbTxt = el("div");
sbTxt.append(el("strong", "", "Kirim Titip Pesan ke WA"), el("small", "", "Format pesanan otomatis siap dikirim"));
sendBuild.append(sbTxt, el("span", "", "→"));

const syncBuild = () => {
  const txt = "Halo Kak/Admin Es Coklat Mas Lino (Nangka), saya mau titip pesan take-away " + pickMenu + ", rencana diambil sekitar " + pickAmbil + ". Apakah bisa disiapkan?";
  sum.textContent = "Draf pesan: \"" + txt + "\"";
  sendBuild.href = wa(txt);
};

["Es Coklat", "Mie Kuah Creamy", "Paket Bundling"].forEach((mName, i) => {
  const p = el("button", i === 0 ? "pill press on" : "pill press", mName);
  p.addEventListener("click", () => {
    rowMenu.querySelectorAll(".pill").forEach((x) => x.classList.remove("on"));
    p.classList.add("on");
    pickMenu = mName;
    syncBuild();
  });
  rowMenu.appendChild(p);
});

["15 Menit Lagi", "30 Menit Lagi", "Malam Ini"].forEach((tName, i) => {
  const p = el("button", i === 0 ? "pill press on" : "pill press", tName);
  p.addEventListener("click", () => {
    rowAmbil.querySelectorAll(".pill").forEach((x) => x.classList.remove("on"));
    p.classList.add("on");
    pickAmbil = tName;
    syncBuild();
  });
  rowAmbil.appendChild(p);
});

syncBuild();
builder.append(rowMenu, rowAmbil, sum, sendBuild);
addPop(builder, 13);

const g2 = el("div", "grid-2");
[
  ["168 Ulasan Google Maps", "Rating 4,3 dari pengunjung", mapUrl],
  ["Rute ke Jl. Nangka", "Buka navigasi Maps", mapUrl],
  ["Tanya Pembayaran", "Info QRIS atau tunai di lokasi", wa("Halo Es Coklat Mas Lino (Nangka), apakah tersedia pembayaran QRIS?")],
  ["Pesanan Acara", "Tanya order jumlah banyak", wa("Halo Es Coklat Mas Lino (Nangka), mau tanya pemesanan jumlah banyak.")]
].forEach(([t, sub, url]) => {
  const tile = el("a", "tile press");
  tile.href = url;
  tile.target = "_blank";
  tile.rel = "noopener noreferrer";
  tile.append(el("strong", "", t), el("small", "", sub));
  g2.appendChild(tile);
});
addPop(g2, 14);
addPop(el("div", "ft", "Contoh Konsep Link Bio oleh Soulmate Web Studio • Pekanbaru"), 15);

const dock = document.getElementById("dock");
[
  ["Lokasi", mapUrl, "dk press"],
  ["Titip Pesan", wa("Halo Kak/Admin Es Coklat Mas Lino (Nangka), saya mau titip pesan take-away."), "dk main press"],
  ["Menu", wa("Halo Kak/Admin Es Coklat Mas Lino (Nangka), boleh kirim daftar menunya?"), "dk press"]
].forEach(([lbl, href, cls]) => {
  const a = el("a", cls, lbl);
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  dock.appendChild(a);
});
