/** Menu **/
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