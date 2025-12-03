// NAV ACTIVE
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelectorAll('.navbar a').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// SEARCH FUNCTION
function searchFunction() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(input) ? 'flex' : 'none';
    });
}

// ==================== CAROUSEL MODERN CU ANIMATII ====================
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.carousel .slides img');
const dots = document.querySelectorAll('.dot');
let autoSlideInterval;

function showSlide(n) {
    // Ascunde toate
    slides.forEach(s => {
        s.classList.remove('active', 'prev');
    });
    dots.forEach(d => d.classList.remove('active'));

    // Arată cea nouă
    currentSlideIndex = (n + slides.length) % slides.length;
    slides[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');

    // Adaugă efect prev la cea veche
    if (slides[currentSlideIndex - 1]) {
        slides[currentSlideIndex - 1].classList.add('prev');
    } else if (slides[slides.length - 1]) {
        slides[slides.length - 1].classList.add('prev');
    }
}

function nextSlide() {
    showSlide(currentSlideIndex + 1);
}

function prevSlide() {
    showSlide(currentSlideIndex - 1);
}

function currentSlide(n) {
    showSlide(n);
}

// Auto-play
function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 5000);
}

function stopAutoSlide() {
    clearInterval(autoSlideInterval);
}

// Inițializare
if (slides.length > 0) {
    showSlide(0);
    startAutoSlide();

    // Pauză la hover
    document.querySelector('.carousel').addEventListener('mouseenter', stopAutoSlide);
    document.querySelector('.carousel').addEventListener('mouseleave', startAutoSlide);

    // Touch swipe mobil
    let touchStartX = 0;
    document.querySelector('.carousel').addEventListener('touchstart', e => {
        touchStartX = e.touches[0].clientX;
    });
    document.querySelector('.carousel').addEventListener('touchend', e => {
        const touchEndX = e.changedTouches[0].clientX;
        if (touchStartX - touchEndX > 50) nextSlide();
        if (touchEndX - touchStartX > 50) prevSlide();
    });
}

// THEME TOGGLE
document.getElementById('themeToggle').addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    document.getElementById('themeToggle').textContent = isDark ? 'Sun' : 'Moon';
});

// SCROLL TO TOP/BOTTOM
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function scrollToBottom() {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
}

// HELP MODAL
function showHelp() {
    document.getElementById('helpModal').style.display = 'block';
}

function closeHelp() {
    document.getElementById('helpModal').style.display = 'none';
}

// FORM VALIDATION
function validateForm() {
    const email = document.getElementById('email')?.value || '';
    const phone = document.getElementById('phone')?.value || '';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;

    if (email && !emailRegex.test(email)) {
        alert('Te rog introdu un email valid.');
        return false;
    }
    if (phone && !phoneRegex.test(phone)) {
        alert('Telefonul trebuie să aibă 10 cifre.');
        return false;
    }
    alert('Mesaj trimis cu succes!');
    return true;
}

// FORȚEAZĂ ANIMAȚIA CARDURILOR LA ÎNCĂRCARE
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach((card, i) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.animation = `fadeUp 0.6s ease forwards ${i * 0.1}s`;
        }, 100);
    });
});

// ASCUNDE UP LA TOP, DOWN LA BOTTOM
window.addEventListener('scroll', () => {
    const upBtn = document.querySelector('.scroll-btn:nth-child(1)');
    const downBtn = document.querySelector('.scroll-btn:nth-child(2)');
    const atTop = window.scrollY < 100;
    const atBottom = window.innerHeight + window.scrollY >= document.body.scrollHeight - 100;

    upBtn.style.opacity = atTop ? '0' : '1';
    upBtn.style.pointerEvents = atTop ? 'none' : 'auto';
    downBtn.style.opacity = atBottom ? '0' : '1';
    downBtn.style.pointerEvents = atBottom ? 'none' : 'auto';
});

// ==================== FORMULAR CONTACT CU AJAX (FĂRĂ REDIRECT) ====================
document.getElementById('contactForm')?.addEventListener('submit', async function(e) {
    e.preventDefault(); // oprește submit-ul clasic

    const form = e.target;
    const data = new FormData(form);
    const email = data.get('email');
    const phone = data.get('phone');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;

    if (!emailRegex.test(email)) {
        alert('Te rog introdu un email valid.');
        return;
    }
    if (!phoneRegex.test(phone)) {
        alert('Telefonul trebuie să aibă 10 cifre (ex: 0723456789).');
        return;
    }

    // Trimite cu Formspree prin fetch
    try {
        const response = await fetch('https://formspree.io/f/xvgvebba', { // ← SCHIMBĂ CU ENDPOINT-UL TĂU
            method: 'POST',
            body: data,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            document.getElementById('successMessage').style.display = 'block';
            document.getElementById('contactForm').style.display = 'none';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            alert('A apărut o eroare. Încearcă din nou.');
        }
    } catch (err) {
        alert('Nu am putut trimite mesajul. Verifică conexiunea.');
    }
});