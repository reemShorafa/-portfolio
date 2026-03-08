// JavaScript
//split text
const chars1 = new SplitType(".home_profission1", { types: "chars" }).chars;
const chars2 = new SplitType(".home_profission2", { types: "chars" }).chars;

anime({
  targets: chars1,
  translateY: [
    { value: "100%", duration: 0 },
    { value: "0%", duration: 1500 },
    { value: "-100%", duration: 1500, delay: 3000 },
  ],
  easing: "easeOutExpo",
  delay: anime.stagger(150),
  endDelay: 2000,
  loop: true,
});

anime({
  targets: chars2,
  translateY: [
    { value: "100%", duration: 0 },
    { value: "0%", duration: 1500 },
    { value: "-100%", duration: 1500, delay: 3000 },
  ],
  easing: "easeOutExpo",
  delay: anime.stagger(150),
  endDelay: 2000,
  loop: true,
});

// Swiper
const swiperProjects = new Swiper(".projects_swiper", {
  loop: true,
  spaceBetween: 24,
  slidesPerView: "auto",
  grabCursor: true,
  speed: 600,

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
});

// Works Tab

const tabs = document.querySelectorAll("[data-target]");
const tabContents = document.querySelectorAll("[data-content]");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targetSelector = tab.dataset.target;
    const targetContent = document.querySelector(targetSelector);

    tabContents.forEach((content) => content.classList.remove("work-active"));
    tabs.forEach((t) => t.classList.remove("work-active"));

    tab.classList.add("work-active");
    targetContent.classList.add("work-active");
  });
});

// open sevice card & close

const serviceCards = document.querySelectorAll(".service_card");

serviceCards.forEach((card) => {
  const btn = card.querySelector(".service_btn");

  btn.addEventListener("click", () => {
    if (card.classList.contains("services_open")) {
      card.classList.remove("services_open");
      card.classList.add("services_close");
    } else {
      serviceCards.forEach((c) => {
        c.classList.remove("services_open");
        c.classList.add("services_close");
      });

      card.classList.remove("services_close");
      card.classList.add("services_open");
    }
  });
});
// copy email
document.getElementById("contact_btn").addEventListener("click", function () {
  const email = document.getElementById("contact_email").textContent;

  navigator.clipboard.writeText(email).then(function () {
    const btn = document.getElementById("contact_btn");
    const originalHTML = btn.innerHTML;

    btn.innerHTML = 'Copied! <i class="ri-check-line"></i>';

    setTimeout(function () {
      btn.innerHTML = originalHTML;
    }, 2000);
  });
});
