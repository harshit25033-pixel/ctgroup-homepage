const slides = document.querySelector('.slides');
const slideCount = document.querySelectorAll('.slide').length;
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');
const dots = document.querySelectorAll('.dot');

let currentIndex = 0;

function goToSlide(index) {
  slides.style.transform = `translateX(-${index * 100}vw)`;
  currentIndex = index;
  updateDots();
}

function updateDots() {
  dots.forEach(dot => dot.classList.remove('active'));
  dots[currentIndex].classList.add('active');
}

nextBtn.addEventListener('click', () => {
  const newIndex = (currentIndex + 1) % slideCount;
  goToSlide(newIndex);
});

prevBtn.addEventListener('click', () => {
  const newIndex = (currentIndex - 1 + slideCount) % slideCount;
  goToSlide(newIndex);
});

dots.forEach((dot, idx) => {
  dot.addEventListener('click', () => {
    goToSlide(idx);
  });
});

// Auto slide every 5 seconds (optional)
setInterval(() => {
  const newIndex = (currentIndex + 1) % slideCount;
  goToSlide(newIndex);
}, 5000);

// Initialize
goToSlide(0);

const counters = document.querySelectorAll('.counter');
const speed = 100; // lower = faster
const startCounter = (counter) => {
  const target = +counter.getAttribute('data-target');
  let count = 0;
  const updateCount = () => {
    const increment = Math.ceil(target / speed);

    if (count < target) {
      count += increment;
      counter.innerText = count.toLocaleString() +
        (counter.innerText.includes('%') ? '%' : '+');
      setTimeout(updateCount, 20);
    } else {
      counter.innerText = target.toLocaleString() +
        (counter.innerText.includes('%') ? '%' : '+');
    }
  };

  updateCount();
};

// Trigger when visible
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      startCounter(entry.target);
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.5
});

counters.forEach(counter => observer.observe(counter));


document.addEventListener("DOMContentLoaded", function () {
  new Swiper(".industry-slider-wrapper", {
    loop: true,
    speed: 3000,
    autoplay: {
      delay: 0,
      disableOnInteraction: false,
    },
    slidesPerView: 6,
    spaceBetween: 50,
    breakpoints: {
      0: {
        slidesPerView: 3,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 6,
        spaceBetween: 50,
      },
    },
  });
});


document.addEventListener("DOMContentLoaded", function () {
  // -----------------------------
  // SWIPER INITIALIZATION
  // -----------------------------
  const swiper1 = new Swiper('.testimonialSwiper', {
    slidesPerView: 1,
    spaceBetween: 10,
    loop: true,
    autoplay: true,
    navigation: false,
    pagination: {
      el: '.swiper-pagination',
      clickable: true
    },
    breakpoints: {
      640: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 3,
      },
      1280: {
        slidesPerView: 3,
      }
    }
  });

  // -----------------------------
  // VIDEO MODAL SYSTEM
  // -----------------------------
  const videoModal = document.getElementById('videoModal');
  const videoFrame = document.getElementById('videoFrame');
  const closeBtn = document.querySelector('.close-modal');

  document.querySelectorAll('.swiper-slide .play-icon').forEach(btn => {
    btn.addEventListener('click', function () {

      const videoURL = this.closest('.swiper-slide').getAttribute('data-video');

      // YouTube Handling
      let finalURL = videoURL.includes("youtube") ?
        videoURL + "?autoplay=1" :
        videoURL;

      videoFrame.src = finalURL;
      videoModal.style.display = "flex";
    });
  });

  // Close button
  closeBtn.onclick = function () {
    videoModal.style.display = "none";
    videoFrame.src = "";
  };

  // Click outside to close
  window.onclick = function (e) {
    if (e.target === videoModal) {
      videoModal.style.display = "none";
      videoFrame.src = "";
    }
  };

});