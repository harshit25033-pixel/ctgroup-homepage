document.addEventListener("DOMContentLoaded", function () {
  // Hero Swiper
  new Swiper(".hero-swiper", {
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });
});

const counters = document.querySelectorAll('.counter');
const speed = 100; // lower = faster
const startCounter = (counter) => {
  const target = +counter.getAttribute('data-target');
  let count = 0;
  const updateCount = () => {
    const increment = target / speed;

    if (count < target) {
      count += increment;
      let displayValue = "";

      if (target === 100000) {
        displayValue = "1 lac+";
      } else if (target === 1.2) {
        displayValue = "1.2 cr";
      } else {
        const text = counter.innerText || "";
        displayValue = Math.ceil(count).toLocaleString() + (text.includes('%') ? '%' : '+');
      }

      counter.innerText = displayValue;
      setTimeout(updateCount, 20);
    } else {
      if (target === 100000) {
        counter.innerText = "1 lac+";
      } else if (target === 1.2) {
        counter.innerText = "1.2 cr";
      } else {
        const text = counter.innerText || "";
        counter.innerText = target.toLocaleString() + (text.includes('%') ? '%' : '+');
      }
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
  // -----------------------------
  // INITIATIVES SWIPER & TABS
  // -----------------------------
  const initiativeSwiper = new Swiper('.initiativeSwiper', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: false,
    speed: 600,
    allowTouchMove: true,
    on: {
      slideChange: function () {
        const activeIndex = this.activeIndex;
        updateTabs(activeIndex);
      }
    }
  });

  const tabBtns = document.querySelectorAll('.tab-btn');

  function updateTabs(index) {
    tabBtns.forEach((btn, i) => {
      if (i === index) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  tabBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      initiativeSwiper.slideTo(index);
    });
  });

  // Achievement Swiper
  new Swiper('.achievementSwiper', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 3,
      }
    }
  });

});