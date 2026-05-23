/* --- 1. Logika Efek Kursor Bergerak (Mouse Trailing) --- */
// Hanya diaktifkan pada perangkat non-touch (desktop/laptop)
if ('ontouchstart' in window === false) {
    const cursorBlur = document.getElementById('cursor-blur');
    
    document.addEventListener('mousemove', (e) => {
        cursorBlur.style.opacity = '0.4';
        const x = e.clientX;
        const y = e.clientY;
        
        // requestAnimationFrame digunakan untuk rendering gerakan yang halus
        requestAnimationFrame(() => {
            cursorBlur.style.left = `${x - 150}px`;
            cursorBlur.style.top = `${y - 150}px`;
        });
    });

    document.addEventListener('mouseleave', () => {
        cursorBlur.style.opacity = '0';
    });
}

/* --- 2. Logika Kontrol Audio Background --- */
const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');
const musicIcon = document.getElementById('music-icon');

// Mengatur volume audio (0.3 berarti volume 30% agar tidak mengagetkan pengunjung)
music.volume = 0.3; 

musicBtn.addEventListener('click', () => {
    if (music.paused) {
        music.play();
        musicIcon.classList.remove('fa-music');
        musicIcon.classList.add('fa-pause', 'rotating'); // Berubah jadi ikon pause & berputar
    } else {
        music.pause();
        musicIcon.classList.remove('fa-pause', 'rotating');
        musicIcon.classList.add('fa-music'); // Kembali menjadi ikon musik statis
    }
});