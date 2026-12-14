// Video Play/Pause Overlay
document.querySelectorAll('[data-video-box]').forEach((box) => {
    const video = box.querySelector('video');
    const playBtn = box.querySelector('.video-play-btn');
    if (!video || !playBtn) return;

    const pauseOthers = () => {
        document.querySelectorAll('[data-video-box] video').forEach((other) => {
            if (other !== video && !other.paused) {
                other.pause();
            }
        });
    };

    playBtn.addEventListener('click', () => {
        pauseOthers();
        video.controls = true;
        video.play().catch(() => {});
    });

    video.addEventListener('play', () => {
        pauseOthers();
        box.classList.add('is-playing');
        video.controls = true;
    });

    video.addEventListener('pause', () => {
        if (video.ended || video.currentTime === 0) {
            box.classList.remove('is-playing');
        }
    });

    video.addEventListener('ended', () => {
        box.classList.remove('is-playing');
        video.controls = false;
        video.load();
    });
});

// Gallery Slider (3 per view) + Lightbox Pop-up
(async () => {
    const slider = document.querySelector('[data-gallery-slider]');
    const track = document.querySelector('[data-gallery-track]');
    const prevBtn = slider?.querySelector('.gallery-prev');
    const nextBtn = slider?.querySelector('.gallery-next');
    const lightbox = document.getElementById('gallery-lightbox');
    const lightboxImg = lightbox?.querySelector('.lightbox-img');
    if (!slider || !track || !lightbox || !lightboxImg) return;

    let images = [];
    try {
        const res = await fetch('assets/images/hinh-anh/gallery.json');
        if (!res.ok) return;
        images = await res.json();
    } catch {
        return;
    }
    if (!images.length) return;

    const getVisibleCount = () => (window.matchMedia('(max-width: 600px)').matches ? 1 : 3);
    let index = 0;
    let lightboxIndex = 0;

    images.forEach((src, i) => {
        const slide = document.createElement('div');
        slide.className = 'gallery-slide';
        const img = document.createElement('img');
        img.src = src;
        img.alt = `Hình ảnh Tã bỉm Mij:Go ${i + 1}`;
        img.addEventListener('click', () => openLightbox(i));
        slide.appendChild(img);
        track.appendChild(slide);
    });

    const updateSlider = () => {
        const visibleCount = getVisibleCount();
        const maxIndex = Math.max(0, images.length - visibleCount);
        if (index > maxIndex) index = maxIndex;
        track.style.transform = `translateX(-${(index * 100) / visibleCount}%)`;
        if (prevBtn) prevBtn.disabled = index <= 0;
        if (nextBtn) nextBtn.disabled = index >= maxIndex;
    };

    prevBtn?.addEventListener('click', () => {
        if (index > 0) {
            index -= 1;
            updateSlider();
        }
    });

    nextBtn?.addEventListener('click', () => {
        const maxIndex = Math.max(0, images.length - getVisibleCount());
        if (index < maxIndex) {
            index += 1;
            updateSlider();
        }
    });

    window.addEventListener('resize', updateSlider);

    const openLightbox = (i) => {
        lightboxIndex = i;
        lightboxImg.src = images[lightboxIndex];
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        lightbox.hidden = true;
        document.body.style.overflow = '';
    };

    lightbox.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
    lightbox.querySelector('.lightbox-prev')?.addEventListener('click', () => {
        lightboxIndex = (lightboxIndex - 1 + images.length) % images.length;
        lightboxImg.src = images[lightboxIndex];
    });
    lightbox.querySelector('.lightbox-next')?.addEventListener('click', () => {
        lightboxIndex = (lightboxIndex + 1) % images.length;
        lightboxImg.src = images[lightboxIndex];
    });
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
        if (!lightbox.hidden && e.key === 'Escape') closeLightbox();
    });

    updateSlider();
})();
