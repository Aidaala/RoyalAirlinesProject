var slides = document.querySelectorAll(".cover img");

var index = 0;
slides[index].classList.add("active");

function changeSlide() {
  slides[index].classList.remove("active");
  index = (index + 1) % slides.length; 
  slides[index].classList.add("active");
}

setInterval(changeSlide, 3000);
