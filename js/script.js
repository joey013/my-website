const carousel = document.querySelector("#carousel");
const previousButton = document.querySelector("#prevBtn");
const nextButton = document.querySelector("#nextBtn");

if (carousel && previousButton && nextButton) {
  const getScrollDistance = () => {
    const card = carousel.querySelector(".card");
    const gap = Number.parseFloat(getComputedStyle(carousel).columnGap) || 0;
    return card ? card.getBoundingClientRect().width + gap : carousel.clientWidth;
  };

  previousButton.addEventListener("click", () => {
    carousel.scrollBy({ left: -getScrollDistance(), behavior: "smooth" });
  });

  nextButton.addEventListener("click", () => {
    carousel.scrollBy({ left: getScrollDistance(), behavior: "smooth" });
  });
}