const slides = document.querySelectorAll(".slide");
const next = document.getElementById("nextSlide");
const prev = document.getElementById("prevSlide");

let currentSlide = 0;

function showSlide(index) {
    slides[currentSlide].classList.remove("active");

    currentSlide = index;

    slides[currentSlide].classList.add("active");
}

next.addEventListener("click", function() {
    showSlide((currentSlide + 1) % slides.length);
});

prev.addEventListener("click", function() {
    showSlide((currentSlide - 1 + slides.length) % slides.length);
});