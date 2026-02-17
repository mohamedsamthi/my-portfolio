// ============================================
// MODERN PORTFOLIO - JAVASCRIPT 2026
// ============================================

// ============================================
// PARTICLE BACKGROUND — injected into .wrap div
// Simulates the SCSS @for $i from 1 through 100
// ============================================

(function createParticles() {
    const wrap = document.getElementById('particleWrap');
    if (!wrap) return;

    const total = 100;
    const time  = 8; // seconds per cycle

    // Colour hues spread 0–300 across 100 particles
    for (let i = 1; i <= total; i++) {
        const hue  = (300 / total) * i;
        const size = Math.floor(Math.random() * 15) + 10; // 10–24 px

        // Random velocity (matches SCSS posOrNeg & random(50))
        const vx0     = (Math.random() * 50) * (Math.random() < 0.5 ? 1 : -1);
        const vy0     = -(Math.random() * 50);
        const gravity = 1.5;

        // Build keyframe string matching SCSS @for $i from 1 through 50
        let keyframeCSS = `@keyframes particleAnim${i} {`;
        let x = 0, y = 0, vx = vx0, vy = vy0;

        for (let k = 1; k <= 50; k++) {
            x  += vx;
            y  += vy;
            vy += gravity;
            keyframeCSS += `${k * 2}% { transform: translate3d(${x}px, ${y}px, 0); opacity: 1; }`;
        }
        keyframeCSS += '}';

        // Inject keyframe into document
        const style = document.createElement('style');
        style.textContent = keyframeCSS;
        document.head.appendChild(style);

        // Create particle element
        const dot = document.createElement('div');
        dot.className = 'c';
        dot.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            bottom: ${-size * 2}px;
            left: 50%;
            margin-left: ${-size / 2}px;
            background: hsla(${hue}, 100%, 60%, 0.9);
            box-shadow: 0 0 ${size / 2}px hsla(${hue}, 100%, 70%, 0.6);
            animation: particleAnim${i} ${time}s infinite linear;
            animation-delay: ${(i * (time / total)).toFixed(2)}s;
            transform: translate3d(0, 0, -600px);
            will-change: transform;
        `;
        wrap.appendChild(dot);
    }
})();

// ============================================
// Initialize AOS
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    AOS.init({ duration: 800, easing: 'ease-in-out', once: true, offset: 100 });
});

// ============================================
// Custom Cursor — hidden until first mouse move
// ============================================

const cursorDot     = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

if (cursorDot && cursorOutline && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = 0, mouseY = 0, cursorX = 0, cursorY = 0;

    cursorDot.style.opacity     = '0';
    cursorOutline.style.opacity = '0';

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.style.left    = mouseX + 'px';
        cursorDot.style.top     = mouseY + 'px';
        cursorDot.style.opacity = '1';
        cursorOutline.style.opacity = '0.5';
    });

    (function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;
        cursorOutline.style.left = cursorX + 'px';
        cursorOutline.style.top  = cursorY + 'px';
        requestAnimationFrame(animateCursor);
    })();

    document.querySelectorAll('a, button, .project-card, .skill-card').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorDot.style.transform     = 'translate(-50%, -50%) scale(1.5)';
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorDot.style.transform     = 'translate(-50%, -50%) scale(1)';
        });
    });
}

// ============================================
// Scroll Progress Bar
// ============================================

window.addEventListener('scroll', function () {
    const winScroll = document.documentElement.scrollTop;
    const height    = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    document.querySelector('.scroll-progress').style.width = ((winScroll / height) * 100) + '%';
});

// ============================================
// Navbar scroll + active link
// ============================================

const navbar   = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);

    let current = '';
    sections.forEach(sec => {
        if (window.scrollY >= sec.offsetTop - 200) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href').slice(1) === current);
    });
});

// ============================================
// Mobile Menu
// ============================================

const menuToggle = document.getElementById('menuToggle');
const navMenu    = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
    }
});

// ============================================
// Typing Animation
// ============================================

const typingText = document.querySelector('.typing-text');
const texts = ['Software Developer', 'Frontend Engineer', 'UI/UX Designer', 'React Developer', 'Web Developer'];
let textIndex = 0, charIndex = 0, isDeleting = false, typingSpeed = 100;

function type() {
    const current = texts[textIndex];
    typingText.textContent = isDeleting
        ? current.substring(0, charIndex - 1)
        : current.substring(0, charIndex + 1);
    charIndex += isDeleting ? -1 : 1;
    typingSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === current.length) { typingSpeed = 2000; isDeleting = true; }
    else if (isDeleting && charIndex === 0)          { isDeleting = false; textIndex = (textIndex + 1) % texts.length; typingSpeed = 500; }

    setTimeout(type, typingSpeed);
}
setTimeout(type, 1000);

// ============================================
// Smooth Scroll
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
    });
});

// ============================================
// Back to Top
// ============================================

const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => backToTop.classList.toggle('visible', window.scrollY > 500));
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ============================================
// Contact Form → sends to mohamedsamthi838@gmail.com
// ============================================

document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = document.getElementById('name').value.trim();
    const email   = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    const mailSubject = encodeURIComponent(subject || 'Portfolio Contact');
    const mailBody    = encodeURIComponent(`Name: ${name}\nFrom: ${email}\n\nMessage:\n${message}`);

    window.location.href = `mailto:mohamedsamthi838@gmail.com?subject=${mailSubject}&body=${mailBody}`;

    const btn = e.target.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;
    btn.innerHTML = '✅ Opening Email Client...';
    btn.disabled  = true;
    setTimeout(() => { btn.innerHTML = orig; btn.disabled = false; e.target.reset(); }, 3000);
});

// ============================================
// Skill Progress on Scroll
// ============================================

const skillBars = document.querySelectorAll('.skill-progress');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target, w = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => { bar.style.width = w; }, 200);
            skillObserver.unobserve(bar);
        }
    });
}, { threshold: 0.5 });
skillBars.forEach(b => skillObserver.observe(b));

// ============================================
// Stats Counter
// ============================================

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const end = parseInt(el.textContent);
            if (!isNaN(end)) {
                let start = null;
                (function step(ts) {
                    if (!start) start = ts;
                    const p = Math.min((ts - start) / 1500, 1);
                    el.textContent = Math.floor(p * end) + '+';
                    if (p < 1) requestAnimationFrame(step);
                })(performance.now());
            }
            statsObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-number').forEach(s => statsObserver.observe(s));

// ============================================
// Project Card Tilt
// ============================================

document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const rx = (e.clientY - r.top  - r.height / 2) / 10;
        const ry = (r.width  / 2 - (e.clientX - r.left)) / 10;
        card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ============================================
// Parallax Orbs
// ============================================

const orbs = document.querySelectorAll('.gradient-orb');
window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    orbs.forEach((orb, i) => { orb.style.transform = `translateY(${sy * (i + 1) * 0.5}px)`; });
});

// ============================================
// Load animation
// ============================================

window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    const hc = document.querySelector('.hero-content');
    if (hc) { hc.style.opacity = '1'; hc.style.transform = 'translateY(0)'; }
});

// ============================================
// Easter Egg — Konami Code
// ============================================

let kc = [];
const kp = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
document.addEventListener('keydown', e => {
    kc = [...kc.slice(-9), e.key];
    if (kc.join('') === kp.join('')) {
        document.body.style.animation = 'rainbow 2s infinite';
        setTimeout(() => { document.body.style.animation = ''; }, 5000);
    }
});

// Console
console.log('%c👋 Welcome to my portfolio!', 'font-size:24px;color:#00d4ff;font-weight:bold;');
console.log('%cBuilt with ❤️ by Mohamed Samthi', 'font-size:14px;color:#a0a0b2;');
console.log('%cLooking for a developer? Let\'s connect!', 'font-size:14px;color:#10b981;');