// script.js - Beyond Mile (pure frontend mock login / dashboard access)

document.addEventListener("DOMContentLoaded", () => {

  // ────────────────────────────────────────────────
  // Dark Mode Toggle
  // ────────────────────────────────────────────────
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    if (localStorage.getItem("theme") === "dark") {
      document.body.classList.add("dark");
      themeToggle.textContent = "☀️";
    }
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      const isDark = document.body.classList.contains("dark");
      themeToggle.textContent = isDark ? "☀️" : "🌙";
      localStorage.setItem("theme", isDark ? "dark" : "light");
    });
  }

  // ────────────────────────────────────────────────
  // Hamburger Menu
  // ────────────────────────────────────────────────
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }

  // ────────────────────────────────────────────────
  // Mock Login / Auth System using localStorage
  // ────────────────────────────────────────────────
  const isLoggedIn = () => localStorage.getItem("isLoggedIn") === "true";
  const getUserName = () => localStorage.getItem("userName") || "Guest";

  function updateNavbar() {
    const guest = document.getElementById("guest-links");
    const user = document.getElementById("user-links");
    const nameEl = document.getElementById("user-name");

    if (isLoggedIn()) {
      if (guest) guest.style.display = "none";
      if (user) user.style.display = "flex";
      if (nameEl) nameEl.textContent = getUserName();
    } else {
      if (guest) guest.style.display = "flex";
      if (user) user.style.display = "none";
    }
  }

  // Login form (mock)
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = loginForm.querySelector('[type="email"]').value.trim();

      if (!email) {
        alert("Please enter your email");
        return;
      }

      // Mock success - save to localStorage
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userName", email.split("@")[0] || "Traveler");

      alert(`Welcome back, ${getUserName()}!`);
      window.location.href = "dashboard.html";
    });
  }

  // Signup form (mock)
  const signupForm = document.getElementById("signup-form");
  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fullName = signupForm.querySelector('[name="full_name"]').value.trim();
      const email = signupForm.querySelector('[name="email"]').value.trim();
      const password = signupForm.querySelector('[name="password"]').value;
      const confirm = signupForm.querySelector('[name="confirm"]').value;

      if (!fullName || !email || !password) {
        alert("Please fill all fields");
        return;
      }
      if (password !== confirm) {
        alert("Passwords do not match");
        return;
      }

      // Mock success - we can "create account"
      alert(`Account created for ${fullName}! You can now log in.`);
      window.location.href = "login.html";
    });
  }

  // Booking form (mock)
  const bookingForm = document.getElementById("booking-form");
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = bookingForm.querySelector('[name="full_name"]')?.value.trim();

      if (!name) {
        alert("Please enter your name");
        return;
      }

      alert(`Booking request sent!\nName: ${name}\nWe'll contact you soon. (mock)`);
      bookingForm.reset();

      const modal = document.getElementById("booking-modal");
      if (modal) modal.style.display = "none";
    });
  }

  // Contact form (mock)
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Message sent! We'll reply soon. (mock)");
      contactForm.reset();
    });
  }

  // Logout
  document.addEventListener("click", (e) => {
    if (e.target.id === "logout-btn") {
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("userName");
      alert("You have been logged out.");
      window.location.href = "index.html";
    }
  });

  // Protect dashboard & admin pages (redirect if not logged in)
  const currentPage = window.location.pathname.split("/").pop();
  if ((currentPage === "dashboard.html" || currentPage === "admin.html") && !isLoggedIn()) {
    alert("Please log in to access this page.");
    window.location.href = "login.html";
  }

  // Update navbar on every page
  updateNavbar();

  // Navbar scroll effect
  window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 80);
    }
  });
});