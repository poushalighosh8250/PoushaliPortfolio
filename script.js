// ===== Typed.js =====
const typed = new Typed("#typing", {
  strings: ["Web Developer", "Python Programmer", "Full Stack Web Developer", "Bakery & Arts Enthusiast"],
  typeSpeed: 60,
  backSpeed: 40,
  loop: true,
});

// ===== MENU TOGGLE =====
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Auto close menu on link click (mobile)
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("active"));
});

// ===== THEME TOGGLE =====
const themeToggle = document.getElementById("themeToggle");
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light-theme");
  themeToggle.querySelector("i").classList.replace("fa-moon", "fa-sun");
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  if (document.body.classList.contains("light-theme")) {
    localStorage.setItem("theme", "light");
    themeToggle.querySelector("i").classList.replace("fa-moon", "fa-sun");
  } else {
    localStorage.setItem("theme", "dark");
    themeToggle.querySelector("i").classList.replace("fa-sun", "fa-moon");
  }
});

// ===== Resume Modal =====
const resumeModal = document.getElementById("resumeModal");
const viewResumeBtn = document.getElementById("viewResumeBtn");
const closeResume = document.querySelector(".close-resume");

viewResumeBtn.addEventListener("click", () => (resumeModal.style.display = "block"));
closeResume.addEventListener("click", () => (resumeModal.style.display = "none"));
window.addEventListener("click", (e) => {
  if (e.target === resumeModal) resumeModal.style.display = "none";
});

// ===== Order Form Modal =====

const orderBtns = document.querySelectorAll(".order-btn");
const orderClose = document.querySelector(".order-close");

orderBtns.forEach((btn) => btn.addEventListener("click", () => (orderModal.style.display = "block")));
orderClose.addEventListener("click", () => (orderModal.style.display = "none"));
window.addEventListener("click", (e) => {
  if (e.target === orderModal) orderModal.style.display = "none";
});

// ===== Project Filter =====
const filterBtns = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".projects-container .project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.dataset.category;
    projects.forEach((project) => {
      project.style.display = category === "all" || project.dataset.category === category ? "block" : "none";
    });
  });
});

// ===== Scroll Reveal Animation =====
function reveal() {
  const reveals = document.querySelectorAll(".reveal");
  reveals.forEach((el) => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 150) el.classList.add("active");
  });
}
window.addEventListener("scroll", reveal);
reveal();

// ===== Skills Bar Animation =====
function animateSkills() {
  document.querySelectorAll(".skill-bar").forEach((skill) => {
    if (skill.getBoundingClientRect().top < window.innerHeight - 100) skill.classList.add("active");
  });
}
window.addEventListener("scroll", animateSkills);
animateSkills();

// ===== Contact Form Simulation =====
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formStatus.textContent = "Sending...";
  formStatus.style.color = "#6c63ff";
  setTimeout(() => {
    formStatus.textContent = "Message sent successfully!";
    formStatus.style.color = "#28a745";
    contactForm.reset();
  }, 1500);
});

// ===== Order Form Simulation =====
const orderForm = document.getElementById("orderForm");
const orderModal = document.getElementById("order-form"); // Make sure modal is selected
const closeBtn = document.querySelector(".order-close");

// Handle form submission
orderForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = orderForm.querySelector("button[type='submit']");
  btn.textContent = "Sending...";
  btn.disabled = true;

  setTimeout(() => {
    alert("Order submitted successfully!");
    orderForm.reset();
    orderModal.style.display = "none";
    btn.textContent = "Submit Order";
    btn.disabled = false;
  }, 1500);
});

// Close modal when clicking × button
closeBtn.addEventListener("click", () => {
  orderModal.style.display = "none";
});

// Optional: Close modal by clicking outside the form
window.addEventListener("click", (e) => {
  if (e.target === orderModal) {
    orderModal.style.display = "none";
  }
});

// ===== Smooth Scroll =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    if (this.getAttribute("href").length > 1) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href")).scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

// ===== Scroll to Top Button =====
const scrollTopBtn = document.createElement("button");
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.classList.add("scroll-top-btn");
document.body.appendChild(scrollTopBtn);

