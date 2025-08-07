// Scroll Spy to activate nav links
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";

  // 👇 الجزء ده مخصوص لـ Home
  if (window.scrollY < 100) {
    current = "Home";
  } else {
    // 👇 باقي السكاشن
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (window.scrollY >= sectionTop - sectionHeight / 3) {
        current = section.getAttribute("id");
      }
    });
  }

  // 👇 نفعّل الرابط المناسب
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});


const nav = document.querySelector(".nav-links");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    nav.classList.add("active-bg");
  } else {
    nav.classList.remove("active-bg");
  }
});



 var grid = document.querySelector('.grid');
  var iso;
  imagesLoaded(grid, function () {
    iso = new Isotope(grid, {
      itemSelector: '.grid-item',
      layoutMode: 'masonry'
    });
  });

  // الفلترة
   