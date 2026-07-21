// 1. MENU (MOBILE NAVIGATION)
const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', function() {
    navLinks.classList.toggle('active');
});

// 2. LIGHTBOX POP-UP GALERI (LENGKAP DENGAN CAPTION DESKRIPSI)
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxClose = document.querySelector('.lightbox-close');
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        lightbox.style.display = 'flex';
        lightboxImg.src = img.src;
        lightboxCaption.textContent = img.alt; // Menampilkan teks alt sebagai caption popup
    });
});

lightboxClose.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = 'none';
    }
});

// 3. VALIDASI FORM KONTAK MANUAL
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

contactForm.addEventListener('submit', function(event) {
    event.preventDefault();
    let isFormValid = true;

    // Validasi Nama
    if (nameInput.value.trim() === '') {
        nameInput.parentElement.classList.add('invalid');
        isFormValid = false;
    } else {
        nameInput.parentElement.classList.remove('invalid');
    }

    // Validasi Email dengan Regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailInput.value.trim() === '' || !emailRegex.test(emailInput.value.trim())) {
        emailInput.parentElement.classList.add('invalid');
        isFormValid = false;
    } else {
        emailInput.parentElement.classList.remove('invalid');
    }

    // Validasi Pesan
    if (messageInput.value.trim() === '') {
        messageInput.parentElement.classList.add('invalid');
        isFormValid = false;
    } else {
        messageInput.parentElement.classList.remove('invalid');
    }

    if (isFormValid) {
        alert('Terima kasih! Pesan Anda berhasil divalidasi dan siap dikirim.');
        contactForm.reset();
    }
});

// 4. PRELOADER SCREEN
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    preloader.style.opacity = '0';
    preloader.style.visibility = 'hidden';
});

// 5. JAM DIGITAL REAL-TIME
function updateDigitalClock() {
    const clockElement = document.getElementById('digital-clock');
    const now = new Date();
    
    let hours = String(now.getHours()).padStart(2, '0');
    let minutes = String(now.getMinutes()).padStart(2, '0');
    let seconds = String(now.getSeconds()).padStart(2, '0');
    
    clockElement.textContent = `${hours}:${minutes}:${seconds}`;
}
setInterval(updateDigitalClock, 1000);
updateDigitalClock();

// 6. DARK MODE TOGGLE SWITCH
const toggleSwitch = document.querySelector('#checkbox');

function switchTheme(e) {
    if (e.target.checked) {
        document.body.classList.add('dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
    }    
}

toggleSwitch.addEventListener('change', switchTheme, false);