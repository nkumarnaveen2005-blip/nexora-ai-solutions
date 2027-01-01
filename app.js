/* ==========================================================================
   Nexora AI Solutions — Interactive Behaviour & Client-Side Validation
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Footer Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. Smooth Fade-In Animations
     ------------------------------------------------------------------------ */
  const fadeElements = document.querySelectorAll('.fade-in');

  if ('IntersectionObserver' in window && fadeElements.length > 0) {
    const fadeObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    fadeElements.forEach((el) => fadeObserver.observe(el));
  } else {
    fadeElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     3. Active Desktop Nav Highlight on Scroll
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav a'));
  const observedSections = navLinks
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = '#' + entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === activeId);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    observedSections.forEach((sec) => sectionObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     4. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerClose = document.getElementById('drawer-close');
  const drawerLinks = document.querySelectorAll('.drawer-link');
  let lastTriggerBeforeDrawer = null;

  function openDrawer() {
    if (!mobileDrawer || !drawerBackdrop) return;
    lastTriggerBeforeDrawer = document.activeElement;
    mobileDrawer.hidden = false;
    drawerBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'true');
    if (drawerClose) drawerClose.focus();
  }

  function closeDrawer() {
    if (!mobileDrawer || !drawerBackdrop || mobileDrawer.hidden) return;
    mobileDrawer.hidden = true;
    drawerBackdrop.hidden = true;
    document.body.style.overflow = '';
    if (menuToggle) menuToggle.setAttribute('aria-expanded', 'false');
    if (lastTriggerBeforeDrawer && typeof lastTriggerBeforeDrawer.focus === 'function') {
      lastTriggerBeforeDrawer.focus();
      lastTriggerBeforeDrawer = null;
    }
  }

  if (menuToggle) menuToggle.addEventListener('click', openDrawer);
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);
  drawerLinks.forEach((link) => link.addEventListener('click', closeDrawer));

  /* ------------------------------------------------------------------------
     5. Project Technical Scope Modal
     ------------------------------------------------------------------------ */
  const PROJECT_DETAILS = {
    smilix: {
      category: 'Healthcare Web Platform',
      title: 'Smilix Dental Multispeciality Hospital',
      summary:
        'A patient-focused clinical web platform engineered for clarity across dental specialities, doctor profiles, and responsive appointment enquiries.',
      deliverables: [
        'Structured multi-section service architecture for dental specialities',
        'Mobile-first responsive layout tuned for patients on smartphones',
        'Clear clinical contact, timings, and appointment request pathways',
        'SEO metadata and accessible navigation semantics'
      ],
      url: 'https://nkumarnaveen2005-blip.github.io/smilix-dental-hospital/'
    },
    portfolio: {
      category: 'Developer Identity',
      title: 'Personal Developer Portfolio',
      summary:
        'Founder portfolio of Naveen Kumar N presenting full-stack web engineering, UI/UX execution, and direct contact channels.',
      deliverables: [
        'Clean typographic hierarchy and dark/light visual balance',
        'Organized project showcase with live repository and deployment links',
        'Responsive desktop, tablet, and mobile grid system',
        'Fast static asset delivery with zero heavy runtime overhead'
      ],
      url: 'https://nkumarnaveen2005-blip.github.io/portfolio/'
    },
    aiml: {
      category: 'AI & ML Engineering',
      title: 'AI/ML Research & Engineering Showcase',
      summary:
        'A dedicated technical showcase documenting applied machine learning systems, model experimentation, and practical engineering workflows.',
      deliverables: [
        'Structured breakdown of problem statements, datasets, and methodologies',
        'Interactive web presentation for applied AI/ML engineering builds',
        'Clear separation of model capabilities and reproducible workflows',
        'Cross-linked within the Nexora Digital Hub ecosystem'
      ],
      url: 'https://nkumarnaveen2005-blip.github.io/aiml-projects-showcase/'
    }
  };

  const modalBackdrop = document.getElementById('project-modal-backdrop');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalDismissBtn = document.getElementById('modal-dismiss');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalDeliverables = document.getElementById('modal-deliverables');
  const modalLiveLink = document.getElementById('modal-live-link');
  const projectModalButtons = document.querySelectorAll('[data-project-modal]');
  let lastTriggerBeforeModal = null;

  function openProjectModal(projectKey, triggerEl) {
    const data = PROJECT_DETAILS[projectKey];
    if (!data || !modalBackdrop) return;

    lastTriggerBeforeModal = triggerEl || document.activeElement;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalLiveLink.href = data.url;

    modalDeliverables.innerHTML = '';
    data.deliverables.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalDeliverables.appendChild(li);
    });

    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
    if (lastTriggerBeforeModal && typeof lastTriggerBeforeModal.focus === 'function') {
      lastTriggerBeforeModal.focus();
      lastTriggerBeforeModal = null;
    }
  }

  projectModalButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.getAttribute('data-project-modal'), btn);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modalDismissBtn) modalDismissBtn.addEventListener('click', closeProjectModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (event) => {
      if (event.target === modalBackdrop) {
        closeProjectModal();
      }
    });
  }

  /* Global Escape key handler for drawer and modal */
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (modalBackdrop && !modalBackdrop.hidden) {
        closeProjectModal();
      } else if (mobileDrawer && !mobileDrawer.hidden) {
        closeDrawer();
      }
    }
  });

  /* ------------------------------------------------------------------------
     6. Client Enquiry Form Validation & Instant Reference Screen
     ------------------------------------------------------------------------ */
  const enquiryForm = document.getElementById('enquiry-form');
  const confirmationScreen = document.getElementById('enquiry-confirmation');
  const resetEnquiryBtn = document.getElementById('reset-enquiry-btn');

  const nameInput = document.getElementById('client-name');
  const emailInput = document.getElementById('client-email');
  const phoneInput = document.getElementById('client-phone');
  const serviceSelect = document.getElementById('client-service');
  const briefTextarea = document.getElementById('client-brief');
  const briefCount = document.getElementById('brief-count');

  const errorMap = {
    name: document.getElementById('error-name'),
    email: document.getElementById('error-email'),
    phone: document.getElementById('error-phone'),
    service: document.getElementById('error-service'),
    brief: document.getElementById('error-brief')
  };

  function setFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) return;
    if (message) {
      inputEl.setAttribute('aria-invalid', 'true');
      inputEl.setAttribute('aria-describedby', errorEl.id);
      errorEl.textContent = message;
    } else {
      inputEl.removeAttribute('aria-invalid');
      inputEl.removeAttribute('aria-describedby');
      errorEl.textContent = '';
    }
  }

  function validateName() {
    const val = nameInput.value.trim();
    if (!val) {
      setFieldError(nameInput, errorMap.name, 'Please enter your full name.');
      return false;
    }
    if (val.length < 2) {
      setFieldError(nameInput, errorMap.name, 'Name must be at least 2 characters.');
      return false;
    }
    setFieldError(nameInput, errorMap.name, '');
    return true;
  }

  function validateEmail() {
    const val = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!val) {
      setFieldError(emailInput, errorMap.email, 'Please enter your email address.');
      return false;
    }
    if (!emailRegex.test(val)) {
      setFieldError(emailInput, errorMap.email, 'Please enter a valid email address.');
      return false;
    }
    setFieldError(emailInput, errorMap.email, '');
    return true;
  }

  function validatePhone() {
    const val = phoneInput.value.trim();
    const digitsOnly = val.replace(/\D/g, '');
    const allowedChars = /^[+\d\s()-]+$/;
    if (!val) {
      setFieldError(phoneInput, errorMap.phone, 'Please enter a phone or WhatsApp number.');
      return false;
    }
    if (!allowedChars.test(val) || digitsOnly.length < 7 || digitsOnly.length > 15) {
      setFieldError(phoneInput, errorMap.phone, 'Enter a valid 7 to 15 digit phone number.');
      return false;
    }
    setFieldError(phoneInput, errorMap.phone, '');
    return true;
  }

  function validateService() {
    const val = serviceSelect.value.trim();
    if (!val) {
      setFieldError(serviceSelect, errorMap.service, 'Please select the service you need.');
      return false;
    }
    setFieldError(serviceSelect, errorMap.service, '');
    return true;
  }

  function validateBrief() {
    const val = briefTextarea.value.trim();
    if (!val) {
      setFieldError(briefTextarea, errorMap.brief, 'Please provide a brief overview of your project.');
      return false;
    }
    if (val.length < 15) {
      setFieldError(briefTextarea, errorMap.brief, 'Please include at least 15 characters describing your needs.');
      return false;
    }
    if (val.length > 1000) {
      setFieldError(briefTextarea, errorMap.brief, 'Project brief must be 1000 characters or fewer.');
      return false;
    }
    setFieldError(briefTextarea, errorMap.brief, '');
    return true;
  }

  if (briefTextarea && briefCount) {
    briefTextarea.addEventListener('input', () => {
      const len = briefTextarea.value.length;
      briefCount.textContent = `${len} / 1000`;
      if (briefTextarea.hasAttribute('aria-invalid')) {
        validateBrief();
      }
    });
  }

  if (nameInput) nameInput.addEventListener('blur', validateName);
  if (emailInput) emailInput.addEventListener('blur', validateEmail);
  if (phoneInput) phoneInput.addEventListener('blur', validatePhone);
  if (serviceSelect) serviceSelect.addEventListener('change', validateService);
  if (briefTextarea) briefTextarea.addEventListener('blur', validateBrief);

  function generateReferenceId() {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `NXA-${yyyy}${mm}${dd}-${rand}`;
  }

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const checks = [
        { valid: validateName(), el: nameInput },
        { valid: validateEmail(), el: emailInput },
        { valid: validatePhone(), el: phoneInput },
        { valid: validateService(), el: serviceSelect },
        { valid: validateBrief(), el: briefTextarea }
      ];

      const firstInvalid = checks.find((item) => !item.valid);
      if (firstInvalid) {
        firstInvalid.el.focus();
        return;
      }

      const refId = generateReferenceId();
      const timestamp = new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short'
      });

      const payload = {
        refId,
        timestamp,
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        service: serviceSelect.value.trim(),
        brief: briefTextarea.value.trim()
      };

      document.getElementById('confirm-ref-id').textContent = payload.refId;
      document.getElementById('confirm-timestamp').textContent = payload.timestamp;
      document.getElementById('confirm-name').textContent = payload.name;
      document.getElementById('confirm-email').textContent = payload.email;
      document.getElementById('confirm-phone').textContent = payload.phone;
      document.getElementById('confirm-service').textContent = payload.service;
      document.getElementById('confirm-brief').textContent = payload.brief;

      const messageBody =
        `Hello Nexora AI Solutions,\n` +
        `Reference ID: ${payload.refId}\n` +
        `Name: ${payload.name}\n` +
        `Email: ${payload.email}\n` +
        `Phone: ${payload.phone}\n` +
        `Service: ${payload.service}\n` +
        `Brief: ${payload.brief}`;

      const whatsappLink = document.getElementById('confirm-whatsapp-link');
      const emailLink = document.getElementById('confirm-email-link');

      if (whatsappLink) {
        whatsappLink.href = `https://wa.me/917550326555?text=${encodeURIComponent(messageBody)}`;
      }
      if (emailLink) {
        const subject = `Project Enquiry [${payload.refId}] - ${payload.service}`;
        emailLink.href = `mailto:nkumarnaveen2005@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(messageBody)}`;
      }

      enquiryForm.hidden = true;
      confirmationScreen.hidden = false;
      confirmationScreen.focus();
    });
  }

  if (resetEnquiryBtn && enquiryForm && confirmationScreen) {
    resetEnquiryBtn.addEventListener('click', () => {
      enquiryForm.reset();
      if (briefCount) briefCount.textContent = '0 / 1000';
      setFieldError(nameInput, errorMap.name, '');
      setFieldError(emailInput, errorMap.email, '');
      setFieldError(phoneInput, errorMap.phone, '');
      setFieldError(serviceSelect, errorMap.service, '');
      setFieldError(briefTextarea, errorMap.brief, '');
      confirmationScreen.hidden = true;
      enquiryForm.hidden = false;
      nameInput.focus();
    });
  }
})();
