new Swiper('.card-wrapper', {
  loop: true,
  spaceBetween: 20,
  grabCursor: true,
  simulateTouch: true,
  allowTouchmove: true,
  touhRatio: 1,
  touchAngle: 45,
  threshold: 5,
  shortSwipes: true,
  longswipes: true,
  slideToClickedSide:true,

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  breakpoints: {
    0: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});






