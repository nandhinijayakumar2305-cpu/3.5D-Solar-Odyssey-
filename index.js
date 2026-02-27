const cursor = document.getElementById('cursor');
const startBtn = document.getElementById('start-btn');
const bgm = document.getElementById('bgm');
const navbar = document.getElementById('navbar');

// Handle Custom Cursor
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

// Handle Start Mission Overlay
startBtn.addEventListener('click', () => {
    const overlay = document.getElementById('overlay');
    overlay.style.opacity = '0';
    setTimeout(() => {
        overlay.style.display = 'none';
    }, 800);
    
    // Play Background Music
    bgm.volume = 0.2;
    bgm.play().catch(error => console.log("Audio play blocked by browser. Interaction required."));
});

// Handle Scroll Effects
window.addEventListener('scroll', () => {
    const scroll = window.pageYOffset;
    
    // Toggle Navbar visibility
    if (scroll > 300) {
        navbar.classList.add('visible');
    } else {
        navbar.classList.remove('visible');
    }
    
    // Hue rotate cursor on scroll
    cursor.style.filter = `hue-rotate(${scroll / 4}deg)`;
});

// Smooth scroll for Nav links
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});