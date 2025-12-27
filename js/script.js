
  document.addEventListener("DOMContentLoaded", () => {

    /* KARTLAR YAVAŞÇA GÖRÜNSÜN */
    const cards = document.querySelectorAll(".card");

    cards.forEach((card, index) => {
      card.style.opacity = 0;
      card.style.transform = "translateY(20px)";

      setTimeout(() => {
        card.style.transition = "all 0.8s ease";
        card.style.opacity = 1;
        card.style.transform = "translateY(0)";
      }, index * 200);
    });

  });

  /* SCROLL OLUNCA HEADER KÜÇÜLSÜN (MODERN EFEKT) */
  const header = document.querySelector("header");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
      header.style.padding = "30px 20px";
    } else {
      header.style.padding = "60px 20px";
    }
  });

