// Menu ponsel berbasis <details>: tetap bisa dibuka tanpa JavaScript.
// Skrip ini hanya menambah tutup otomatis saat tautan dipilih, klik di luar,
// menekan Escape, atau saat layar melebar ke tata letak desktop.
// Ditulis sebagai skrip klasik ber-atribut defer agar tetap jalan saat
// index.html dibuka langsung lewat file:// maupun di hosting HTTPS.

(() => {
  const menu = document.querySelector(".mobile-menu");

  if (!menu) return;

  const toggle = menu.querySelector(".mobile-menu__toggle");
  const desktop = window.matchMedia("(min-width: 48rem)");

  const tutupMenu = ({ kembalikanFokus = false } = {}) => {
    if (!menu.open) return;
    menu.open = false;
    if (kembalikanFokus) toggle.focus();
  };

  menu.querySelectorAll("a").forEach((tautan) => {
    tautan.addEventListener("click", () => tutupMenu());
  });

  document.addEventListener("click", (peristiwa) => {
    if (menu.open && !menu.contains(peristiwa.target)) tutupMenu();
  });

  document.addEventListener("keydown", (peristiwa) => {
    if (peristiwa.key === "Escape" && menu.open) {
      peristiwa.preventDefault();
      tutupMenu({ kembalikanFokus: true });
    }
  });

  desktop.addEventListener("change", (peristiwa) => {
    if (peristiwa.matches) tutupMenu();
  });
})();
