let index = 0;
const slides = document.querySelector(".slides");
const total = document.querySelectorAll('.slides img').length;

setInterval(() => {
  index = (index + 1) % total; 
  slides.style.transform = `translateX(-${index * 100}%)`;
}, 3000);
