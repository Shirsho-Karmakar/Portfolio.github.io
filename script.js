// Nav highlight & scroll progress
const navLinks = document.querySelectorAll('nav a.nav-link');
const sections = [...document.querySelectorAll('section[id]')];
const scrollProgress = document.getElementById('scroll-progress');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.width = `${(scrollTop / docHeight) * 100}%`;

  let current = '';
  let minDistance = Infinity;

  sections.forEach(s => {
    const sectionTop = s.offsetTop;
    const distance = Math.abs(scrollTop - sectionTop + 120); // header offset
    if (distance < minDistance) {
      minDistance = distance;
      current = s.id;
    }
  });

  navLinks.forEach(l =>
    l.classList.toggle('active', l.getAttribute('href') === `#${current}`)
  );
});

navLinks.forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  const t = document.querySelector(a.getAttribute('href'));
  if (t) t.scrollIntoView({ behavior: 'smooth' });
}));

// Section fade in
const animatedSections = document.querySelectorAll('.animated-section');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => entry.isIntersecting && (entry.target.classList.add('visible'), observer.unobserve(entry.target)));
}, { threshold: 0.22 });
animatedSections.forEach(section => observer.observe(section));

// Typewriter
const typeTarget = document.querySelector('.typewriter');
if (typeTarget) {
  const phrases = [
    'Full-stack Hacker',
    'Linux Terminal Addict',
    'UI/UX Alchemist',
    'Code & Security Enthusiast'
  ];
  let i = 0, l = 0, d = 0;
  function type() {
    const ph = phrases[i];
    typeTarget.textContent = d ? ph.slice(0, --l) : (ph.slice(0, ++l));
    if (!d && l === ph.length) { d = 1; setTimeout(type, 1100); }
    else if (d && l === 0) { d = 0; i = (i + 1) % phrases.length; setTimeout(type, 350); }
    else setTimeout(type, d ? 48 : 90);
  }
  type();
}

// Skill bar animation
window.addEventListener('load', () => {
  document.querySelectorAll('.graph .fill').forEach(bar =>
    setTimeout(() => bar.style.width = bar.style.getPropertyValue('--bar'), 850)
  );
});

// Hacker cursor + trailing glow
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');
let mouseX = 0, mouseY = 0, posX = 0, posY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX; mouseY = e.clientY;
  cursor.style.left = mouseX + 'px'; cursor.style.top = mouseY + 'px';
});

function circleFollow() {
  posX += (mouseX - posX) * 0.18;
  posY += (mouseY - posY) * 0.18;
  follower.style.left = posX + 'px'; follower.style.top = posY + 'px';
  requestAnimationFrame(circleFollow);
}
circleFollow();

document.querySelectorAll('a,button,.project-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1.35)';
    cursor.style.background = '#baffc9';
    follower.style.transform = 'translate(-50%,-50%) scale(1.8)';
    follower.style.opacity = 0.22;
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform = 'translate(-50%,-50%) scale(1)';
    cursor.style.background = '#34ff18';
    follower.style.transform = 'translate(-50%,-50%) scale(1)';
    follower.style.opacity = 0.14;
  });
});

// Testimonials slider auto
(function () {
  const blocks = document.querySelectorAll('.testimonial-block');
  let idx = 0;
  function show(i) {
    blocks.forEach((t, x) => t.classList.toggle('active', i === x));
  }
  setInterval(() => { idx = (idx + 1) % blocks.length; show(idx) }, 4300);
  show(idx);
})();

// Contact form
const form = document.getElementById('contact-form');
const feedback = document.getElementById('form-feedback');
form.addEventListener('submit', e => {
  e.preventDefault();
  const name = form.name.value.trim(), email = form.email.value.trim();
  if (!name || !email) { feedback.textContent = "Name & Email required!"; feedback.style.color = "#fd7575"; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { feedback.textContent = "Invalid email address."; feedback.style.color = "#fd7575"; return; }
  feedback.textContent = "Sending..."; feedback.style.color = "#16ff7f";
  setTimeout(() => { feedback.textContent = "Thanks! I'll be in touch asap."; form.reset(); }, 1500);
});

// Copy email
const copyBtn = document.getElementById('copy-email');
copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText("your@email.com").then(() => {
    copyBtn.textContent = "Copied!"; setTimeout(() => copyBtn.textContent = "Copy Email 📋", 2000);
  });
});
