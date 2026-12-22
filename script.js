/**
 * Bayu Waldandi — TikTok Creator Portfolio Interactivity
 * Follows Modern Web Guidance: Native <dialog> light-dismiss fallback,
 * accessible form validation (blur/submit + clear on input), theme toggle,
 * marquee pause control, and filterable TikTok case-study modals.
 */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Theme Toggle (Dark / Light with localStorage & system preference)
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');
  const THEME_KEY = 'bayu-portfolio-theme';

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    if (themeToggleBtn) {
      const isLight = theme === 'light';
      themeToggleBtn.setAttribute('aria-pressed', String(isLight));
      themeToggleBtn.setAttribute(
        'aria-label',
        isLight ? 'Ganti ke mode gelap' : 'Ganti ke mode terang'
      );
    }
  };

  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    applyTheme(savedTheme);
  } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
    applyTheme('light');
  } else {
    applyTheme('dark');
  }

  themeToggleBtn?.addEventListener('click', () => {
    const nextTheme = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(nextTheme);
    localStorage.setItem(THEME_KEY, nextTheme);
  });

  /* ------------------------------------------------------------------------
     2. Native <dialog closedby="any"> Fallback for Browsers Without closedBy
     ------------------------------------------------------------------------ */
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (event, dialog) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener('pointerdown', (e) => {
        pressedOutside = isOutside(e, dialog);
      });
      dialog.addEventListener('pointerup', (e) => {
        if (pressedOutside && isOutside(e, dialog)) {
          dialog.close();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileMenuOpen = document.getElementById('mobile-menu-open');
  const mobileDrawer = document.getElementById('mobile-nav-dialog');

  mobileMenuOpen?.addEventListener('click', () => {
    mobileDrawer?.showModal();
  });

  mobileDrawer?.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.close();
    });
  });

  /* ------------------------------------------------------------------------
     4. Accessible Marquee Pause / Play Control (WCAG 2.2.2)
     ------------------------------------------------------------------------ */
  const marqueeToggle = document.getElementById('marquee-toggle');
  const marqueeTrack = document.getElementById('brand-marquee-track');

  marqueeToggle?.addEventListener('click', () => {
    if (!marqueeTrack) return;
    const isPaused = marqueeTrack.classList.toggle('is-paused');
    marqueeToggle.textContent = isPaused ? 'Putar Animasi' : 'Jeda Animasi';
  });

  /* ------------------------------------------------------------------------
     5. Filterable TikTok Reels Portfolio
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const reelCards = document.querySelectorAll('.reel-card');
  const filterStatus = document.getElementById('filter-status');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      let visibleCount = 0;
      reelCards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const matches = filter === 'all' || categories.includes(filter);
        card.hidden = !matches;
        if (matches) visibleCount += 1;
      });

      if (filterStatus) {
        filterStatus.textContent = `Menampilkan ${visibleCount} konten untuk kategori ${btn.textContent?.trim()}.`;
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. TikTok Reel Case Study Modal
     ------------------------------------------------------------------------ */
  const REEL_DATA = {
    'reel-1': {
      title: 'Setup Meja 3 Jutaan Rasa Studio Pro',
      client: 'Veloce Tech Gear • Dedicated Brand Video',
      badge: 'Brand Campaign',
      img: 'assets/reel-tech.jpg',
      alt: 'Meja kerja kreator minimalis dengan keyboard mekanikal, mikrofon studio, dan lampu aksen cyan magenta',
      summary:
        'Kampanye peluncuran mikrofon & aksesori meja Veloce Tech Gear dengan format before-after transformasi meja kerja anak kos dalam 48 detik.',
      hook:
        '"Meja kerja sempit bukan alasan konten kelihatan burik — lihat perubahan ini cuma modal 3 item!"',
      packageName: 'Dedicated Brand Video',
      stats: [
        { label: 'Views Organik', value: '3.4M' },
        { label: 'Engagement Rate', value: '11.2%' },
        { label: 'Klik Keranjang', value: '24.6K' },
      ],
    },
    'reel-2': {
      title: '24 Jam Ngopi & Bikin Konten di Blok M',
      client: 'Kopi Nusantara Co. • Soft-Sell Integration',
      badge: 'Lifestyle',
      img: 'assets/reel-lifestyle.jpg',
      alt: 'Suasana sore di kafe perkotaan dengan es kopi dan headphone modern berlatar lampu kota',
      summary:
        'Mini vlog sinematik bertempo cepat yang menonjolkan rutinitas kreatif Bayu sambil mengintegrasikan menu seasonal Kopi Nusantara secara natural.',
      hook:
        '"Kalau deadline editing mepet tapi otak buntu, ini spot rahasia di Blok M yang selalu nyelamatin ide kontenku."',
      packageName: 'Soft-Sell Integration',
      stats: [
        { label: 'Views Organik', value: '2.1M' },
        { label: 'Total Saves', value: '68K' },
        { label: 'Engagement Rate', value: '9.6%' },
      ],
    },
    'reel-3': {
      title: 'Rahasia Lighting 2 Lampu Biar Video Crisp',
      client: 'Creator Education • Behind The Scene',
      badge: 'Behind The Scene',
      img: 'assets/reel-studio.jpg',
      alt: 'Di balik layar setup produksi video vertikal dengan softbox, kamera, dan pencahayaan studio',
      summary:
        'Konten edukasi produksi video vertikal yang membedah teknik key light + rim light cyan-magenta khas studio Bayu sehingga banyak disimpan kreator dan brand.',
      hook:
        '"Kamera mahal percuma kalau posisi lampunya masih lurus dari depan. Coba geser 45 derajat kayak gini!"',
      packageName: 'UGC / Custom Brief',
      stats: [
        { label: 'Views Organik', value: '1.9M' },
        { label: 'Save Rate', value: '14.1%' },
        { label: 'Shares', value: '31.4K' },
      ],
    },
    'reel-4': {
      title: 'POV: Belanja Cashless Tanpa Drama Antri',
      client: 'NusaPay Digital • Campaign 3x Series',
      badge: 'Viral Skit',
      img: 'assets/bayu-hero.jpg',
      alt: 'Bayu Waldandi dalam cuplikan kampanye storytelling kreatif bergaya neon',
      summary:
        'Skit komedi observasional tentang situasi canggung di kasir saat dompet tertinggal, lalu ditutup dengan solusi tap-to-pay NusaPay yang instan.',
      hook:
        '"Momen paling horor pas antrean di belakang udah 7 orang, eh saldo e-wallet lupa diisi..."',
      packageName: 'Campaign 3x Series',
      stats: [
        { label: 'Views Organik', value: '4.8M' },
        { label: 'Klik Tautan', value: '18.2K' },
        { label: 'Completion Rate', value: '52%' },
      ],
    },
  };

  const reelModal = document.getElementById('reel-modal');
  const modalImg = document.getElementById('modal-reel-img');
  const modalBadge = document.getElementById('modal-reel-badge');
  const modalClient = document.getElementById('modal-reel-client');
  const modalTitle = document.getElementById('modal-reel-title');
  const modalSummary = document.getElementById('modal-reel-summary');
  const modalHook = document.getElementById('modal-reel-hook');
  const modalStats = document.getElementById('modal-reel-stats');
  const modalBookBtn = document.getElementById('modal-book-btn');

  let activeModalPackage = 'Dedicated Brand Video';

  const selectPackageInForm = (packageName) => {
    const radio = document.querySelector(
      `input[name="package"][value="${CSS.escape(packageName)}"]`
    );
    if (radio instanceof HTMLInputElement) {
      radio.checked = true;
    }
    const collabSection = document.getElementById('kolaborasi');
    collabSection?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      document.getElementById('sender-name')?.focus();
    }, 350);
  };

  document.querySelectorAll('.reel-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const id = trigger.dataset.reelId;
      const data = id ? REEL_DATA[id] : null;
      if (!data || !reelModal) return;

      if (modalImg instanceof HTMLImageElement) {
        modalImg.src = data.img;
        modalImg.alt = data.alt;
      }
      if (modalBadge) modalBadge.textContent = data.badge;
      if (modalClient) modalClient.textContent = data.client;
      if (modalTitle) modalTitle.textContent = data.title;
      if (modalSummary) modalSummary.textContent = data.summary;
      if (modalHook) modalHook.textContent = data.hook;
      activeModalPackage = data.packageName;

      if (modalStats) {
        modalStats.replaceChildren();
        data.stats.forEach((stat) => {
          const box = document.createElement('div');
          box.className = 'modal-stat-box';
          const dt = document.createElement('dt');
          dt.textContent = stat.label;
          const dd = document.createElement('dd');
          dd.textContent = stat.value;
          box.append(dt, dd);
          modalStats.append(box);
        });
      }

      reelModal.showModal();
    });
  });

  reelModal?.addEventListener('close', () => {
    reelModal.returnValue = '';
  });

  modalBookBtn?.addEventListener('click', () => {
    reelModal?.close();
    selectPackageInForm(activeModalPackage);
  });

  /* ------------------------------------------------------------------------
     7. Rate Card "Pilih Paket Ini" Buttons
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.select-package-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pkg = btn.dataset.package;
      if (pkg) selectPackageInForm(pkg);
    });
  });

  /* ------------------------------------------------------------------------
     8. Accessible Collaboration Form Validation (blur/submit + clear on input)
     ------------------------------------------------------------------------ */
  const collabForm = document.getElementById('collab-form');
  const formStatus = document.getElementById('form-status');
  const submitBtn = document.getElementById('submit-btn');

  const getIndonesianError = (field) => {
    const v = field.validity;
    if (v.valueMissing) return 'Kolom ini wajib diisi.';
    if (v.typeMismatch && field.type === 'email') {
      return 'Masukkan alamat email yang valid (contoh: nama@brand.com).';
    }
    if (v.tooShort) {
      return `Minimal ${field.minLength} karakter.`;
    }
    return '';
  };

  const validateField = (field) => {
    const errEl = document.getElementById(`${field.id}-err`);
    const msg = getIndonesianError(field);
    field.setCustomValidity(msg);
    if (msg) {
      field.setAttribute('aria-invalid', 'true');
      if (errEl) errEl.textContent = msg;
      return false;
    }
    field.removeAttribute('aria-invalid');
    if (errEl) errEl.textContent = '';
    return true;
  };

  if (collabForm instanceof HTMLFormElement) {
    const fields = collabForm.querySelectorAll('input[required]:not([type="radio"]), textarea[required]');

    fields.forEach((field) => {
      field.addEventListener('blur', () => {
        if (field.value.trim().length > 0 || field.getAttribute('aria-invalid') === 'true') {
          validateField(field);
        }
      });

      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') {
          validateField(field);
        } else {
          field.setCustomValidity('');
        }
      });
    });

    collabForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let firstInvalid = null;
      fields.forEach((field) => {
        const ok = validateField(field);
        if (!ok && !firstInvalid) firstInvalid = field;
      });

      if (firstInvalid) {
        if (formStatus) {
          formStatus.hidden = false;
          formStatus.className = 'form-status is-error';
          formStatus.textContent = 'Mohon lengkapi kolom yang masih ditandai merah sebelum mengirim.';
        }
        firstInvalid.focus();
        return;
      }

      const data = new FormData(collabForm);
      const senderName = String(data.get('name') || '').trim();
      const brandName = String(data.get('organization') || '').trim();
      const chosenPackage = String(data.get('package') || '').trim();

      if (submitBtn instanceof HTMLButtonElement) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Mengirim Brief...';
      }

      setTimeout(() => {
        if (formStatus) {
          formStatus.hidden = false;
          formStatus.className = 'form-status is-success';
          formStatus.textContent = `Terima kasih, ${senderName} (${brandName})! Brief untuk paket "${chosenPackage}" telah tercatat. Tim manajemen Bayu Waldandi akan menghubungi Anda dalam 1x24 jam.`;
        }
        collabForm.reset();
        fields.forEach((f) => f.removeAttribute('aria-invalid'));
        if (submitBtn instanceof HTMLButtonElement) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Kirim Brief Kolaborasi';
        }
      }, 450);
    });
  }

  /* ------------------------------------------------------------------------
     9. Subtle Scroll Reveal (Opt-in when prefers-reduced-motion: no-preference)
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealEls = document.querySelectorAll('.reveal');

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    revealEls.forEach((el) => el.classList.add('is-pending'));

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-pending');
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  }
})();
