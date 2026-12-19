// ========================================
// MOKSH RASTOGI — NETFLIX PORTFOLIO JS
// ========================================

/* ---------- NAVBAR SCROLL ---------- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  updateActiveNav();
});

/* ---------- ACTIVE NAV LINK ---------- */
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
}

/* ---------- HAMBURGER MENU ---------- */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  hamburger.classList.toggle('open');
});
document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

/* ---------- SMOOTH SCROLL ---------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ---------- COUNTER ANIMATION ---------- */
const counters = document.querySelectorAll('.stat-num');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-count'));
      let current = 0;
      const duration = 1500;
      const step = target / (duration / 16);
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          el.textContent = target;
          clearInterval(timer);
        } else {
          el.textContent = Math.floor(current);
        }
      }, 16);
      counterObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

/* ---------- SVG SKILL RING ANIMATION ---------- */
const CIRCUMFERENCE = 2 * Math.PI * 33; // r=33, viewBox 80x80 → ~207.3
const skillCards = document.querySelectorAll('.skill-card[data-pct]');
const ringObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const card = entry.target;
      const pct = parseInt(card.getAttribute('data-pct')) || 0;
      const ring = card.querySelector('.skill-ring-fill');
      if (ring) {
        const offset = CIRCUMFERENCE - (pct / 100) * CIRCUMFERENCE;
        ring.style.strokeDashoffset = offset;
      }
      ringObserver.unobserve(card);
    }
  });
}, { threshold: 0.25 });
skillCards.forEach(c => ringObserver.observe(c));

/* ---------- TIMELINE ANIMATION ---------- */
const timelineItems = document.querySelectorAll('.timeline-item');
const timelineObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });
timelineItems.forEach(item => timelineObserver.observe(item));

/* ---------- PROJECT DATA ---------- */
const projectData = {
  proj1: {
    title: 'MannMitra – Mental Wellness Platform',
    emoji: '🧠',
    bg: 'linear-gradient(135deg, #1a1a2e 0%, #e50914 80%)',
    match: '98% Match',
    year: 'Feb 2026 – Mar 2026',
    rating: '★★★★★ 5.0/5',
    stack: 'React 19, TypeScript, Tailwind CSS v4, shadcn/ui, Supabase, Recharts, Framer Motion',
    desc: 'A full-stack mental wellness platform engineered with 6 interactive modules (Dashboard, Journal, Insights, AI Companion, Mood Prediction, Settings) and deployed on Vercel. Combines mood trend visualization, smooth animations, secure authentication, and 24/7 AI companion support.',
    features: [
      '6 modules: Dashboard, Journal, Insights, AI Companion, Mood Prediction & Settings',
      'Built with React 19, TypeScript, Tailwind CSS v4, and shadcn/ui; deployed on Vercel',
      'Mood trend visualizations powered by Recharts',
      'Smooth UI transitions and micro-interactions with Framer Motion',
      'Integrated Supabase (PostgreSQL + Auth) and an AI companion chat for 24/7 support',
    ],
    live: '#',
    github: 'https://github.com/Moksh-Rastogi/mannmitra_ui',
  },
  proj2: {
    title: 'EHR System – Electronic Health Record',
    emoji: '🏥',
    bg: 'linear-gradient(135deg, #134e5e 0%, #71b280 100%)',
    match: '96% Match',
    year: 'Nov 2025 – Dec 2025',
    rating: '★★★★★ 4.9/5',
    stack: 'C++, FLTK, DSA, OOP',
    desc: 'A GUI-based Electronic Health Record system architected in C++ with FLTK. Demonstrates core data structures in a real-world healthcare application for fast lookups, chronological record tracking, and doctor-patient relationship modeling.',
    features: [
      'Hash tables for O(1) average patient and doctor lookup',
      'Doubly linked list for chronological medical history',
      'Graph (adjacency list) modeling many-to-many doctor-patient relationships',
      'Case-insensitive keyword search across 3 record fields (symptoms, diagnosis, prescription)',
      'Desktop graphical user interface built with FLTK',
    ],
    live: '#',
    github: 'https://github.com/Moksh-Rastogi/Electronic-Health-Record-System',
  },
  proj3: {
    title: 'Jarvis – AI Voice Assistant',
    emoji: '🤖',
    bg: 'linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%)',
    match: '97% Match',
    year: 'Jun 2025 – Jul 2025',
    rating: '★★★★★ 4.9/5',
    stack: 'Python, Kivy, SpeechRecognition, REST APIs, sounddevice',
    desc: 'A voice-activated desktop assistant built in Python with a Kivy UI. Supports hands-free productivity and everyday automation across news, weather, email, YouTube, Wikipedia, and system apps via integrated APIs.',
    features: [
      '15 voice commands (news, weather, email, YouTube, Wikipedia, system apps)',
      '4 integrated REST APIs for live information and actions',
      'Multithreaded speech recognition for responsive hands-free control',
      'Hotkey activation for quick command triggering',
      'Real-time audio-reactive UI built with Kivy and sounddevice',
    ],
    live: '#',
    github: null,
  },
};

