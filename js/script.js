const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nama = document.getElementById("nama")?.value.trim() ?? "";
    const email = document.getElementById("email")?.value.trim() ?? "";
    const pesan = document.getElementById("pesan")?.value.trim() ?? "";

    if (!nama || !email || !pesan) {
      alert("Mohon lengkapi semua formulir!");
      return;
    }

    const nomorWhatsApp = "6285156982967";
    const pesanWhatsApp = `
Halo, saya ingin menghubungi Anda.

Nama: ${nama}
Email: ${email}

Pesan:
${pesan}
    `;
    const url = `https://wa.me/${nomorWhatsApp}?text=${encodeURIComponent(pesanWhatsApp)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const root = document.documentElement;

function readSavedTheme() {
  try {
    const theme = localStorage.getItem("theme");
    return theme === "dark" || theme === "light" ? theme : null;
  } catch (_) {
    return null;
  }
}

function updateThemeButton() {
  const isDark = root.classList.contains("dark");
  if (themeIcon) themeIcon.textContent = isDark ? "☀️" : "🌙";
  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap",
    );
  }
}

const savedTheme = readSavedTheme();
const initialIsDark = savedTheme
  ? savedTheme === "dark"
  : (window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false);
root.classList.toggle("dark", initialIsDark);
updateThemeButton();

if (themeToggle) {
  themeToggle.addEventListener("click", function () {
    const isDark = !root.classList.contains("dark");
    root.classList.toggle("dark", isDark);
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light");
    } catch (_) {}
    updateThemeButton();
  });
}

const revealElements = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -40px 0px",
    },
  );
  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add("is-visible");
  });
}
