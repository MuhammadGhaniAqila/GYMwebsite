/* ==========================================================================
   POWERFIT GYM - INTERACTIVE JAVASCRIPT LOGIC
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ------------------------------------------------------------------------
  // 1. PRELOADER DISMISSAL
  // ------------------------------------------------------------------------
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
      }, 500);
    });
    // Fallback if load already fired
    setTimeout(() => {
      preloader.style.opacity = '0';
      preloader.style.visibility = 'hidden';
    }, 1500);
  }

  // ------------------------------------------------------------------------
  // 2. STICKY NAVBAR & ACTIVE NAVIGATION LINK
  // ------------------------------------------------------------------------
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    // Sticky Glass Effect
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active Nav Highlight
    let scrollY = window.pageYOffset;
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
          }
        });
      }
    });

    // Back to Top Visibility
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('active');
      } else {
        backToTopBtn.classList.remove('active');
      }
    }
  });

  // ------------------------------------------------------------------------
  // 3. MOBILE MENU TOGGLE
  // ------------------------------------------------------------------------
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navLinks');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.className = 'fas fa-times';
      } else {
        icon.className = 'fas fa-bars';
      }
    });

    // Close menu when link clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggle.querySelector('i').className = 'fas fa-bars';
      });
    });
  }

  // ------------------------------------------------------------------------
  // 4. ANIMATED COUNTER UP FOR STATS
  // ------------------------------------------------------------------------
  const statNumbers = document.querySelectorAll('.stat-number span');
  let counted = false;

  const startCounters = () => {
    statNumbers.forEach(counter => {
      const target = parseFloat(counter.getAttribute('data-count'));
      const duration = 2000; // ms
      const stepTime = 30;
      const steps = duration / stepTime;
      const increment = target / steps;
      let current = 0;

      const isFloat = target % 1 !== 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          counter.textContent = isFloat ? target.toFixed(1) : Math.floor(target);
          clearInterval(timer);
        } else {
          counter.textContent = isFloat ? current.toFixed(1) : Math.floor(current);
        }
      }, stepTime);
    });
  };

  // Intersection Observer for Counters
  const statsSection = document.getElementById('stats');
  if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !counted) {
          startCounters();
          counted = true;
        }
      });
    }, { threshold: 0.3 });

    observer.observe(statsSection);
  }

  // ------------------------------------------------------------------------
  // 5. GALLERY FILTER & LIGHTBOX
  // ------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  let currentGalleryIndex = 0;
  let visibleItems = Array.from(galleryItems);

  // Gallery Filter
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });

      visibleItems = Array.from(galleryItems).filter(item => !item.classList.contains('hidden'));
    });
  });

  // Lightbox Open
  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const title = item.querySelector('.gallery-title').textContent;
      const tag = item.querySelector('.gallery-tag').textContent;

      currentGalleryIndex = visibleItems.indexOf(item);
      openLightbox(img.src, `${tag} - ${title}`);
    });
  });

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxCaption.textContent = caption;
    lightboxModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  // Lightbox Prev/Next
  function showNextImage() {
    if (visibleItems.length === 0) return;
    currentGalleryIndex = (currentGalleryIndex + 1) % visibleItems.length;
    const item = visibleItems[currentGalleryIndex];
    const img = item.querySelector('img');
    const title = item.querySelector('.gallery-title').textContent;
    const tag = item.querySelector('.gallery-tag').textContent;
    openLightbox(img.src, `${tag} - ${title}`);
  }

  function showPrevImage() {
    if (visibleItems.length === 0) return;
    currentGalleryIndex = (currentGalleryIndex - 1 + visibleItems.length) % visibleItems.length;
    const item = visibleItems[currentGalleryIndex];
    const img = item.querySelector('img');
    const title = item.querySelector('.gallery-title').textContent;
    const tag = item.querySelector('.gallery-tag').textContent;
    openLightbox(img.src, `${tag} - ${title}`);
  }

  if (lightboxNext) lightboxNext.addEventListener('click', showNextImage);
  if (lightboxPrev) lightboxPrev.addEventListener('click', showPrevImage);

  document.addEventListener('keydown', (e) => {
    if (!lightboxModal || !lightboxModal.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNextImage();
    if (e.key === 'ArrowLeft') showPrevImage();
  });

  // ------------------------------------------------------------------------
  // 6. TESTIMONIAL CAROUSEL
  // ------------------------------------------------------------------------
  const track = document.getElementById('testimonialTrack');
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('testimonialPrev');
  const nextBtn = document.getElementById('testimonialNext');
  const dotsContainer = document.getElementById('carouselDots');

  if (track && slides.length > 0) {
    let currentIndex = 0;
    let autoSlideInterval;

    // Create Dots
    slides.forEach((_, i) => {
      const dot = document.createElement('div');
      dot.classList.add('dot');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.dot');

    function updateCarousel() {
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentIndex);
      });
    }

    function goToSlide(index) {
      currentIndex = index;
      updateCarousel();
      resetAutoSlide();
    }

    function nextSlide() {
      currentIndex = (currentIndex + 1) % slides.length;
      updateCarousel();
    }

    function prevSlide() {
      currentIndex = (currentIndex - 1 + slides.length) % slides.length;
      updateCarousel();
    }

    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });

    function startAutoSlide() {
      autoSlideInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoSlide() {
      clearInterval(autoSlideInterval);
      startAutoSlide();
    }

    startAutoSlide();

    // Pause on hover
    track.addEventListener('mouseenter', () => clearInterval(autoSlideInterval));
    track.addEventListener('mouseleave', startAutoSlide);
  }

  // ------------------------------------------------------------------------
  // 7. FAQ ACCORDION
  // ------------------------------------------------------------------------
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    const body = item.querySelector('.faq-body');

    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other items
      faqItems.forEach(otherItem => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-body').style.maxHeight = null;
      });

      // Toggle clicked item
      if (!isActive) {
        item.classList.add('active');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  // ------------------------------------------------------------------------
  // 8. REGISTRATION & PROGRAM MODALS
  // ------------------------------------------------------------------------
  const registerModal = document.getElementById('registerModal');
  const modalCloseBtn = document.getElementById('modalClose');
  const planSelect = document.getElementById('modalPlanSelect');
  const triggerBtns = document.querySelectorAll('[data-open-modal]');

  triggerBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const planName = btn.getAttribute('data-plan') || 'Premium Plan';
      if (planSelect) {
        planSelect.value = planName;
      }
      openModal();
    });
  });

  function openModal() {
    if (registerModal) {
      registerModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeModal() {
    if (registerModal) {
      registerModal.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (registerModal) {
    registerModal.addEventListener('click', (e) => {
      if (e.target === registerModal) closeModal();
    });
  }

  // ------------------------------------------------------------------------
  // 9. FORM VALIDATION & TOAST NOTIFICATION
  // ------------------------------------------------------------------------
  const contactForm = document.getElementById('contactForm');
  const modalForm = document.getElementById('registrationForm');

  function showToast(message, title = 'Sukses!') {
    let toast = document.getElementById('toastNotification');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toastNotification';
      toast.className = 'toast-notification';
      toast.innerHTML = `
        <i class="fas fa-check-circle toast-icon"></i>
        <div>
          <h4 style="font-size:0.95rem; font-weight:700; color:#FFF;">${title}</h4>
          <p style="font-size:0.85rem; color:#A0A0A0;" id="toastMessage">${message}</p>
        </div>
      `;
      document.body.appendChild(toast);
    } else {
      document.getElementById('toastMessage').textContent = message;
    }

    setTimeout(() => toast.classList.add('active'), 100);
    setTimeout(() => toast.classList.remove('active'), 4000);
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contactName').value.trim();
      const email = document.getElementById('contactEmail').value.trim();
      const phone = document.getElementById('contactPhone').value.trim();

      if (!name || !email || !phone) {
        alert('Harap isi semua kolom wajib!');
        return;
      }

      showToast(`Terima kasih ${name}! Pesan Anda berhasil terkirim. Tim PowerFit akan segera menghubungi Anda.`);
      contactForm.reset();
    });
  }

  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('modalName').value.trim();
      const plan = document.getElementById('modalPlanSelect').value;

      if (!name) {
        alert('Harap masukkan nama lengkap Anda!');
        return;
      }

      closeModal();
      showToast(`Pendaftaran paket ${plan} atas nama ${name} berhasil! Silakan cek WhatsApp Anda untuk langkah selanjutnya.`);
      modalForm.reset();
    });
  }

  // ------------------------------------------------------------------------
  // 10. WHATSAPP QUICK CHAT LAUNCHER
  // ------------------------------------------------------------------------
  const whatsappBtn = document.getElementById('whatsappBtn');
  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const phone = '6281234567890';
      const text = encodeURIComponent('Halo PowerFit Gym! Saya tertarik untuk bergabung dan ingin bertanya mengenai promo membership.');
      window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
    });
  }

  // ------------------------------------------------------------------------
  // 11. SMOOTH SCROLL BACK TO TOP
  // ------------------------------------------------------------------------
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

});
