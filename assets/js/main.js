/* Komponen Alpine.js untuk website Kamrasa Cafe */
document.addEventListener("alpine:init", () => {
  const cfg = window.KAMRASA_CONFIG || {};

  Alpine.store("site", {
    cfg,
    // Link langsung ke mode petunjuk arah Google Maps (rute dari lokasi pengunjung ke cafe)
    get directionsLink() {
      const dest = cfg.mapsDestination || cfg.address || cfg.name;
      return dest
        ? `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dest)}`
        : "";
    },
    get waLink() {
      return cfg.whatsapp ? `https://wa.me/${cfg.whatsapp}` : "";
    },
    get igLink() {
      return cfg.instagram ? `https://www.instagram.com/${cfg.instagram}` : "";
    },
    get ttLink() {
      return cfg.tiktok ? `https://www.tiktok.com/@${cfg.tiktok}` : "";
    },
  });

  Alpine.data("navbar", () => ({
    open: false,
    scrolled: false,
    init() {
      const onScroll = () => (this.scrolled = window.scrollY > 24);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    },
  }));

  Alpine.data("menuBoard", () => ({
    data: window.KAMRASA_MENU,
    active: "semua",
    query: "",
    recOnly: false,
    rupiah(v) {
      return "Rp" + (v * 1000).toLocaleString("id-ID");
    },
    short(v) {
      return v + "K";
    },
    matches(item) {
      if (this.recOnly && !item.rec) return false;
      if (!this.query.trim()) return true;
      return item.name.toLowerCase().includes(this.query.trim().toLowerCase());
    },
    visibleCategories() {
      return this.data.categories
        .filter((c) => this.active === "semua" || c.id === this.active)
        .map((c) => ({ ...c, items: c.items.filter((i) => this.matches(i)) }))
        .filter((c) => c.items.length);
    },
    get total() {
      return this.visibleCategories().reduce((n, c) => n + c.items.length, 0);
    },
  }));

  // Prefix path aset untuk halaman di subfolder (mis. ../)
  const base = document.querySelector('meta[name="kamrasa-base"]')?.content || "";

  Alpine.data("featured", () => ({
    items() {
      const out = [];
      window.KAMRASA_MENU.categories.forEach((c) =>
        c.items.forEach((i) => i.img && !i.hideFeatured && out.push({ ...i, img: base + i.img, cat: c.name }))
      );
      return out;
    },
    price(i) {
      return i.prices ? `${i.prices[0]}K / ${i.prices[1]}K` : `${i.price}K`;
    },
  }));

  Alpine.data("lightbox", (images = []) => ({
    images,
    open: false,
    index: 0,
    show(i) {
      this.index = i;
      this.open = true;
      document.body.classList.add("overflow-hidden");
    },
    close() {
      this.open = false;
      document.body.classList.remove("overflow-hidden");
    },
    next() {
      this.index = (this.index + 1) % this.images.length;
    },
    prev() {
      this.index = (this.index - 1 + this.images.length) % this.images.length;
    },
    get current() {
      return this.images[this.index] || {};
    },
  }));
});

/* Animasi muncul saat discroll */
document.addEventListener("DOMContentLoaded", () => {
  const els = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12 }
  );
  els.forEach((el) => io.observe(el));
});
