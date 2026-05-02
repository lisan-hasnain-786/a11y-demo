// Navigation Menu Toggle
document.addEventListener('DOMContentLoaded', function() {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav');

  if (menuToggle) {
    menuToggle.addEventListener('click', function() {
      nav.classList.toggle('active');
    });
  }

  // Close menu when a link is clicked
  const navLinks = document.querySelectorAll('nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      nav.classList.remove('active');
    });
  });

  // Submenu toggle on mobile
  const submenuItems = document.querySelectorAll('nav > ul > li');
  submenuItems.forEach(item => {
    const link = item.querySelector('a');
    const submenu = item.querySelector('.submenu');
    
    if (submenu) {
      link.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          item.classList.toggle('open');
        }
      });

      // Keyboard navigation
      link.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          const firstSubmenuLink = submenu.querySelector('a');
          if (firstSubmenuLink) {
            firstSubmenuLink.focus();
          }
        }
      });

      const submenuLinks = submenu.querySelectorAll('a');
      submenuLinks.forEach((subLink, index) => {
        subLink.addEventListener('keydown', function(e) {
          if (e.key === 'ArrowUp' && index === 0) {
            e.preventDefault();
            link.focus();
          } else if (e.key === 'ArrowDown' && index === submenuLinks.length - 1) {
            e.preventDefault();
            const nextItem = item.nextElementSibling;
            if (nextItem) {
              nextItem.querySelector('a').focus();
            }
          }
        });
      });
    }
  });

  // Tab Panel Functionality
  const tabButtons = document.querySelectorAll('[role="tab"]');
  tabButtons.forEach(button => {
    button.addEventListener('click', function() {
      const tablist = button.closest('[role="tablist"]');
      const tabpanels = tablist.parentElement.querySelectorAll('[role="tabpanel"]');
      
      // Remove active state from all buttons
      tablist.querySelectorAll('[role="tab"]').forEach(btn => {
        btn.setAttribute('aria-selected', 'false');
        btn.removeAttribute('tabindex');
      });

      // Add active state to clicked button
      button.setAttribute('aria-selected', 'true');
      button.setAttribute('tabindex', '0');

      // Hide all panels
      tabpanels.forEach(panel => {
        panel.hidden = true;
      });

      // Show selected panel
      const panelId = button.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);
      if (panel) {
        panel.hidden = false;
      }
    });

    // Keyboard navigation for tabs
    button.addEventListener('keydown', function(e) {
      const tablist = button.closest('[role="tablist"]');
      const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
      const currentIndex = tabs.indexOf(button);

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prevIndex = currentIndex > 0 ? currentIndex - 1 : tabs.length - 1;
        tabs[prevIndex].click();
        tabs[prevIndex].focus();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const nextIndex = currentIndex < tabs.length - 1 ? currentIndex + 1 : 0;
        tabs[nextIndex].click();
        tabs[nextIndex].focus();
      } else if (e.key === 'Home') {
        e.preventDefault();
        tabs[0].click();
        tabs[0].focus();
      } else if (e.key === 'End') {
        e.preventDefault();
        tabs[tabs.length - 1].click();
        tabs[tabs.length - 1].focus();
      }
    });
  });

  // Modal Functionality
  const modalTriggers = document.querySelectorAll('[data-modal-trigger]');
  const modals = document.querySelectorAll('.modal');
  const modalCloseButtons = document.querySelectorAll('.modal-close');

  modalTriggers.forEach(trigger => {
    trigger.addEventListener('click', function(e) {
      e.preventDefault();
      const modalId = this.getAttribute('data-modal-trigger');
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.classList.add('active');
        // Focus on modal content
        const closeButton = modal.querySelector('.modal-close');
        if (closeButton) {
          closeButton.focus();
        }
        // Trap focus within modal
        trapModalFocus(modal);
      }
    });
  });

  modalCloseButtons.forEach(button => {
    button.addEventListener('click', function() {
      const modal = this.closest('.modal');
      if (modal) {
        modal.classList.remove('active');
      }
    });
  });

  // Close modal when clicking outside
  modals.forEach(modal => {
    modal.addEventListener('click', function(e) {
      if (e.target === modal) {
        modal.classList.remove('active');
      }
    });
  });

  function trapModalFocus(modal) {
    const focusableElements = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    modal.addEventListener('keydown', function(e) {
      if (e.key === 'Escape') {
        modal.classList.remove('active');
      }
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    });
  }

  // Carousel Functionality
  const carousels = document.querySelectorAll('.carousel');
  carousels.forEach(carousel => {
    const slides = carousel.querySelector('.carousel-slides');
    const prevBtn = carousel.querySelector('[data-carousel-prev]');
    const nextBtn = carousel.querySelector('[data-carousel-next]');
    const indicators = carousel.querySelectorAll('.carousel-indicator');
    let currentSlide = 0;

    function showSlide(n) {
      const totalSlides = carousel.querySelectorAll('.carousel-slide').length;
      if (n >= totalSlides) currentSlide = 0;
      if (n < 0) currentSlide = totalSlides - 1;

      slides.style.transform = `translateX(-${currentSlide * 100}%)`;

      indicators.forEach((indicator, index) => {
        if (index === currentSlide) {
          indicator.classList.add('active');
          indicator.setAttribute('aria-current', 'page');
        } else {
          indicator.classList.remove('active');
          indicator.removeAttribute('aria-current');
        }
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function() {
        currentSlide--;
        showSlide(currentSlide);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function() {
        currentSlide++;
        showSlide(currentSlide);
      });
    }

    indicators.forEach((indicator, index) => {
      indicator.addEventListener('click', function() {
        currentSlide = index;
        showSlide(currentSlide);
      });
    });

    // Keyboard navigation
    carousel.addEventListener('keydown', function(e) {
      if (e.key === 'ArrowLeft') {
        currentSlide--;
        showSlide(currentSlide);
      } else if (e.key === 'ArrowRight') {
        currentSlide++;
        showSlide(currentSlide);
      }
    });

    showSlide(currentSlide);
  });

  // Form Validation
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', function(e) {
      let isValid = true;
      const requiredFields = form.querySelectorAll('[required]');

      requiredFields.forEach(field => {
        const group = field.closest('.form-group');
        if (!field.value.trim()) {
          isValid = false;
          group.classList.add('has-error');
          const errorMsg = group.querySelector('.error');
          if (!errorMsg) {
            const err = document.createElement('div');
            err.className = 'error';
            err.textContent = 'This field is required';
            group.appendChild(err);
          }
        } else {
          group.classList.remove('has-error');
          const errorMsg = group.querySelector('.error');
          if (errorMsg) {
            errorMsg.remove();
          }
        }
      });

      if (!isValid) {
        e.preventDefault();
      }
    });
  });

  // Keyboard Trap Demonstration
  const trapContainer = document.getElementById('keyboard-trap');
  if (trapContainer) {
    const trapElements = trapContainer.querySelectorAll('button');
    const firstButton = trapElements[0];
    const lastButton = trapElements[trapElements.length - 1];

    lastButton.addEventListener('keydown', function(e) {
      if (e.key === 'Tab' && !e.shiftKey) {
        e.preventDefault();
        firstButton.focus();
      }
    });

    firstButton.addEventListener('keydown', function(e) {
      if (e.key === 'Tab' && e.shiftKey) {
        e.preventDefault();
        lastButton.focus();
      }
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href !== '#' && document.querySelector(href)) {
        e.preventDefault();
        document.querySelector(href).scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });
});
