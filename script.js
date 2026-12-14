/* =====================================================
   PORTFOLIO - MUHAMAD RAMADHAN
   Semua fitur interaktif ada di file ini.
   Isi:
   1.  Navbar (scroll, menu mobile, menu aktif)
   2.  Progress bar scroll
   3.  Efek mengetik (typing)
   4.  Scroll reveal
   5.  Animasi progress bar skill
   6.  Modal detail proyek
   7.  Validasi form kontak
   8.  Tombol kembali ke atas
   9.  Fallback foto profil
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- 1. NAVBAR ---------- */
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  // Beri background pada navbar saat halaman di-scroll
  function handleNavbarScroll() {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  }

  // Buka / tutup menu di layar kecil
  function toggleMenu(forceClose = false) {
    const willOpen = forceClose ? false : !navMenu.classList.contains("open");
    navMenu.classList.toggle("open", willOpen);
    hamburger.classList.toggle("open", willOpen);
    hamburger.setAttribute("aria-expanded", willOpen);
  }

  hamburger.addEventListener("click", () => toggleMenu());
  // Tutup menu saat salah satu link diklik
  navMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => toggleMenu(true)));

  // Tandai menu yang aktif sesuai section yang sedang terlihat
  const sections = document.querySelectorAll("main section[id]");
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        // Section "education" tidak punya menu sendiri, jadi dikaitkan ke Projects
        let id = entry.target.id;
        if (id === "education") id = "projects";
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === "#" + id);
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => sectionObserver.observe(s));

  /* ---------- 2. PROGRESS BAR SCROLL ---------- */
  const progress = document.getElementById("scrollProgress");
  function updateProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progress.style.width = percent + "%";
  }

  window.addEventListener("scroll", () => {
    handleNavbarScroll();
    updateProgress();
  }, { passive: true });
  handleNavbarScroll();
  updateProgress();

  /* ---------- 3. EFEK MENGETIK ---------- */
  const typingEl = document.getElementById("typing");
  // Ubah daftar teks ini sesuai keinginan
  const words = ["Web Developer", "UI/UX Enthusiast", "Technology Enthusiast"];
  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function type() {
    const current = words[wordIndex];
    typingEl.textContent = current.substring(0, charIndex);

    let delay = deleting ? 45 : 95;

    if (!deleting && charIndex === current.length) {
      delay = 1600;        // jeda setelah kata selesai diketik
      deleting = true;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 400;
    }

    charIndex += deleting ? -1 : 1;
    // Koreksi agar tidak melewati batas
    charIndex = Math.max(0, Math.min(charIndex, current.length));
    setTimeout(type, delay);
  }
  type();

  /* ---------- 4. SCROLL REVEAL ---------- */
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target); // animasi cukup sekali
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  /* ---------- 5. ANIMASI PROGRESS BAR SKILL ---------- */
  const skillObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const level = entry.target.dataset.level;           // contoh: "85"
        entry.target.querySelector(".bar-fill").style.width = level + "%";
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );
  document.querySelectorAll(".skill-card").forEach((card) => skillObserver.observe(card));

  /* ---------- 6. MODAL DETAIL PROYEK ---------- */
  // Data proyek. Ubah deskripsi/fitur/link sesuai proyek asli Anda.
  const projectData = {
    barber: {
      icon: "fa-scissors",
      title: "Berkah Barber Shop",
      desc: "Website booking barbershop yang memudahkan pelanggan memesan jadwal potong rambut secara online.",
      features: ["Login dan registrasi pengguna", "Booking jadwal dan layanan", "Pembayaran online", "Dashboard admin untuk mengelola data"],
      link: "https://github.com/"
    },
    database: {
      icon: "fa-diagram-project",
      title: "Database Management",
      desc: "Perancangan database relasional lengkap dengan ERD untuk menjamin data tersimpan rapi dan konsisten.",
      features: ["Analisis kebutuhan data", "Entity Relationship Diagram (ERD)", "Normalisasi tabel", "Implementasi dengan MySQL"],
      link: "https://github.com/"
    },
    network: {
      icon: "fa-network-wired",
      title: "Networking Project",
      desc: "Simulasi konfigurasi jaringan komputer menggunakan Cisco Packet Tracer.",
      features: ["Perancangan topologi jaringan", "Pengalamatan IP dan subnetting", "Konfigurasi router dan switch", "Pengujian konektivitas antar perangkat"],
      link: "https://github.com/"
    }
  };

  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");

  function openModal(key) {
    const data = projectData[key];
    if (!data) return;
    document.getElementById("modalIcon").innerHTML = `<i class="fa-solid ${data.icon}"></i>`;
    document.getElementById("modalTitle").textContent = data.title;
    document.getElementById("modalDesc").textContent = data.desc;
    document.getElementById("modalFeatures").innerHTML = data.features.map((f) => `<li>${f}</li>`).join("");
    document.getElementById("modalLink").href = data.link;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; // kunci scroll halaman
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".js-open-project").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.project));
  });
  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); }); // klik area gelap
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  /* ---------- 7. VALIDASI FORM KONTAK ---------- */
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");
  const MY_EMAIL = "muhamad.ramadhan@example.com"; // GANTI dengan email asli Anda

  function showError(input, message) {
    const group = input.closest(".form-group");
    group.classList.toggle("invalid", Boolean(message));
    group.querySelector(".error").textContent = message;
  }

  function validate() {
    let valid = true;
    const name = form.name, email = form.email, subject = form.subject, message = form.message;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    showError(name, name.value.trim().length < 2 ? "Nama minimal 2 karakter." : "");
    showError(email, !emailPattern.test(email.value.trim()) ? "Masukkan email yang valid." : "");
    showError(subject, subject.value.trim().length < 3 ? "Subjek minimal 3 karakter." : "");
    showError(message, message.value.trim().length < 10 ? "Pesan minimal 10 karakter." : "");

    form.querySelectorAll(".form-group").forEach((g) => { if (g.classList.contains("invalid")) valid = false; });
    return valid;
  }

  // Hapus pesan error saat pengguna mengetik ulang
  form.querySelectorAll("input, textarea").forEach((field) => {
    field.addEventListener("input", () => showError(field, ""));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    statusEl.style.color = "#34d399";
    if (!validate()) {
      statusEl.style.color = "#f87171";
      statusEl.textContent = "Mohon lengkapi form dengan benar.";
      return;
    }

    // Website statis tidak punya server, jadi pesan dikirim lewat aplikasi email pengguna (mailto).
    const body = `Nama: ${form.name.value}\nEmail: ${form.email.value}\n\n${form.message.value}`;
    const mailto = `mailto:${MY_EMAIL}?subject=${encodeURIComponent(form.subject.value)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;

    statusEl.textContent = "Terima kasih! Aplikasi email Anda akan terbuka untuk mengirim pesan.";
    form.reset();
  });

  /* ---------- 8. TOMBOL KEMBALI KE ATAS ---------- */
  document.getElementById("toTop").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- 9. FALLBACK FOTO PROFIL ---------- */
  // Jika images/profile.jpg belum ada, tampilkan inisial "MR" sebagai pengganti.
  document.querySelectorAll(".js-photo").forEach((img) => {
    const frame = img.parentElement;
    const useFallback = () => frame.classList.add("no-img");
    img.addEventListener("error", useFallback);
    if (img.complete && img.naturalWidth === 0) useFallback();
  });
});
