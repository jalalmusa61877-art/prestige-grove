
document.addEventListener("DOMContentLoaded", () => {

  // PRELOADER
  const preloader = document.getElementById("preloader");

  window.addEventListener("load", () => {
    preloader?.classList.add("hide");
  });

  setTimeout(() => {
    preloader?.classList.add("hide");
  }, 3000);


  // MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("nav");

  menuToggle?.addEventListener("click", () => {
    nav.classList.toggle("active");
    menuToggle.classList.toggle("active");
  });

  nav?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
      menuToggle?.classList.remove("active");
    });
  });


  // HEADER SCROLL EFFECT
  const header = document.getElementById("header");

  function updateHeader() {
    header?.classList.toggle("scrolled", window.scrollY > 30);
  }

  window.addEventListener("scroll", updateHeader);
  updateHeader();


  // BACK TO TOP
  const backToTop = document.getElementById("backToTop");

  function updateBackToTop() {
    backToTop?.classList.toggle("show", window.scrollY > 450);
  }

  window.addEventListener("scroll", updateBackToTop);
  updateBackToTop();

  backToTop?.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });


  // SCROLL REVEAL ANIMATIONS
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }


  // APARTMENT SEARCH AND FILTER
  const searchInput = document.getElementById("apartmentSearch");
  const typeSelect = document.getElementById("apartmentType");
  const searchButton = document.getElementById("searchButton");
  const apartmentCards = document.querySelectorAll(".apartment-card");
  const noResults = document.getElementById("noResults");

  function filterApartments() {
    const searchValue = searchInput.value.trim().toLowerCase();
    const selectedType = typeSelect.value;

    let visibleCount = 0;

    apartmentCards.forEach(card => {
      const name = card.dataset.name.toLowerCase();
      const type = card.dataset.type;

      const matchesName = name.includes(searchValue);
      const matchesType =
        selectedType === "all" || selectedType === type;

      if (matchesName && matchesType) {
        card.style.display = "";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    noResults.hidden = visibleCount !== 0;
  }

  searchButton?.addEventListener("click", filterApartments);

  searchInput?.addEventListener("input", filterApartments);

  typeSelect?.addEventListener("change", filterApartments);

  searchInput?.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      filterApartments();
    }
  });


  // FAVORITE BUTTONS
  document.querySelectorAll(".favorite-btn").forEach(button => {
    button.addEventListener("click", () => {
      button.classList.toggle("active");

      button.textContent =
        button.classList.contains("active") ? "♥" : "♡";
    });
  });


  // APARTMENT DETAILS MODAL
  const modal = document.getElementById("apartmentModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalClose = document.getElementById("modalClose");

  const modalImage = document.getElementById("modalImage");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalAmenities = document.getElementById("modalAmenities");
  const modalBook = document.getElementById("modalBook");

  const whatsappNumber = "2348134307940";

  function openApartmentModal(card) {
    const image = card.querySelector(".apartment-image img");
    const title = card.dataset.name;
    const type = card.dataset.type;

    if (!image || !title) return;

    modalImage.src = image.src;
    modalImage.alt = title;

    modalTitle.textContent = title;

    modalDescription.textContent =
      card.querySelector(".apartment-info > p")?.textContent ||
      "Contact Prestige Grove for more information about this apartment.";

    const typeLabel = type
      .replace("-", " ")
      .replace(/\b\w/g, letter => letter.toUpperCase());

    modalAmenities.textContent =
      "Apartment type: " + typeLabel +
      " | Location: Ifako-Ijaiye, Lagos";

    const message =
      "Hello Prestige Grove, I am interested in " +
      title +
      ". Please share availability and booking details.";

    modalBook.href =
      "https://wa.me/" +
      whatsappNumber +
      "?text=" +
      encodeURIComponent(message);

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("no-scroll");
  }

  function closeApartmentModal() {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("no-scroll");
  }

  document.querySelectorAll(".view-details").forEach(button => {
    button.addEventListener("click", () => {
      const card = button.closest(".apartment-card");

      if (card) {
        openApartmentModal(card);
      }
    });
  });

  modalClose?.addEventListener("click", closeApartmentModal);

  modalBackdrop?.addEventListener("click", closeApartmentModal);

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("active")) {
      closeApartmentModal();
    }
  });


  // CURRENT YEAR
  const year = document.getElementById("currentYear");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // IMAGE LOADING FALLBACK
  document.querySelectorAll("img").forEach(image => {
    image.addEventListener("error", () => {
      image.style.backgroundColor = "#e8f0eb";
      image.style.objectFit = "contain";
      image.alt = "Apartment image temporarily unavailable";
    });
  });


  console.log("Prestige Grove website initialized successfully.");

});
