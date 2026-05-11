/* ============================================================
   UNDANGAN PERNIKAHAN — script.js
   ============================================================ */


/* ── GALERI & LIGHTBOX ──────────────────────────────────────
   Foto sudah tertanam di index.html via <img src="assets/...">.
   Klik foto → lightbox terbuka, navigasi ← → atau keyboard.
   ─────────────────────────────────────────────────────────── */

// Kumpulkan semua item foto dari grid
const galleryItems = document.querySelectorAll('.gallery-item img');
let lightboxIndex  = 0;

/**
 * Buka lightbox pada indeks foto tertentu.
 */
function openLightbox(index) {
  lightboxIndex = index;
  renderLightbox();
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

/**
 * Tutup lightbox.
 */
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

/**
 * Navigasi antar foto (+1 = next, -1 = prev), berputar melingkar.
 */
function navigateLightbox(direction) {
  lightboxIndex = (lightboxIndex + direction + galleryItems.length) % galleryItems.length;
  renderLightbox();
}

/**
 * Update src gambar dan teks counter di lightbox.
 */
function renderLightbox() {
  const img = galleryItems[lightboxIndex];
  document.getElementById('lightbox-img').src = img.src;
  document.getElementById('lightbox-counter').textContent =
    `${lightboxIndex + 1} / ${galleryItems.length}`;
}

// Navigasi keyboard: ← → Escape
document.addEventListener('keydown', (e) => {
  const lb = document.getElementById('lightbox');
  if (!lb.classList.contains('open')) return;
  if (e.key === 'ArrowLeft')  navigateLightbox(-1);
  if (e.key === 'ArrowRight') navigateLightbox(1);
  if (e.key === 'Escape')     closeLightbox();
});


/* ── OPEN INVITATION ────────────────────────────────────────
   Dipanggil saat cover diklik atau di-swipe ke atas.
   Sembunyikan cover, tampilkan konten utama, mulai countdown.
   ─────────────────────────────────────────────────────────── */
function openInvitation() {
    const cover = document.getElementById('cover');
    const main = document.getElementById('main');
    const music = document.getElementById('bgm');

    // Sembunyikan cover & tampilkan main
    if (cover) cover.classList.add('hide');
    if (main) main.classList.add('show');

    // Logika khusus Mobile: Tunggu sebentar lalu paksa putar
    if (music) {
        // Set volume agak pelan dulu agar tidak kaget
        music.volume = 0.5; 
        
        // Coba putar langsung
        const playPromise = music.play();

        if (playPromise !== undefined) {
            playPromise.then(_ => {
                console.log("Playback sukses di HP!");
            }).catch(error => {
                console.log("Playback gagal, mencoba lagi...");
                // Jika gagal, putar ulang saat user menyentuh layar pertama kali
                document.addEventListener('touchstart', function() {
                    music.play();
                }, { once: true });
            });
        }
    }

    startCountdown();
}

// Deteksi swipe ke atas pada cover (mobile)
(function initCoverSwipe() {
  const cover = document.getElementById('cover');
  let touchStartY = 0;

  cover.addEventListener('touchstart', (e) => {
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  cover.addEventListener('touchend', (e) => {
    const deltaY = touchStartY - e.changedTouches[0].clientY;
    if (deltaY > 40) openInvitation(); // swipe ke atas minimal 40px
  }, { passive: true });
})();


/* ── SCROLL REVEAL ──────────────────────────────────────────
   Elemen dengan class .reveal akan muncul dengan animasi
   ketika masuk ke viewport (threshold 15%).
   ─────────────────────────────────────────────────────────── */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target); // jalankan sekali saja
    }
  });
}, { threshold: 0.15 });

revealEls.forEach((el) => revealObserver.observe(el));


/* ── COUNTDOWN ──────────────────────────────────────────────
   Hitung mundur menuju tanggal pernikahan.
   Ubah nilai weddingDate sesuai tanggal & waktu sebenarnya.
   ─────────────────────────────────────────────────────────── */
// HANYA BOLEH ADA SATU DI PALING ATAS
// Gunakan format yang paling aman untuk semua browser
const weddingDateString = '2027-06-14T08:00:00';
const weddingDate = new Date(weddingDateString).getTime();

function startCountdown() {
    console.log("Mencoba memulai countdown untuk tanggal:", weddingDateString);

    const update = () => {
        const now = new Date().getTime();
        const diff = weddingDate - now;

        // Cek apakah tanggal valid
        if (isNaN(weddingDate)) {
            console.error("ERROR: Format tanggal salah! Periksa weddingDateString.");
            return;
        }

        if (diff <= 0) {
            console.log("Acara sudah dimulai atau waktu habis.");
            document.querySelectorAll('.cd-num').forEach(el => el.textContent = '00');
            return;
        }

        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);

        // Update ke HTML dengan pengecekan ekstra
        const elements = {
            'cd-days': d,
            'cd-hours': h,
            'cd-mins': m,
            'cd-secs': s
        };

        for (const [id, value] of Object.entries(elements)) {
            const el = document.getElementById(id);
            if (el) {
                el.textContent = String(value).padStart(2, '0');
            } else {
                console.warn(`Peringatan: Elemen dengan ID "${id}" tidak ditemukan di HTML!`);
            }
        }
    };

    update(); 
    setInterval(update, 1000);
}

function openInvitation() {
    console.log("Tombol Buka Undangan diklik!");
    const cover = document.getElementById('cover');
    const main = document.getElementById('main');
    const music = document.getElementById('bgm'); 

    if (cover) cover.classList.add('hide');
    if (main) main.classList.add('show');

    if (music) {
        music.play().then(() => {
            console.log("Musik Ari Lasso sedang diputar...");
        }).catch(error => {
            console.log("Gagal memutar musik:", error);
        });
    }

    startCountdown();
}


/* ── RSVP SUBMIT ────────────────────────────────────────────
   Sembunyikan form RSVP dan tampilkan pesan sukses.
   ─────────────────────────────────────────────────────────── */
function submitRSVP(event) {
  event.preventDefault();

  document.getElementById('rsvp-form-wrap').style.display = 'none';
  document.getElementById('rsvp-success').classList.add('show');
}

function toggleMusic() {
  const music = document.getElementById('bgm');
  const btn = document.getElementById('music-control');
  
  if (music.paused) {
    music.play();
    btn.classList.add('music-rotate');
  } else {
    music.pause();
    btn.classList.remove('music-rotate');
  }
}

// Logika untuk Slider Volume
document.addEventListener('DOMContentLoaded', () => {
  const music = document.getElementById('bgm');
  const volumeSlider = document.getElementById('volume-slider');

  if(volumeSlider && music) {
    // Set volume awal (50%)
    music.volume = 0.5;
    
    volumeSlider.addEventListener('input', (e) => {
      music.volume = e.target.value;
    });
  }
});