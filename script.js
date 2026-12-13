/* ==========================================================
   SAKARYA — script.js
   1. Menu navigasi mobile
   2. Filter kategori produk
   ========================================================== */

(function () {
  'use strict';

  /* ---------- 1. Menu navigasi mobile ---------- */
  var toggle = document.getElementById('mobile-menu-toggle');
  var menu = document.getElementById('mobile-menu');

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var isHidden = menu.hasAttribute('hidden');
      if (isHidden) {
        menu.removeAttribute('hidden');
        toggle.setAttribute('aria-expanded', 'true');
      } else {
        menu.setAttribute('hidden', '');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    // Tutup menu otomatis setelah salah satu tautan diklik
    var links = menu.querySelectorAll('.mobile-nav-link');
    links.forEach(function (link) {
      link.addEventListener('click', function () {
        menu.setAttribute('hidden', '');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- 2. Filter kategori produk ---------- */
  var ACTIVE_CLASS =
    'product-filter-btn px-gutter-md py-2 rounded-full bg-primary text-on-primary font-label text-label-lg transition-colors duration-state-change ease-state-change';

  var INACTIVE_CLASS =
    'product-filter-btn px-gutter-md py-2 rounded-full border border-outline-variant bg-surface-container text-on-surface-variant hover:border-primary hover:text-primary font-label text-label-lg transition-colors duration-state-change ease-state-change';

  var filterButtons = document.querySelectorAll('.product-filter-btn');
  var productCards = document.querySelectorAll('.product-card');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');

      // Reset semua tombol ke tampilan tidak aktif
      filterButtons.forEach(function (b) {
        b.setAttribute('aria-selected', 'false');
        b.className = INACTIVE_CLASS;
      });

      // Aktifkan tombol yang diklik
      btn.setAttribute('aria-selected', 'true');
      btn.className = ACTIVE_CLASS;

      // Tampilkan / sembunyikan kartu produk sesuai kategori
      productCards.forEach(function (card) {
        var cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.removeAttribute('hidden');
        } else {
          card.setAttribute('hidden', '');
        }
      });
    });
  });
})();
