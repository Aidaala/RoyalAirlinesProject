let images = Array.from(document.querySelector('.fare-cards>div'));
let firstimage;
let lastimage;

const prevButton = document.querySelector('#prev-button');
const nextButton = document.querySelector('#next-button');

document.addEventListener('DOMContentLoaded', () => {
  // 1. SELECTORS
  const slideContainer = document.querySelector('.fare-cards');
  const slides = document.querySelectorAll('.fare-cards>div');
  const prevBtn = document.querySelector('#prev-button'); // Assuming you use these class names
  const nextBtn = document.querySelector('#next-button'); // Assuming you use these class names

  if (!slideContainer || !prevBtn || !nextBtn || slides.length === 0) {
    console.error("One or more carousel elements were not found. Check your class names!");
    return;
  }

  // 2. CONFIGURATION & STATE

  // --- Define the fixed pixel values from your CSS ---
  // Image width
  const IMAGE_WIDTH = 300;
  // Gap width (100px / 3 is approximately 33.3333...)
  const GAP_WIDTH = 100 / 3;

  // The precise distance for one full step (Image + Gap)
  const STEP_DISTANCE = IMAGE_WIDTH + GAP_WIDTH; // ~333.333px

  // The number of images visible in the viewport at any time.
  const SLIDES_VISIBLE = 3;

  // The current position/index (0 means the first image is framed)
  let currentSlideIndex = 0;

  // Calculate the maximum number of times the "Next" button can be clicked 
  // before the last image is perfectly framed.
  const totalPossibleClicks = slides.length - SLIDES_VISIBLE;

  // 3. CORE MOVEMENT FUNCTION
  function updateCarousel() {
    // Calculate the total pixel offset based on the current index
    const totalOffset = -currentSlideIndex * STEP_DISTANCE;

    // Use 'px' for precise movement to correctly account for the pixel gap
    slideContainer.style.transform = `translateX(${totalOffset}px)`;
  }

  // 4. EVENT LISTENERS

  // --- Next Button Logic ---
  nextBtn.addEventListener('click', () => {
    nextBtn.classList.remove('blocked');
    prevBtn.classList.remove('blocked');
    if (currentSlideIndex < totalPossibleClicks) {
      currentSlideIndex++;
      updateCarousel();
    }
    else {
      nextBtn.classList.add('blocked');
    }
    // Optional: Loop back to the start if you click 'Next' at the end
    // else { 
    //     currentSlideIndex = 0;
    //     updateCarousel();
    // }
  });

  // --- Previous Button Logic ---
  prevBtn.addEventListener('click', () => {
    prevBtn.classList.remove('blocked');
    nextBtn.classList.remove('blocked');
    if (currentSlideIndex > 0) {
      currentSlideIndex--;
      updateCarousel();
    }
    else {
      prevBtn.classList.add('blocked');
    }
    // Optional: Loop back to the end if you click 'Prev' at the start
    // else { 
    //     currentSlideIndex = totalPossibleClicks;
    //     updateCarousel();
    // }
  });

  // Initialize the carousel position (useful if you start at an index other than 0)
  updateCarousel();
});