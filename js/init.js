// Використовуємо window.onload для 100% впевненості, що Swiper завантажений
window.addEventListener('load', () => {

    const initSwiper = () => {
        if (typeof Swiper === 'undefined') return;

        /** 1. Hero Слайдер (Пріоритет №0) **/
        var menuButton = document.querySelector('.menu-button');
        var closeMenuButton = document.querySelector('.close');
        var openMenu = function () {
            console.log('Open Menu')
            swiperMenu.slidePrev();
        };
        var closeMenu = function () {
            console.log('Close Menu')
            swiperMenu.slideNext();
        };
        var swiperMenu = new Swiper('.swiper-menu', {
            slidesPerView: 'auto',
            initialSlide: 1,
            resistanceRatio: 0,
            slideToClickedSlide: true,
            allowTouchMove: true,
            preventClicks: false,
            preventClicksPropagation: false,
            on: {
                slideChangeTransitionStart: function () {
                    var slider = this;
                    if (slider.activeIndex === 0) {
                        menuButton.classList.add('cross');
                        // required because of slideToClickedSlide
                        menuButton.removeEventListener('click', openMenu, true);
                        closeMenuButton.addEventListener('click', closeMenu, true);
                        //
                    } else {
                        menuButton.classList.remove('cross');
                    }
                },
                slideChangeTransitionEnd: function () {
                    var slider = this;
                    if (slider.activeIndex === 1) {
                        menuButton.addEventListener('click', openMenu, true);
                        closeMenuButton.removeEventListener('click', closeMenu, true);
                    }
                },
            },
        });
        /** Menu **/

        /** 1. Hero Слайдер (Пріоритет №1) **/
        const fraction = document.getElementById("fraction");
        const slides = document.querySelectorAll(".swiper-hero .swiper-slide");

        if (slides.length > 0) {
            const slideCount = slides.length;
            fraction.textContent = `1 / ${slideCount}`;
            const swiperHero = new Swiper(".swiper-hero", {
                lazy: true,
                preloadImages: false,
                allowTouchMove: true,
                pagination: { el: ".swiper-hero-swiper-pagination", type: "progressbar" },
                on: {
                    slideChange: () => {
                        fraction.textContent = `${swiperHero.realIndex + 1} / ${slideCount}`;
                    }
                }
            });
        }

        /** 2. Інші слайдери (Відкладена ініціалізація) **/
        let swiperSlidersKeys = ['bestsellers', 'novelty', 'media', 'influencers-trust', 'popular-articles', 'choosing-beautician', 'join-instagram'];

        // Ініціалізуємо кожен слайдер окремо в наступних кадрах анімації,
        // щоб не блокувати потік одним довгим циклом
        swiperSlidersKeys.forEach((sliderClass, index) => {
            setTimeout(() => {
                const selector = "." + sliderClass + "-swiper-section";
                if (document.querySelector(selector)) {
                    new Swiper(selector, {
                        spaceBetween: 24,
                        pagination: { el: "." + sliderClass + "-swiper-pagination", type: "progressbar" },
                        navigation: {
                            nextEl: "." + sliderClass + "-swiper-button-next",
                            prevEl: "." + sliderClass + "-swiper-button-prev",
                        },
                        slidesPerView: 'auto',
                        allowSlidePrev: true,
                        allowSlideNext: true,
                        // Додаємо lazy load для картинок всередині слайдів
                        lazy: true
                    });
                }
            }, index * 100); // Створюємо слайдери з інтервалом 100мс
        });
    };

    if ('requestIdleCallback' in window) {
        requestIdleCallback(initSwiper);
    } else {
        setTimeout(initSwiper, 100);
    }
});
/** Оптимізований вибір розміру: обчислюємо один раз, а не в циклі **/
const currentMediaWidth = (() => {
    const w = window.innerWidth;
    if (w < 768) return '376';
    if (w <= 1024) return '1024';
    if (w < 1920) return '1440';
    return '1920';
})();

const dprScale = (() => {
    const dpr = window.devicePixelRatio || 1;
    if (dpr > 3) return '4x';
    if (dpr > 2) return '3x';
    if (dpr > 1) return '2x';
    return '1x';
})();

/** Швидка збірка URL без складних регулярних виразів **/
function getScaledImageSource(baseUrl) {
    if (!baseUrl) return '';
    return baseUrl
        .replace(/-\d+(?=\.\w+$)/, `-${currentMediaWidth}`)
        .replace(/(\.[\w\d]+)$/, `_${dprScale}.webp`);
}

/** Завантаження з мінімальним навантаженням на потік **/
async function loadWithProgress(url, progressBar, pictureImg) {
    try {
        const response = await fetch(url);
        if (!response.ok) return;

        const reader = response.body.getReader();
        const contentLength = +response.headers.get('Content-Length');

        let receivedLength = 0;
        let chunks = [];
        let ticking = false;

        while(true) {
            const {done, value} = await reader.read();
            if (done) break;

            chunks.push(value);
            receivedLength += value.length;

            // Оновлюємо прогрес тільки через RequestAnimationFrame
            if (contentLength && !ticking) {
                ticking = true;
                requestAnimationFrame(() => {
                    const percent = (receivedLength / contentLength) * 100;
                    if (progressBar) {
                        progressBar.style.backgroundImage = `linear-gradient(to right, #930039 ${percent}%, transparent ${percent}%)`;
                    }
                    ticking = false;
                });
            }
        }

        const blob = new Blob(chunks);
        const imgUrl = URL.createObjectURL(blob);

        // Використовуємо decode() щоб браузер розпакував фото у фоні
        pictureImg.src = imgUrl;
        await pictureImg.decode();

        pictureImg.dataset.loaded = 'true';
        pictureImg.style.display = 'block';

        // Очищуємо пам'ять
        setTimeout(() => URL.revokeObjectURL(imgUrl), 100);

    } catch (e) {
        console.error("Load failed", e);
    }
}

/** Ініціалізація Search через делегування (менше обробників) **/
document.addEventListener('click', (e) => {
    if (e.target.closest('.search')) {
        const input = document.querySelector('.search-input');
        if (input) input.focus();
    }
}, {passive: true});

/** IntersectionObserver з налаштуваннями продуктивності **/
const pictureObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const picture = entry.target;
            const pictureImg = picture.querySelector('img');
            if (!pictureImg || !pictureImg.dataset.src) return;

            const progressBar = picture.parentElement.nextElementSibling;
            const currentSrc = getScaledImageSource(pictureImg.dataset.src);

            loadWithProgress(currentSrc, progressBar, pictureImg);

            picture.classList.add('loaded');
            pictureObserver.unobserve(picture);
        }
    });
}, { rootMargin: '50px' }); // Починаємо вантажити трохи заздалегідь

// Запуск спостереження
document.querySelectorAll('.section-picture').forEach(pic => pictureObserver.observe(pic));
