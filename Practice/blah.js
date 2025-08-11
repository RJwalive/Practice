document.addEventListener('DOMContentLoaded', function() {
  if (window.location.hash) {
    window.history.replaceState(null, null, window.location.pathname);
    window.scrollTo(0, 0);
  }

  const navLinks = document.querySelectorAll('a[href^="#"]');
  navLinks.forEach(function(link) {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  const sections = document.querySelectorAll('section:not(.home)');
  sections.forEach(function(section) {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
  });

  const homeSection = document.querySelector('.home');
  if (homeSection) {
    homeSection.style.opacity = '1';
    homeSection.style.transform = 'translateY(0)';
  }

  const highlights = document.querySelectorAll('.highlight');
  if (!highlights.length) {
    console.warn('No .highlight elements found on the page');
  } else {
    highlights.forEach(function(el, index) {
      setTimeout(function() {
        el.classList.add('active');
        setTimeout(function() {
          el.classList.remove('active');
        }, 3000);
      }, 200 + index * 250);
    });
  }
});