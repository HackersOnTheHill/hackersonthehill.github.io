/**
 * Minimal behavior for the landing page:
 * - Initialize AOS for page-load animation
 * - Pause banner animation while the modal is open
 * - Handle light/dark theme toggle
 */
(function() {
  "use strict";

  document.addEventListener('DOMContentLoaded', () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Page-load animation
    if (window.AOS) {
      AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        mirror: false,
        disable: prefersReducedMotion.matches
      });
    }

    const pushAnalytics = (payload) => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(payload);
    };

    // Usage insights: CTA clicks, modal opens/closes, and link/button interactions
    document.addEventListener('click', (event) => {
      const target = event.target.closest('a, button');
      if (!target) {
        return;
      }

      const analyticsTarget = target.closest('[data-analytics-event]');
      const { analyticsEvent, analyticsLocation, analyticsLabel } = analyticsTarget ? analyticsTarget.dataset : {};
      const isLink = target.tagName === 'A';
      const href = isLink ? target.getAttribute('href') : null;
      const url = isLink && href ? new URL(href, window.location.href) : null;
      const isExternal = !!(url && url.origin !== window.location.origin);
      const linkText = (target.textContent || '').trim().slice(0, 100);

      let eventName = analyticsEvent;
      if (!eventName) {
        if (target.closest('.info-bar') && isLink) {
          eventName = 'info_bar_click';
        } else if (isLink) {
          eventName = isExternal ? 'outbound_click' : 'link_click';
        } else {
          eventName = 'button_click';
        }
      }

      const payload = {
        event: eventName,
        page_path: window.location.pathname,
        page_title: document.title
      };

      if (analyticsLocation) {
        payload.location = analyticsLocation;
      }
      if (analyticsLabel) {
        payload.label = analyticsLabel;
      }

      payload.element_type = isLink ? 'link' : 'button';
      if (linkText) {
        payload.link_text = linkText;
      }
      if (isLink) {
        if (href) {
          payload.link_url = url ? url.href : href;
        }
        payload.link_external = isExternal;
      }

      pushAnalytics(payload);
    });

    // Newsletter modal open/close tracking
    const newsletterModal = document.getElementById('newsletterModal');
    if (newsletterModal) {
      newsletterModal.addEventListener('show.bs.modal', () => {
        pushAnalytics({ event: 'newsletter_modal_open' });
      });
      newsletterModal.addEventListener('hidden.bs.modal', () => {
        pushAnalytics({ event: 'newsletter_modal_close' });
      });
    }

    // Show the archive modal on load and on page taps for archive pages
    const archiveModal = document.getElementById('archiveLinksDisabledModal');
    const showArchiveModal = () => {
      if (!archiveModal || !document.body.classList.contains('archive-page')) {
        return;
      }
      if (document.body.classList.contains('archive-interactions-enabled')) {
        return;
      }
      if (!window.bootstrap || !window.bootstrap.Modal) {
        return;
      }
      if (archiveModal.classList.contains('show')) {
        return;
      }
      const instance = window.bootstrap.Modal.getInstance(archiveModal) || new window.bootstrap.Modal(archiveModal);
      instance.show();
    };

    showArchiveModal();

    const archiveContainer = document.querySelector('.archive-container');
    if (archiveContainer) {
      archiveContainer.addEventListener('click', (event) => {
        if (event.target.closest('#archiveLinksDisabledModal')) {
          return;
        }
        showArchiveModal();
      });
    }

    // Scroll depth tracking
    const scrollThresholds = [25, 50, 75, 100];
    const seenScrollDepth = new Set();
    let scrollTicking = false;
    const reportScrollDepth = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        if (!seenScrollDepth.has(100)) {
          pushAnalytics({ event: 'scroll_depth', percent: 100 });
          seenScrollDepth.add(100);
        }
        return;
      }
      const percent = Math.round((window.scrollY / scrollable) * 100);
      scrollThresholds.forEach((threshold) => {
        if (percent >= threshold && !seenScrollDepth.has(threshold)) {
          pushAnalytics({ event: 'scroll_depth', percent: threshold });
          seenScrollDepth.add(threshold);
        }
      });
    };
    const onScroll = () => {
      if (scrollTicking) {
        return;
      }
      scrollTicking = true;
      window.requestAnimationFrame(() => {
        reportScrollDepth();
        scrollTicking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    reportScrollDepth();

    // Section visibility tracking
    const seenSections = new Set();
    if ('IntersectionObserver' in window) {
      const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionName = entry.target.dataset.analyticsSection || entry.target.id;
            if (sectionName && !seenSections.has(sectionName)) {
              pushAnalytics({ event: 'section_view', section: sectionName });
              seenSections.add(sectionName);
            }
          }
        });
      }, { threshold: 0.5 });

      document.querySelectorAll('main section[id], main aside[id]').forEach((section) => {
        sectionObserver.observe(section);
      });
    }

    // Impact strip count-up
    const countupEls = document.querySelectorAll('[data-countup]');
    if (countupEls.length) {
      const setFinalCount = (el) => {
        const target = Number.parseInt(el.dataset.target, 10);
        if (!Number.isFinite(target)) {
          return;
        }
        const suffix = el.dataset.suffix || '';
        el.textContent = `${target}${suffix}`;
        el.dataset.counted = 'true';
      };

      const animateCount = (el) => {
        if (el.dataset.counted === 'true') {
          return;
        }
        const target = Number.parseInt(el.dataset.target, 10);
        if (!Number.isFinite(target)) {
          return;
        }
        const suffix = el.dataset.suffix || '';
        const duration = 1200;
        const startTime = performance.now();

        const step = (now) => {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const value = Math.round(eased * target);
          el.textContent = `${value}${suffix}`;

          if (progress < 1) {
            window.requestAnimationFrame(step);
          } else {
            el.dataset.counted = 'true';
          }
        };

        window.requestAnimationFrame(step);
      };

      if (prefersReducedMotion.matches) {
        countupEls.forEach(setFinalCount);
      } else if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCount(entry.target);
              obs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.4 });

        countupEls.forEach((el) => observer.observe(el));
      } else {
        countupEls.forEach(animateCount);
      }
    }

    // Pause banner animation when modal opens, resume when closed
    const modal2026 = document.getElementById('updates2026Modal');
    if (modal2026) {
      modal2026.addEventListener('show.bs.modal', () => {
        const banner = document.querySelector('.event-banner');
        if (banner) {
          banner.style.animationPlayState = 'paused';
        }
      });
      
      modal2026.addEventListener('hidden.bs.modal', () => {
        const banner = document.querySelector('.event-banner');
        if (banner) {
          banner.style.animationPlayState = 'running';
        }
      });
    }

    // Make banner sticky on load and release after initial scroll
    // Skip fade behavior on archive pages (keeps banner visible)
    const banner = document.querySelector('.event-banner');
    const isArchivePage = document.querySelector('.archive-container');
    
    if (banner && !isArchivePage) {
      const releaseThreshold = Math.max(window.innerHeight * 0.5, 320);
      const header = document.getElementById('header');
      const headerHeight = header?.offsetHeight || 0;
      
      const updateBanner = () => {
        const scrolled = window.scrollY >= releaseThreshold;
        banner.classList.toggle('is-hidden', scrolled);
        banner.classList.toggle('is-sticky', !scrolled);
        if (!scrolled) {
          banner.style.top = `${headerHeight}px`;
        }
      };
      
      updateBanner();
      window.addEventListener('scroll', updateBanner, { passive: true });
      window.addEventListener('resize', updateBanner);
    }

    // Dark Mode Toggle
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;

    const getPreferredTheme = () => {
      const savedTheme = localStorage.getItem('theme');
      if (savedTheme) {
        return savedTheme;
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    };

    const setTheme = (theme) => {
      document.documentElement.setAttribute('data-theme', theme);
      if (themeIcon) {
        if (theme === 'dark') {
          themeIcon.classList.remove('fa-moon');
          themeIcon.classList.add('fa-sun');
          themeToggle.setAttribute('aria-label', 'Switch to light mode');
        } else {
          themeIcon.classList.remove('fa-sun');
          themeIcon.classList.add('fa-moon');
          themeToggle.setAttribute('aria-label', 'Switch to dark mode');
        }
      }
    };

    const toggleTheme = () => {
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      setTheme(newTheme);
      localStorage.setItem('theme', newTheme);
    };

    if (themeToggle) {
      setTheme(getPreferredTheme());
      themeToggle.addEventListener('click', toggleTheme);
    }

    // Values: keep only one detail open for a lightweight accordion.
    const valuesStack = document.querySelector('#values .value-reveal-stack');
    if (valuesStack) {
      const valueDetails = Array.from(valuesStack.querySelectorAll('details.accordion-minimal'));

      valueDetails.forEach((detail) => {
        detail.addEventListener('toggle', () => {
          if (!detail.open) {
            return;
          }
          valueDetails.forEach((other) => {
            if (other !== detail) {
              other.open = false;
            }
          });
        });
      });
    }

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('theme')) {
        setTheme(e.matches ? 'dark' : 'light');
      }
    });

    // Close mobile nav when tapping outside the menu
    const navbarCollapse = document.getElementById('navbarNav');
    const navbarToggler = document.querySelector('.navbar-toggler');
    if (navbarCollapse && window.bootstrap && window.bootstrap.Collapse) {
      const collapseInstance = window.bootstrap.Collapse.getOrCreateInstance(navbarCollapse, { toggle: false });
      document.addEventListener('click', (event) => {
        if (!navbarCollapse.classList.contains('show')) {
          return;
        }
        const target = event.target;
        if (navbarCollapse.contains(target) || navbarToggler?.contains(target)) {
          return;
        }
        collapseInstance.hide();
      });
    }
  });
})();

/* Mark events whose last day has gone by, using the visitor's own calendar.
   The page then shows "Last" instead of "Next" without the site being rebuilt. */
(() => {
  const now = new Date();
  const today = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
  document.querySelectorAll('[data-event-date]').forEach((el) => {
    el.classList.toggle('is-past', el.dataset.eventDate < today);
  });
})();
