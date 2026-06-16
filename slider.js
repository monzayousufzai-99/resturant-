var swiper = new Swiper(".mySwiper", {
  loop: true,

  centeredSlides: true,

  slidesPerView: 3,
  spaceBetween: 30,

  effect: "coverflow",

  coverflowEffect: {
    rotate: 20,
    stretch: 0,
    depth: 150,
    modifier: 1,
    scale: 1.05,
    slideShadows: false,
  },

  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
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