/* ---------- MODAL ---------- */
function openModal(projId) {
  const data = projectData[projId];
  if (!data) return;

  const modal = document.getElementById('projectModal');
  const backdrop = document.getElementById('modalBackdrop');

  document.getElementById('modalTitle').textContent = data.title;
  document.getElementById('modalMatch').textContent = data.match;
  document.getElementById('modalYear').textContent = data.year;
  document.getElementById('modalRating').textContent = data.rating;
  document.getElementById('modalStack').textContent = data.stack;
  document.getElementById('modalDesc').textContent = data.desc;
  document.getElementById('modalLiveLink').href = data.live;
  const githubLink = document.getElementById('modalGithubLink');
  if (data.github) {
    githubLink.href = data.github;
    githubLink.style.display = '';
  } else {
    githubLink.style.display = 'none';
  }

  const thumb = document.getElementById('modalThumb');
  thumb.style.background = data.bg;
  thumb.textContent = data.emoji;
  thumb.style.fontSize = '5rem';

  const featuresEl = document.getElementById('modalFeatures');
  featuresEl.innerHTML = data.features.map(f => `<div class="modal-feature">${f}</div>`).join('');

  modal.classList.add('active');
  backdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('projectModal').classList.remove('active');
  document.getElementById('modalBackdrop').classList.remove('active');
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ---------- CONTACT FORM (FORMSPREE) ---------- */
document.getElementById('contactForm').addEventListener('submit', async function (e) {
  e.preventDefault();
  const form = this;
  const btn = document.getElementById('submitBtn');
  const action = form.getAttribute('action') || '';

  if (!action || action.includes('YOUR_FORM_ID')) {
    showToast('⚠️ Contact form not configured yet — add your Formspree form ID.');
    return;
  }

  btn.innerHTML = '<span class="btn-icon">⏳</span> Sending...';
  btn.disabled = true;

  const formData = new FormData(form);
  const subject = formData.get('subject');
  if (subject) {
    formData.set('_subject', `Portfolio Contact: ${subject}`);
  }

  try {
    const response = await fetch(action, {
      method: 'POST',
      body: formData,
      headers: { Accept: 'application/json' },
    });

    if (response.ok) {
      showToast('✅ Message sent! I\'ll respond ASAP.');
      btn.innerHTML = '<span class="btn-icon">✓</span> Sent!';
      btn.style.background = '#46d369';
      form.reset();
      setTimeout(() => {
        btn.innerHTML = '<span class="btn-icon">▶</span> Send Message';
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    } else {
      let errorMsg = '❌ Could not send message. Please try again.';
      try {
        const data = await response.json();
        if (data && Array.isArray(data.errors) && data.errors.length > 0) {
          errorMsg = `❌ ${data.errors.map(err => err.message).join(', ')}`;
        }
      } catch {
        // Ignore JSON parse errors and keep default message.
      }
      showToast(errorMsg);
      btn.innerHTML = '<span class="btn-icon">▶</span> Send Message';
      btn.disabled = false;
    }
  } catch {
    showToast('❌ Network error. Please check your connection or email me directly.');
    btn.innerHTML = '<span class="btn-icon">▶</span> Send Message';
    btn.disabled = false;
  }
});

/* ---------- TOAST ---------- */
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

/* ---------- SOCIAL CARD INTERACTION ---------- */
document.querySelectorAll('.social-card').forEach(card => {
  card.addEventListener('click', function (e) {
    const name = this.querySelector('.social-name').textContent;
    if (this.getAttribute('href') === '#') {
      e.preventDefault();
      if (name === 'Resume') showToast('📄 Resume download starting...');
    }
  });
});

/* ---------- SKILLS HOVER GLOW ---------- */
document.querySelectorAll('.skill-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.boxShadow = '0 12px 40px rgba(229, 9, 20, 0.25)';
  });
  card.addEventListener('mouseleave', () => {
    card.style.boxShadow = '';
  });
});

