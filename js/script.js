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

  // ============ Interactive terminal ============
  const termInput = document.getElementById('terminalInput');
  const termOutput = document.getElementById('terminalOutput');

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function printLine(html, cls) {
    const line = document.createElement('p');
    line.className = 'term-line' + (cls ? ' ' + cls : '');
    line.innerHTML = html;
    termOutput.appendChild(line);
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  function printEcho(cmd) {
    printLine('<span class="prompt-sym">$</span> ' + escapeHtml(cmd), 'term-cmd');
  }

  function goTo(hash, label) {
    printLine(`→ jumping to ${label}…`, 'term-highlight');
    document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
  }

  const helpText = [
    'available commands:',
    '&nbsp;&nbsp;about · experience · projects · skills · contact · resume',
    '&nbsp;&nbsp;whoami · spurs · ls · clear',
    "(there may or may not be more if you know what you're doing)"
  ].join('<br>');

  function runCommand(raw) {
    const trimmed = raw.trim();
    const lower = trimmed.toLowerCase();

    if (!trimmed) return;

    printEcho(raw);

    if (lower === 'help') {
      printLine(helpText);
    } else if (lower === 'whoami') {
      printLine("Dhruv Anand — full stack SWE / forward deployed engineer. Palo Alto, CA. Spurs 'til I die.", 'term-cyan');
    } else if (lower === 'about') {
      goTo('#about', 'about');
    } else if (lower === 'experience' || lower === 'work') {
      goTo('#experience', 'experience');
    } else if (lower === 'projects') {
      goTo('#projects', 'projects');
    } else if (lower === 'skills') {
      goTo('#skills', 'skills');
    } else if (lower === 'contact') {
      goTo('#contact', 'contact');
    } else if (lower === 'resume') {
      printLine("→ resume downloads live in the contact section — scrolling there now.", 'term-highlight');
      document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    } else if (lower === 'ls') {
      printLine('about/  experience/  projects/  skills/  contact/  resume.pdf');
    } else if (lower === 'clear') {
      termOutput.innerHTML = '';
    } else if (lower === 'spurs' || lower === 'coys') {
      printLine('COYS 🤍 Come On You Spurs. I suffer every August through May and regret absolutely nothing.', 'term-cyan');
    } else if (lower.includes('sandwich')) {
      printLine('sudo: okay fine. 🥪 here\'s a virtual sandwich. now back to work.', 'term-highlight');
    } else if (lower.startsWith('sudo')) {
      printLine("dhruv is not in the sudoers file. this incident will be reported to Levy.", 'term-error');
    } else if (lower === 'golf') {
      printLine("still working on that slice. ask me again in a few years.", 'term-cyan');
    } else if (lower === 'gym') {
      printLine('currently on a consistent streak. probably.', 'term-cyan');
    } else if (['hi', 'hello', 'hey'].includes(lower)) {
      printLine('hey 👋 type \'help\' to look around.');
    } else {
      printLine(`command not found: ${escapeHtml(trimmed)} — type 'help' to see what's available.`, 'term-error');
    }
  }

  if (termInput) {
    termInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        runCommand(termInput.value);
        termInput.value = '';
      }
    });
  }

  // ============ Konami code easter egg ============
  const konamiSeq = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let konamiPos = 0;

  document.addEventListener('keydown', (e) => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (key === konamiSeq[konamiPos]) {
      konamiPos++;
      if (konamiPos === konamiSeq.length) {
        konamiPos = 0;
        triggerConfetti();
        if (termOutput) {
          printLine('🎉 konami code detected. achievement unlocked: certified nerd. COYS.', 'term-highlight');
        }
      }
    } else {
      konamiPos = (key === konamiSeq[0]) ? 1 : 0;
    }
  });

  function triggerConfetti() {
    const emojis = ['⚽', '🤍', '🎉', '✨'];
    for (let i = 0; i < 28; i++) {
      const piece = document.createElement('span');
      piece.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      piece.className = 'confetti-piece';
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.animationDuration = (2 + Math.random() * 1.5) + 's';
      piece.style.fontSize = (1 + Math.random() * 1.2) + 'rem';
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 3600);
    }
  }
});
