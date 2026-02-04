/** Swiper Hero **/
const fraction = document.getElementById("fraction");
const slides = document.querySelectorAll(".swiper-hero .swiper-slide");
if (slides.length > 0){
    const slideCount = slides.length;
    fraction.textContent = `1 / ${slideCount}`;
    var swiperHero = new Swiper(".swiper-hero", {
        allowTouchMove: true,
        pagination: {
            el: ".swiper-hero-swiper-pagination",
            type: "progressbar",
            typeProgressbar: true
        },
        on: {
            slideChange: () => {
                fraction.textContent = `${swiperHero.realIndex + 1} / ${slideCount}`;
            }
        }
    });
}else{
    console.warn('No Hero Slides');
}
/** Swiper Hero **/

/** Sections Sliders **/
let swiperSlidersKeys = [ 'bestsellers', 'novelty', 'media', 'influencers-trust', 'popular-articles', 'choosing-beautician', 'join-instagram' ];
var swiperSlider = [];
for (let sliderClass of swiperSlidersKeys) {
    swiperSlider[sliderClass] = new Swiper("."+sliderClass+"-swiper-section", {
        spaceBetween: 24,
        pagination: {
            el: "."+sliderClass+"-swiper-pagination",
            type: "progressbar"
        },
        navigation: {
            nextEl: "."+sliderClass+"-swiper-button-next",
            prevEl: "."+sliderClass+"-swiper-button-prev",
        },
        slidesPerView: 'auto',
        // slidesPerView: 1.1,
        allowSlidePrev: true,
        allowSlideNext: true,
    });
}

/** Sections Sliders **/

/** Partners Logos Running Line **/
var swiperFromRightToLeft = new Swiper('.swiper-running-line__from-right-to-left', {
    // slidesPerView: 3,
    // spaceBetween: 30,
    slidesPerView: "auto",
    speed: 2000,
    loop: true,
    //allowTouchMove: false, // можно ещё отключить свайп
    autoplay: {
        delay: 0,
        reverseDirection: true,
        disableOnInteraction: false // или сделать так, чтобы восстанавливался autoplay после взаимодействия
    }
});
var swiperFromLeftToRight = new Swiper('.swiper-running-line__from-left-to-right', {
    // slidesPerView: 3,
    // spaceBetween: 30,
    slidesPerView: "auto",
    speed: 2000,
    loop: true,
    //allowTouchMove: false, // можно ещё отключить свайп
    autoplay: {
        delay: 0,
        disableOnInteraction: false // или сделать так, чтобы восстанавливался autoplay после взаимодействия
    }
});
/** Partners Logos Running Line **/

/** Faq **/
var questions = document.getElementsByClassName("question");
var i;
for (i = 0; i < questions.length; i++) {
    questions[i].addEventListener("click", function(event) {
        event.preventDefault();
        this.classList.toggle("active");
        var panel = this.nextElementSibling;
        console.log(this);
        if (panel.style.visibility === "visible") {
            this.style.backgroundImage = "url('/img/icons/plus.svg')";
            panel.style.paddingTop = "0";
            panel.style.height = "0";
            panel.style.visibility = "hidden";
        } else {
            this.style.backgroundImage = "url('/img/icons/minus.svg')";
            panel.style.paddingTop = "32px";
            panel.style.height = "auto";
            panel.style.visibility = "visible";
        }
    });
}
/** Faq **/


/** Image Lazy Loding **/
// Функція вибору URL залежно від media-запитів
function getBestSource(picture) {
    const sources = Array.from(picture.querySelectorAll('source'));
    for (const source of sources) {
        const media = source.getAttribute('media');
        if (!media || window.matchMedia(media).matches) {
            switch (media){
                case '(max-width: 767px)':
                    return '376';
                    break;
                case '(min-width: 768px) and (max-width: 1024px)':
                    return '1024';
                    break;
                case '(min-width: 1025px)':
                    return '1440';
                    break;
            }
            console.log(media);
            // return source.getAttribute('data-srcset');
        }
    }
    return '1440';
    // return picture.querySelector('img').getAttribute('data-src');
}
/**
 * Визначає URL зображення залежно від щільності пікселів (DPR).
 * @param {string} baseUrl - Базовий шлях до зображення (напр., 'image.png')
 * @returns {string} - Шлях до оптимізованого зображення
 */
