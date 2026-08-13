// ============ Typewriter effect for hero ============
document.addEventListener('DOMContentLoaded', () => {
  const el = document.getElementById('typewriter');
  const text = 'Dhruv Anand';
  let i = 0;

  function type() {
    if (i <= text.length) {
      el.textContent = text.slice(0, i);
      i++;
      setTimeout(type, 90);
    } else {
      el.style.borderRight = '2px solid transparent';
    }
  }
  type();

  // ============ Mobile nav toggle ============
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // ============ Footer year ============
  document.getElementById('year').textContent = new Date().getFullYear();

  // ============ Scroll-reveal for sections ============
  const revealTargets = document.querySelectorAll(
    '.timeline-item, .project-card, .skill-block, .meta-card'
  );
  revealTargets.forEach(t => {
    t.style.opacity = '0';
    t.style.transform = 'translateY(16px)';
    t.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealTargets.forEach(t => observer.observe(t));
});