window.addEventListener("scroll", () => {
  scrollTopBtn.style.display = window.scrollY > 400 ? "block" : "none";
});
scrollTopBtn.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" })
);






// ===== PDF MODAL JS (with theme support) =====
document.addEventListener("DOMContentLoaded", () => {
  const pdfButtons = document.querySelectorAll(".view-edu-btn");
  const pdfModal = document.querySelector(".pdf-modal");
  const pdfFrame = document.querySelector(".pdf-modal iframe");
  const closeBtn = document.querySelector(".close-pdf");

  function applyTheme() {
    if (document.body.classList.contains("light-theme")) {
      pdfModal.style.background = "rgba(255,255,255,0.95)";
      pdfFrame.style.background = "#fff";
      closeBtn.style.color = "#333";
    } else {
      pdfModal.style.background = "rgba(0,0,0,0.85)";
      pdfFrame.style.background = "#1e1e1e";
      closeBtn.style.color = "#00bfff";
    }
  }

  pdfButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const pdfURL = btn.getAttribute("data-pdf"); // PDF URL from data-pdf attribute
      if (pdfURL) {
        pdfFrame.src = pdfURL;
        pdfModal.style.display = "flex";
        applyTheme(); // Apply theme when modal opens
      }
    });
  });

  closeBtn.addEventListener("click", () => {
    pdfModal.style.display = "none";
    pdfFrame.src = ""; // Stop the PDF from loading
  });

  pdfModal.addEventListener("click", (e) => {
    if (e.target === pdfModal) {
      pdfModal.style.display = "none";
      pdfFrame.src = "";
    }
  });

  // Update modal theme on theme toggle
  const themeToggle = document.getElementById("themeToggle");
  themeToggle.addEventListener("click", () => {
    if (pdfModal.style.display === "flex") {
      applyTheme();
    }
  });
});



function openGallery(images) {
  const modal = document.getElementById('imageModal');
  const modalContent = document.getElementById('modalContent');
  modalContent.innerHTML = images.map(src => `<img src="${src}" alt="Gallery Image">`).join('');
  modal.style.display = 'flex';
}

let galleryImages = [];
let currentImageIndex = 0;

function openGallery(images) {
  galleryImages = images;
  currentImageIndex = 0;
  updateGalleryImage();
  generateThumbnails();
  document.getElementById('imageModal').classList.add('active');
}

function closeGallery() {
  document.getElementById('imageModal').classList.remove('active');
}

function updateGalleryImage() {
  const modalImage = document.getElementById('modalImage');
  modalImage.style.opacity = 0;

  setTimeout(() => {
    modalImage.src = galleryImages[currentImageIndex];
    modalImage.onload = () => {
      modalImage.style.opacity = 1;
    };
    highlightActiveThumbnail();
  }, 200);
}

function nextImage() {
  currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
  updateGalleryImage();
}

function prevImage() {
  currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
  updateGalleryImage();
}

function generateThumbnails() {
  const container = document.getElementById('thumbnailContainer');
  container.innerHTML = '';

  galleryImages.forEach((img, index) => {
    const thumb = document.createElement('img');
    thumb.src = img;
    thumb.classList.toggle('active-thumb', index === currentImageIndex);
    thumb.addEventListener('click', () => {
      currentImageIndex = index;
      updateGalleryImage();
    });
    container.appendChild(thumb);
  });
}

function highlightActiveThumbnail() {
  document.querySelectorAll('.thumbnail-container img').forEach((thumb, index) => {
    thumb.classList.toggle('active-thumb', index === currentImageIndex);
  });
}

// Close on background click
document.getElementById('imageModal').addEventListener('click', (e) => {
  if (e.target.id === 'imageModal') closeGallery();
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  const modal = document.getElementById('imageModal');
  if (!modal.classList.contains('active')) return;

  if (e.key === 'ArrowRight') nextImage();
  else if (e.key === 'ArrowLeft') prevImage();
  else if (e.key === 'Escape') closeGallery();
});