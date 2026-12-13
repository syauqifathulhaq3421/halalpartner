/* =========================================================
   Halal Legal Partner — skrip utama
   ---------------------------------------------------------
   PENGATURAN: isi dua baris di bawah ini.
   1. waNumber : nomor WhatsApp format 62, tanpa + dan spasi.
   2. gaId     : ID Google Analytics 4 (contoh G-AB12CD34EF).
                 Biarkan 'G-XXXXXXXXXX' jika belum punya.
   ========================================================= */
var SITE_CONFIG = {
  waNumber: '6282115512356',
  waDefaultMessage: 'Halo Halal Legal Partner, saya ingin konsultasi sertifikasi halal untuk usaha saya.',
  waDefaultMessageEn: 'Hello Halal Legal Partner, I would like to consult about halal certification for my products.',
  gaId: 'G-XXXXXXXXXX'
};

(function () {
  'use strict';
  var EN = (document.documentElement.lang || '').indexOf('en') === 0;

  /* ---- Google Analytics 4 (aktif hanya jika gaId sudah diisi) ---- */
  var gaOn = /^G-[A-Z0-9]{6,}$/.test(SITE_CONFIG.gaId) && SITE_CONFIG.gaId !== 'G-XXXXXXXXXX';
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  if (gaOn) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + SITE_CONFIG.gaId;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', SITE_CONFIG.gaId);
  }
  function track(name, params) { if (gaOn) gtag('event', name, params || {}); }

  function waLink(message) {
    return 'https://wa.me/' + SITE_CONFIG.waNumber + '?text=' + encodeURIComponent(message || (EN ? SITE_CONFIG.waDefaultMessageEn : SITE_CONFIG.waDefaultMessage));
  }

  /* ---- Semua tombol WhatsApp: <a data-wa> atau <a data-wa="Pesan khusus"> ---- */
  document.querySelectorAll('[data-wa]').forEach(function (el) {
    var msg = el.getAttribute('data-wa');
    el.setAttribute('href', waLink(msg && msg.length ? msg : null));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
    el.addEventListener('click', function () {
      track('klik_whatsapp', { halaman: location.pathname, posisi: el.getAttribute('data-pos') || 'lainnya' });
    });
  });

  /* ---- Menu ponsel ---- */
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? (EN ? 'Close menu' : 'Tutup menu') : (EN ? 'Open menu' : 'Buka menu'));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---- Filter portofolio ---- */
  var filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
      document.querySelectorAll('.client-card').forEach(function (card) {
        var cats = (card.getAttribute('data-cat') || '').split(' ');
        card.hidden = !(cat === 'semua' || cats.indexOf(cat) !== -1);
      });
    });
  });

  /* ---- Formulir Cek Kelayakan: dirangkum lalu dikirim ke WhatsApp ---- */
  var form = document.getElementById('cek-form');
  if (form) {
    var result = document.getElementById('cek-result');
    var errorBox = document.getElementById('cek-error');

    function val(name) {
      var el = form.elements[name];
      if (!el) return '';
      if (el.type !== undefined && el.type !== 'radio') return el.value.trim();
      var checked = form.querySelector('input[name="' + name + '"]:checked');
      return checked ? checked.value : '';
    }

    function recommendEn(d) {
      if (d.nib === 'Outside Indonesia') {
        return { title: 'Regular scheme, or registration of an existing foreign halal certificate', text: 'If your product already holds a halal certificate from a foreign halal body recognised by BPJPH, it may only need to be registered with BPJPH. Otherwise it goes through the regular scheme with an inspection by an Indonesian halal inspection body (LPH). We will confirm the right route during the consultation.' };
      }
      var small = d.skala === 'Micro' || d.skala === 'Small';
      if (small && d.hewani === 'No' && d.jenis !== 'Chemicals' && d.jenis !== 'Slaughterhouse') {
        return { title: 'Possibly eligible for SEHATI (self-declare, free of charge)', text: 'Micro and small businesses with low-risk ingredients in Indonesia can usually use the self-declare route. We will confirm eligibility during the consultation.' };
      }
      return { title: 'Most likely the regular scheme', text: 'Products with animal-derived ingredients or chemicals, and medium or large businesses, are generally inspected by an Indonesian halal inspection body (LPH).' };
    }

    function recommend(d) {
      var small = d.skala === 'Mikro' || d.skala === 'Kecil';
      var risky = d.jenis === 'RPU' || d.jenis === 'Bahan kimia' || d.jenis === 'Dapur SPPG';
      if (small && d.hewani === 'Tidak' && !risky) {
        return { title: 'Kemungkinan besar cocok dengan skema SEHATI (gratis)', text: 'Usaha mikro/kecil dengan bahan tidak berisiko umumnya bisa lewat jalur self-declare. Kami pastikan kelayakannya saat konsultasi.' };
      }
      if (d.hewani === 'Tidak yakin' && small) {
        return { title: 'Perlu dicek bersama: SEHATI atau Reguler', text: 'Skema bergantung pada bahan yang Anda pakai. Kirim daftar bahan saat konsultasi, kami bantu menentukannya.' };
      }
      return { title: 'Kemungkinan besar melalui skema Reguler', text: 'Produk dengan bahan hewani, bahan kimia, atau usaha skala menengah-besar umumnya diperiksa oleh LPH. Usaha menengah dan besar di bidang makanan dan minuman sudah wajib bersertifikat halal sejak Oktober 2024.' };
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = { nama: val('nama'), usaha: val('usaha'), jenis: val('jenis'), skala: val('skala'), nib: val('nib'), hewani: val('hewani'), kota: val('kota') };
      if (!d.nama || !d.usaha || !d.jenis || !d.skala || !d.nib || !d.hewani || !d.kota) {
        errorBox.hidden = false;
        errorBox.textContent = EN ? 'Please answer all questions first.' : 'Mohon lengkapi semua pertanyaan terlebih dahulu.';
        errorBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      errorBox.hidden = true;
      var rec = EN ? recommendEn(d) : recommend(d);
      result.hidden = false;
      result.querySelector('h3').textContent = rec.title;
      result.querySelector('p').textContent = rec.text + (EN ? ' You will be taken to WhatsApp to send these answers.' : ' Anda akan diarahkan ke WhatsApp untuk mengirim jawaban ini.');
      var msg = EN ? ('Hello Halal Legal Partner, I would like to check my halal certification options.\n\n' +
        'Name: ' + d.nama + '\nCompany: ' + d.usaha + '\nProduct type: ' + d.jenis + '\nCompany size: ' + d.skala +
        '\nProduction site: ' + d.nib + '\nAnimal-derived ingredients: ' + d.hewani + '\nCountry/city: ' + d.kota +
        '\n\nInitial estimate on the website: ' + rec.title) : 'Halo Halal Legal Partner, saya ingin cek kelayakan sertifikasi halal.\n\n' +
        'Nama: ' + d.nama + '\nNama usaha: ' + d.usaha + '\nJenis usaha: ' + d.jenis + '\nSkala usaha: ' + d.skala +
        '\nNIB: ' + d.nib + '\nMengandung daging/turunan hewani: ' + d.hewani + '\nKota: ' + d.kota +
        '\n\nPerkiraan awal di website: ' + rec.title;
      track('kirim_cek_kelayakan', { skala: d.skala, jenis: d.jenis });
      window.open(waLink(msg), '_blank', 'noopener');
    });
  }
})();
