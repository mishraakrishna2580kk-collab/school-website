// Initialize Lucide Icons
lucide.createIcons();

// ===== MOBILE MENU =====
const mobileToggle = document.getElementById('mobileToggle');
const mobileMenu = document.getElementById('mobileMenu');
mobileToggle.addEventListener('click', () => mobileMenu.classList.toggle('open'));
document.querySelectorAll('.mobile-menu a').forEach(a => {
    a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    document.getElementById('backToTop').classList.toggle('visible', window.scrollY > 500);
});

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 200) current = s.getAttribute('id');
    });
    document.querySelectorAll('.nav-links a').forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
});

// ===== ANIMATED COUNTERS =====
let countersStarted = false;
function animateCounters() {
    document.querySelectorAll('.stat-num').forEach(el => {
        const target = +el.dataset.target;
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        const timer = setInterval(() => {
            current += step;
            if (current >= target) { current = target; clearInterval(timer); }
            el.textContent = Math.floor(current).toLocaleString() + (el.closest('.stat-item').querySelector('.stat-label').textContent.includes('%') ? '%' : '+');
        }, 16);
    });
}

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (!countersStarted && entry.target.closest('.stats')) {
                countersStarted = true;
                animateCounters();
            }
        }
    });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ===== TESTIMONIAL SLIDER =====
const slider = document.getElementById('testimonialSlider');
const cards = slider.children;
const dotsContainer = document.getElementById('testimonialDots');
let currentSlide = 0;

// Create dots
for (let i = 0; i < cards.length; i++) {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
}

function goToSlide(n) {
    currentSlide = n;
    slider.style.transform = `translateX(-${n * 100}%)`;
    dotsContainer.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === n));
}

// Auto-slide every 5 seconds
setInterval(() => goToSlide((currentSlide + 1) % cards.length), 5000);

// ===== FAQ ACCORDION =====
function toggleFaq(el) {
    const item = el.parentElement;
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(f => f.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
}

// ===== COURSE MODAL =====
function openModal(title, desc, dur, inst, link, color) {
    document.getElementById('mTitle').textContent = title;
    document.getElementById('mDesc').textContent = desc;
    document.getElementById('mDur').textContent = dur;
    document.getElementById('mInst').textContent = inst;
    document.getElementById('mLink').href = link;
    document.getElementById('mHead').style.background = color;
    document.getElementById('courseModal').classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeModal() {
    document.getElementById('courseModal').classList.remove('open');
    document.body.style.overflow = '';
}
document.getElementById('courseModal').addEventListener('click', e => {
    if (e.target.id === 'courseModal') closeModal();
});

// ===== GALLERY LIGHTBOX =====
function openLightbox(el) {
    const img = el.querySelector('img');
    document.getElementById('lbImg').src = img.src;
    document.getElementById('lightbox').classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeLightbox() {
    document.getElementById('lightbox').classList.remove('open');
    document.body.style.overflow = '';
}
document.getElementById('lightbox').addEventListener('click', e => {
    if (e.target.id === 'lightbox') closeLightbox();
});

// ===== TOAST NOTIFICATION =====
function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
}

// ===== CONTACT FORM (sends to x1902243@gmail.com via Formsubmit.co) =====
function handleSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('fname').value.trim();
    const email = document.getElementById('femail').value.trim();
    const msg = document.getElementById('fmsg').value.trim();
    let valid = true;

    // Reset errors
    document.querySelectorAll('.form-error').forEach(el => el.classList.remove('show'));

    if (!name) { document.getElementById('fnameErr').classList.add('show'); valid = false; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { document.getElementById('femailErr').classList.add('show'); valid = false; }
    if (!msg) { document.getElementById('fmsgErr').classList.add('show'); valid = false; }

    if (valid) {
        const btn = document.getElementById('submitBtn');
        btn.textContent = 'Sending...';
        btn.disabled = true;
        btn.style.opacity = '0.7';

        // Collect form data and send to Formsubmit.co
        const formData = new FormData(document.getElementById('contactForm'));
        
        fetch('https://formsubmit.co/ajax/x1902243@gmail.com', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showToast(`✅ Thank you, ${name}! Your message has been sent successfully.`);
                document.getElementById('contactForm').reset();
            } else {
                showToast('⚠️ Something went wrong. Please try again.');
            }
        })
        .catch(() => {
            showToast('⚠️ Network error. Please check your connection and try again.');
        })
        .finally(() => {
            btn.textContent = 'Send Message';
            btn.disabled = false;
            btn.style.opacity = '1';
        });
    }
    return false;
}

// ===== NEWSLETTER =====
function subscribeNewsletter() {
    const email = document.getElementById('nlEmail').value.trim();
    if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('🎉 Subscribed successfully! Welcome aboard.');
        document.getElementById('nlEmail').value = '';
    } else {
        showToast('⚠️ Please enter a valid email address.');
    }
}

// ===== KEYBOARD ACCESSIBILITY =====
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeModal(); closeLightbox(); }
});
