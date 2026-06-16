const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
gsap.from(".hero-section",{
    opacity:0,
    y:-100,
    duration:2
})
gsap.to(".hero-img",{
    y:-20,
    duration:1,
    repeat:-1,
    yoyo:true,
    ease:"power1.inOut"
    
})
gsap.from(".card1, .card2, .card3",{
  y:80,
  opacity:0,
  stagger:0.2,
  duration:1,
  
  scrollTrigger:{
    
    trigger:".card",
    start:"top 80%"
  }
})
gsap.to(".emoji",{
  y:-10,
  repeat:-1,
  yoyo:true,
  duration:1
})
let cards = document.querySelectorAll(".card1, .card2, .card3");

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    gsap.to(card, {
      y: -15,
      scale: 1.05,
      duration: 0.3
    });
  });

  card.addEventListener("mouseleave", () => {
    gsap.to(card, {
      y: 0,
      scale: 1,
      duration: 0.3
    });
  });
});
// slider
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