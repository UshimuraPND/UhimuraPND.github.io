// Плавное появление секций при скролле
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.section');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.15 });

    sections.forEach(section => observer.observe(section));

    // Клик по скриншоту — открыть в полном размере
    const screens = document.querySelectorAll('.screen-item');
    screens.forEach(img => {
        img.addEventListener('click', () => {
            const overlay = document.createElement('div');
            overlay.style.cssText = `
                position: fixed; inset: 0; z-index: 9999;
                background: rgba(0,0,0,0.9);
                display: flex; align-items: center; justify-content: center;
                cursor: zoom-out;
            `;
            const big = document.createElement('img');
            big.src = img.src;
            big.style.cssText = 'max-width: 92%; max-height: 92%; border-radius: 8px;';
            overlay.appendChild(big);
            overlay.addEventListener('click', () => overlay.remove());
            document.body.appendChild(overlay);
        });
    });
});