function getScaledImageSource(baseUrl, pictureImgMediaWidth) {
    // Отримуємо коефіцієнт масштабування (за замовчуванням 1)
    const dpr = window.devicePixelRatio || 1;

    // Визначаємо множник (округлюємо вгору для кращої якості)
    let scale;
    if (dpr > 3) scale = '4x';
    else if (dpr > 2) scale = '3x';
    else if (dpr > 1) scale = '2x';
    else scale = '1x';

    // Повертаємо шлях з відповідним суфіксом
    // Приклад: 'image.png' -> 'image@2x.png'
    // return baseUrl.replace(/(\.[\w\d]+)$/, `_${scale}$1`);
    console.log(pictureImgMediaWidth)
    console.log(baseUrl)
    return baseUrl
        .replace(/-\d+(?=\.\w+$)/, `-${pictureImgMediaWidth}`)
        .replace(/(\.[\w\d]+)$/, `_${scale}.webp`);
}

// Завантаження файлу з відстеженням прогресу
async function loadWithProgress(url, progressBar, pictureImg) {
    const xhr = new XMLHttpRequest();
    // const progressBar = document.querySelector('.picture-container__progress-bar');
    // const progressBar = parent.nextElementSibling;
    // console.log(progressBar);

    xhr.open('GET', url, true);
    xhr.responseType = 'blob';
    // xhr.onloadstart = function() {
    //     img.dataset.processiing = 'true';
    // };
    xhr.onprogress = (event) => {
        if (event.lengthComputable) {
            const percent = (event.loaded / event.total) * 100;
            // console.log(percent);
            let linearGradient = '#930039 0 '+percent+'%, transparent '+percent+'% 100%'; // original color #42202D

            // progressBar.style.backgroundImage = 'linear-gradient(to right, '+linearGradient+')';
            progressBar.style.backgroundImage = 'linear-gradient(to right, '+linearGradient+')';
            //progressBar.style.width = percent + '%';
            //progressBar.innerText = Math.round(percent) + '%';
        }
    };
    xhr.onload = () => {
        if (xhr.status === 200) {
            const blob = xhr.response;
            const imgUrl = URL.createObjectURL(blob);
            pictureImg.src = imgUrl;
            pictureImg.dataset.loaded = 'true';
            // img.dataset.processiing = 'false';
            pictureImg.style.display = 'block';
        }
    };
    xhr.send();
}

const lazyPictures = document.querySelectorAll('.section-picture');

const pictureObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const picture = entry.target;
            const parent = picture.parentElement;
            const progressBar = parent.nextElementSibling;
            const sources = picture.querySelectorAll('source');
            const pictureImg = picture.querySelector('img');

            const pictureImgMediaWidth = getBestSource(picture);
            const currentSrc = getScaledImageSource(pictureImg.dataset.src, pictureImgMediaWidth);

            loadWithProgress(currentSrc, progressBar, pictureImg)
            // console.log(currentSrc);
            // // 1. Swap srcset for all <source> elements
            // sources.forEach(source => {
            //     if (source.dataset.srcset) {
            //         source.srcset = source.dataset.srcset;
            //     }
            // });
            //
            // // 2. Swap src for the fallback <img>
            // if (img.dataset.src) {
            //     img.src = img.dataset.src;
            // }

            // 3. Stop watching this element once loaded
            picture.classList.add('loaded');
            observer.unobserve(picture);
        }
    });
});

lazyPictures.forEach(pic => pictureObserver.observe(pic));
/** Image Lazy Loding **/