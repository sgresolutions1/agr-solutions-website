/* ==========================================================================
   AGR Solutions LLC — Client-Side Interactivity
   - Mobile navigation menu
   - FAQ accordion
   - Redacted Closing Statement lightbox modal
   - Cash Offer Form (FormSubmit AJAX + offline/blocked fallback)
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- Mobile Menu ---------- */
  var menuToggle = document.querySelector('[data-menu-toggle]');
  var mobileMenu = document.querySelector('[data-mobile-menu]');

  function closeMobileMenu() {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      var isOpen = mobileMenu.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMobileMenu);
    });
  }

  /* ---------- FAQ Accordion ---------- */
  document.querySelectorAll('.faq-trigger').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var item = trigger.closest('.faq-item');
      if (!item) return;
      var wasOpen = item.classList.contains('is-open');
      var list = item.closest('.faq-list');

      if (list) {
        list.querySelectorAll('.faq-item.is-open').forEach(function (openItem) {
          openItem.classList.remove('is-open');
          var btn = openItem.querySelector('.faq-trigger');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        });
      }

      if (!wasOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- Closing Statement Lightbox Modal ---------- */
  var modal = document.getElementById('closing-modal');
  var modalCloseBtn = modal ? modal.querySelector('[data-modal-close]') : null;
  var lastFocusedEl = null;

  function openModal() {
    if (!modal) return;
    lastFocusedEl = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('[data-open-closing-modal]').forEach(function (btn) {
    btn.addEventListener('click', openModal);
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeModal();
      closeMobileMenu();
    }
  });

  /* ---------- Cash Offer Form (FormSubmit AJAX + Fallback) ---------- */
  var FORMSUBMIT_AJAX_URL = 'https://formsubmit.co/ajax/agrsolutionsllc@gmail.com';
  var SUCCESS_MESSAGE = "Got it \u2014 thanks! We'll review your property and reach out shortly.";

  document.querySelectorAll('.offer-form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var statusEl = form.querySelector('.form-status');
      var submitBtn = form.querySelector('button[type="submit"]');
      var originalBtnText = submitBtn ? submitBtn.textContent : 'Request My Cash Offer';

      if (statusEl) {
        statusEl.className = 'form-status';
        statusEl.textContent = '';
      }

      // Honeypot spam guard
      var honey = form.querySelector('input[name="_honey"]');
      if (honey && honey.value) {
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }

      var formData = new FormData(form);
      var payload = {};
      formData.forEach(function (value, key) {
        payload[key] = value;
      });
      payload._captcha = 'false';
      payload._template = 'table';

      fetch(FORMSUBMIT_AJAX_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      })
        .then(function (response) {
          if (!response.ok) {
            throw new Error('Request failed with status ' + response.status);
          }
          return response.json();
        })
        .then(function () {
          if (statusEl) {
            statusEl.className = 'form-status is-success';
            statusEl.textContent = SUCCESS_MESSAGE;
          }
          form.reset();
        })
        .catch(function () {
          if (statusEl) {
            statusEl.className = 'form-status is-error';
            statusEl.innerHTML =
              'We could not submit the form automatically right now. Please call or text us directly at ' +
              '<a href="tel:+13056997145">(305) 699-7145</a> or email ' +
              '<a href="mailto:agrsolutionsllc@gmail.com">agrsolutionsllc@gmail.com</a> with your property details.';
          }
        })
        .finally(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
          }
        });
    });
  });
})();