/* ---------- NETFLIX INTRO ANIMATION ---------- */
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  requestAnimationFrame(() => {
    document.body.style.transition = 'opacity 0.8s ease';
    document.body.style.opacity = '1';
  });
});

/* ---------- PARALLAX HERO ---------- */
window.addEventListener('scroll', () => {
  const heroImg = document.querySelector('.hero-bg-img');
  if (heroImg && window.scrollY < window.innerHeight) {
    heroImg.style.transform = `translateY(${window.scrollY * 0.3}px)`;
  }
});

/* ---------- PROJECT CARD ADD LIST ---------- */
const addedProjects = new Set();
document.querySelectorAll('.proj-btn.add').forEach(btn => {
  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    const card = this.closest('.project-card');
    const name = card.querySelector('.project-name').textContent;
    if (addedProjects.has(name)) {
      addedProjects.delete(name);
      this.textContent = '+ List';
      showToast(`Removed "${name}" from your list`);
    } else {
      addedProjects.add(name);
      this.textContent = '✓';
      this.style.borderColor = '#46d369';
      this.style.color = '#46d369';
      showToast(`Added "${name}" to your list! 👍`);
    }
  });
});

/* ---------- LIKE BUTTON WITH LOCAL STORAGE ---------- */
function getLikes() {
  try { return JSON.parse(localStorage.getItem('projectLikes')) || {}; } catch { return {}; }
}
function saveLikes(likes) {
  localStorage.setItem('projectLikes', JSON.stringify(likes));
}
function getLikedState() {
  try { return JSON.parse(localStorage.getItem('projectLikedState')) || {}; } catch { return {}; }
}
function saveLikedState(state) {
  localStorage.setItem('projectLikedState', JSON.stringify(state));
}

document.querySelectorAll('.proj-btn.like').forEach(btn => {
  const card = btn.closest('.project-card');
  const projId = card.id;
  const likes = getLikes();
  const likedState = getLikedState();
  const count = likes[projId] || 0;

  // Show count next to thumbs up
  btn.textContent = count > 0 ? `👍 ${count}` : '👍';

  // Restore liked style
  if (likedState[projId]) {
    btn.style.borderColor = '#46d369';
    btn.style.color = '#46d369';
  }

  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    const likes = getLikes();
    const likedState = getLikedState();

    if (likedState[projId]) {
      // Unlike
      likes[projId] = Math.max((likes[projId] || 1) - 1, 0);
      likedState[projId] = false;
      this.style.borderColor = '';
      this.style.color = '';
      showToast('👎 Like removed');
    } else {
      // Like
      likes[projId] = (likes[projId] || 0) + 1;
      likedState[projId] = true;
      this.style.borderColor = '#46d369';
      this.style.color = '#46d369';
      showToast('👍 Thanks for the love!');
    }

    saveLikes(likes);
    saveLikedState(likedState);
    this.textContent = likes[projId] > 0 ? `👍 ${likes[projId]}` : '👍';
    this.style.transform = 'scale(1.3)';
    setTimeout(() => { this.style.transform = ''; }, 300);
  });
});

/* ---------- TYPED EFFECT ON HERO ROLE ---------- */
const roleEl = document.querySelector('.hero-role');
if (roleEl) {
  const roles = ['B.Tech Student', 'Open Source Contributor', 'Problem Solver'];
  let ri = 0, ci = 0, deleting = false;
  function typeRole() {
    const current = roles[ri];
    if (!deleting) {
      roleEl.textContent = current.slice(0, ci + 1);
      ci++;
      if (ci === current.length) {
        deleting = true;
        setTimeout(typeRole, 2200);
        return;
      }
    } else {
      roleEl.textContent = current.slice(0, ci - 1);
      ci--;
      if (ci === 0) {
        deleting = false;
        ri = (ri + 1) % roles.length;
      }
    }
    setTimeout(typeRole, deleting ? 60 : 90);
  }
  setTimeout(typeRole, 1500);
}
