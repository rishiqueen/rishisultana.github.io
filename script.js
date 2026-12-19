const root = document.documentElement;
const mode = document.getElementById('mode');

try {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') {
        root.dataset.theme = saved;
    }
} catch (error) {}

mode?.addEventListener('click', () => {
    const dark = root.dataset.theme === 'dark' ||
        (!root.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
    const next = dark ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (error) {}
});

const lightbox = document.getElementById('lightbox');

if (lightbox) {
    const photo = document.getElementById('lightbox-image');
    const caption = document.getElementById('lightbox-caption');

    document.querySelectorAll('.gallery-image').forEach(button => {
        button.addEventListener('click', () => {
            const image = button.querySelector('img');
            photo.src = image.currentSrc || image.src;
            photo.alt = image.alt;
            caption.textContent = button.closest('figure')?.querySelector('figcaption')?.textContent.trim() || '';
            lightbox.showModal();
        });
    });

    lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('click', event => {
        if (event.target === lightbox) lightbox.close();
    });
}

document.querySelectorAll(".gallery").forEach(gallery => {
    const slides = gallery.querySelectorAll("figure");
    const controls = gallery.nextElementSibling;

    if (!slides.length || !controls?.matches(".gallery-controls")) return;

    const prev = controls.querySelector(".gallery-prev");
    const next = controls.querySelector(".gallery-next");
    const counter = controls.querySelector(".gallery-counter");

    let current = 0;

    function showSlide(index) {
        current = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === current);
        });

        counter.textContent = `${current + 1} / ${slides.length}`;
    }

    prev.addEventListener("click", () => showSlide(current - 1));
    next.addEventListener("click", () => showSlide(current + 1));

    showSlide(0);
});