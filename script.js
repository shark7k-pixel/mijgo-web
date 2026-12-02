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
