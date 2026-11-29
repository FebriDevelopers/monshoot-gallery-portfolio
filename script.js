// Parse data string JSON yang diimpor dari data.js
const galleryData = galleryJsonString;
const galleryRealFile = galleryDownload;
// ==========================================================================
// LOAD MASONRY GALLERY (PINTEREST STYLE LOOPING)
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
      const galleryContainer = document.getElementById("pinterest-gallery");

      // Looping data galeri dari data JSON yang diparse
      galleryData.forEach((item) => {
            const galleryItem = document.createElement("div");
            galleryItem.classList.add("gallery-item");

            galleryItem.innerHTML = `
            <img
                  src="${item.url}"
                  alt="${item.description}"
                  width="${item.width}"
                  height="${item.height}"
                  style="display: block; max-width: 100%; height: auto;"
                  loading="eager"
                  draggable="false"
>
            `;

            // Event Klik untuk Menampilkan Lightbox Modal
            galleryItem.addEventListener("click", () => {
                  openModal(item, galleryRealFile[item.id - 1]);
            });

            galleryContainer.appendChild(galleryItem);
      });
});
// secure photo save
const toast = document.getElementById("toast");
let toastTimeOut;

document.addEventListener("contextmenu", (e) => {
      if (e.target.tagName == "IMG") {
            toast.classList.add("show");
            e.preventDefault();
            clearTimeout(toastTimeOut);
            toastTimeOut = setTimeout(() => {
                  toast.classList.remove("show");
            }, 3000);
      }
});

// ==========================================================================
// MODAL LIGHTBOX & DOWNLOAD FUNCTION
// ==========================================================================
const modal = document.getElementById("image-modal");
const modalImg = document.getElementById("modal-img");
const modalDesc = document.getElementById("modal-desc");
const modalDownload = document.getElementById("modal-download");
const closeModal = document.querySelector(".close-modal");

function openModal(item, urlDown) {
      modal.style.display = "flex";
      modalImg.src = item.url;
      modalDesc.textContent = item.description;
      modalDownload.href = urlDown;
}
closeModal.addEventListener("click", () => {
      modal.style.display = "none";
});

window.addEventListener("click", (e) => {
      if (e.target === modal) {
            modal.style.display = "none";
      }
});

// ==========================================================================
// UNIFORM POP-UP ANIMATION ON SCROLL (INTERSECTION OBSERVER)
// ==========================================================================
const observerOptions = {
      root: null,
      threshold: 0.05,
};

const sectionObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
            if (entry.isIntersecting) {
                  entry.target.classList.add("show");
                  observer.unobserve(entry.target);
            }
      });
}, observerOptions);

document.querySelectorAll(".section-pop").forEach((section) => {
      sectionObserver.observe(section);
});
// ==========================================================================
// NAVIGATION HIGHLIGHT ON SCROLL
// ==========================================================================
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
      let current = "";
      sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - sectionHeight / 3) {
                  current = section.getAttribute("id");
            }
      });

      navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes(current)) {
                  link.classList.add("active");
            }
      });
});

// ==========================================================================
// FLOATING DARK / LIGHT MODE TOGGLE
// ==========================================================================
const themeToggleBtn = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const Logo = document.getElementById("logo-img");

themeToggleBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");

      if (document.body.classList.contains("dark-mode")) {
            themeIcon.textContent = "light_mode";
            Logo.src = "./source/monshoot-logo-Dark.jpg";
      } else {
            themeIcon.textContent = "dark_mode";
            Logo.src = "./source/monshoot-logo-light.jpg";
      }
});
// validate form
function validateForm() {
      const email = document.getElementById("email").value;
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
            alert("Email tidak valid!");
            return false;
      }
      return true;
}
