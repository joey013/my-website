const carousel = document.querySelector("#carousel");
const previousButton = document.querySelector("#prevBtn");
const nextButton = document.querySelector("#nextBtn");
const contactForm = document.querySelector("#contact-form");
const galleryStatus = document.querySelector("#gallery-status");

if (carousel && galleryStatus) {
  const loadGalleryImages = async () => {
    const images = Array.from(carousel.querySelectorAll("img"));
    await Promise.all(images.map(async (image) => {
      try {
        await image.decode();
      } catch {
        // Keep the gallery usable if an image cannot be loaded or decoded.
      }
    }));

    galleryStatus.hidden = true;
  };

  loadGalleryImages();
}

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

if (contactForm instanceof HTMLFormElement) {
  const formStatus = document.querySelector("#form-status");
  const submitButton = contactForm.querySelector('button[type="submit"]');

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) {
      return;
    }

    const resultPage = window.open("submission.html?status=pending", "_blank");
    const submitLabel = submitButton.textContent;

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
    formStatus.textContent = "Sending your message...";

    let resultStatus = "error";
    let resultMessage = "We couldn't send your message. Please try again.";

    try {
      const response = await fetch("https://formsubmit.co/ajax/balojoel013@gmail.com", {
        method: "POST",
        headers: {
          Accept: "application/json"
        },
        body: new FormData(contactForm)
      });
      const result = await response.json();

      if (!response.ok || (result.success !== "true" && result.success !== true)) {
        throw new Error(result.message || "The email service rejected the submission.");
      }

      resultStatus = "success";
      resultMessage = "Your message was sent successfully.";
      contactForm.reset();
    } catch (error) {
      console.error("Contact form submission failed:", error);
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = submitLabel;
      formStatus.textContent = resultMessage;

      if (resultPage && !resultPage.closed) {
        resultPage.location.href = `submission.html?status=${resultStatus}`;
      } else {
        formStatus.textContent += " Your browser blocked the result page.";
      }
    }
  });
}
